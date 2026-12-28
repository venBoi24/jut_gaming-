create table public.admin_identity (
  singleton boolean primary key not null default true check (singleton),
  user_id uuid not null unique references auth.users(id) on delete restrict,
  created_at timestamptz not null default now()
);

alter table public.admin_identity enable row level security;
revoke all on public.admin_identity from public, anon, authenticated;
grant all on public.admin_identity to service_role;

create table public.admin_account_status (
  user_id uuid primary key references auth.users(id) on delete cascade,
  suspended_by uuid not null,
  suspended_at timestamptz not null default now(),
  auth_ban_until timestamptz
);

alter table public.admin_account_status enable row level security;
revoke all on public.admin_account_status from public, anon, authenticated;
grant all on public.admin_account_status to service_role;

create or replace function public.is_admin_user()
returns boolean
language sql
stable
security definer
set search_path = ''
as $function$
  select coalesce(
    auth.jwt() -> 'app_metadata' ->> 'role' = 'admin'
    and auth.uid() = (
      select identity.user_id
      from public.admin_identity as identity
      where identity.singleton
    ),
    false
  ) and not exists (
    select 1
    from public.admin_account_status as status
    where status.user_id = auth.uid()
  );
$function$;

revoke all on function public.is_admin_user() from public, anon;
grant execute on function public.is_admin_user() to authenticated, service_role;

create or replace function public.is_active_account()
returns boolean
language sql
stable
security definer
set search_path = ''
as $function$
  select auth.uid() is not null
    and not exists (
      select 1
      from public.admin_account_status as status
      where status.user_id = auth.uid()
    );
$function$;

revoke all on function public.is_active_account() from public, anon;
grant execute on function public.is_active_account() to authenticated, service_role;

create policy "Active accounts can read published protected content"
  on public.protected_content
  as restrictive
  for select
  to authenticated
  using (public.is_active_account());

create policy "Active accounts can read published protected product details"
  on public.protected_product_details
  as restrictive
  for select
  to authenticated
  using (public.is_active_account());

create policy "Active accounts can read protected media"
  on storage.objects
  as restrictive
  for select
  to authenticated
  using (
    bucket_id <> 'protected-media'
    or public.is_active_account()
  );

create table public.admin_activity_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid not null,
  actor_role text not null check (actor_role in ('admin', 'user', 'system')),
  action text not null check (length(action) between 1 and 80),
  target_user_id text,
  result text not null check (result in ('pending', 'success', 'failure')),
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index admin_activity_logs_created_at_idx
  on public.admin_activity_logs(created_at desc);
create index admin_activity_logs_action_created_at_idx
  on public.admin_activity_logs(action, created_at desc);
create index admin_activity_logs_target_user_id_idx
  on public.admin_activity_logs(target_user_id);

alter table public.admin_activity_logs enable row level security;
revoke all on public.admin_activity_logs from public, anon;
grant select on public.admin_activity_logs to authenticated;
grant all on public.admin_activity_logs to service_role;

create policy "Only the configured Admin can read activity logs"
  on public.admin_activity_logs
  for select
  to authenticated
  using (public.is_admin_user());

create or replace function public.log_user_registration()
returns trigger
language plpgsql
security definer
set search_path = ''
as $function$
begin
  insert into public.admin_activity_logs (
    actor_id,
    actor_role,
    action,
    target_user_id,
    result
  )
  values (
    new.id,
    'user',
    'user.registered',
    new.id::text,
    'success'
  );

  return new;
end;
$function$;

revoke all on function public.log_user_registration() from public, anon, authenticated;

create trigger admin_log_user_registration
  after insert on auth.users
  for each row execute function public.log_user_registration();

create table public.analytics_events (
  id uuid primary key default gen_random_uuid(),
  visitor_id uuid not null,
  session_id uuid not null,
  page_path text not null check (
    length(page_path) between 1 and 512
    and left(page_path, 1) = '/'
    and left(page_path, 2) <> '//'
    and position(chr(92) in page_path) = 0
    and position('?' in page_path) = 0
  ),
  section text not null check (
    section in ('home', 'games', 'setup', 'store', 'gameplay', 'other')
  ),
  content_id text check (content_id is null or length(content_id) <= 160),
  device text not null check (device in ('mobile', 'tablet', 'desktop')),
  source text not null check (
    source in ('search', 'social', 'referral', 'unattributed')
  ),
  event_minute timestamptz not null,
  occurred_at timestamptz not null default now(),
  unique (session_id, page_path, event_minute)
);

comment on table public.analytics_events is
  'Privacy-conscious page views. visitor_id is a sessionStorage browser identifier, not a person; duplicate route views in one session/minute are collapsed.';

create index analytics_events_occurred_at_idx
  on public.analytics_events(occurred_at desc);
create index analytics_events_section_occurred_at_idx
  on public.analytics_events(section, occurred_at desc);
create index analytics_events_visitor_occurred_at_idx
  on public.analytics_events(visitor_id, occurred_at desc);
create index analytics_events_page_occurred_at_idx
  on public.analytics_events(page_path, occurred_at desc);

alter table public.analytics_events enable row level security;
revoke all on public.analytics_events from public, anon;
grant select on public.analytics_events to authenticated;
grant all on public.analytics_events to service_role;

create policy "Only the configured Admin can read analytics"
  on public.analytics_events
  for select
  to authenticated
  using (public.is_admin_user());

create or replace function public.admin_analytics_report(
  p_from timestamptz,
  p_to timestamptz
)
returns jsonb
language plpgsql
stable
security invoker
set search_path = ''
as $function$
declare
  report jsonb;
begin
  if not public.is_admin_user() then
    raise exception using errcode = '42501', message = 'Admin access required';
  end if;

  if p_from is null
     or p_to is null
     or p_from >= p_to
     or p_to > now()
     or p_to - p_from > interval '366 days' then
    raise exception using errcode = '22023', message = 'Invalid analytics date range';
  end if;

  with filtered as materialized (
    select
      id,
      visitor_id,
      session_id,
      page_path,
      section,
      content_id,
      device,
      source,
      occurred_at
    from public.analytics_events
    where occurred_at >= p_from
      and occurred_at < p_to
  ),
  daily as (
    select days.day, count(events.id) as page_views
    from generate_series(
      date_trunc('day', p_from),
      date_trunc('day', p_to - interval '1 microsecond'),
      interval '1 day'
    ) as days(day)
    left join filtered as events
      on events.occurred_at >= days.day
     and events.occurred_at < days.day + interval '1 day'
    group by days.day
  ),
  sections as (
    select expected.section, count(filtered.id) as page_views
    from (values ('home'), ('games'), ('setup'), ('store'), ('gameplay'))
      as expected(section)
    left join filtered on filtered.section = expected.section
    group by expected.section
  ),
  top_pages as (
    select page_path, section, content_id, count(*) as page_views
    from filtered
    group by page_path, section, content_id
    order by count(*) desc, page_path
    limit 10
  ),
  devices as (
    select device, count(*) as page_views
    from filtered
    group by device
  ),
  sources as (
    select source, count(*) as page_views
    from filtered
    group by source
  )
  select jsonb_build_object(
    'pageViews', (select count(*) from filtered),
    'uniqueVisitors', (select count(distinct visitor_id) from filtered),
    'sessions', (select count(distinct session_id) from filtered),
    'trend', coalesce(
      (
        select jsonb_agg(
          jsonb_build_object(
            'date', to_char(day at time zone 'UTC', 'YYYY-MM-DD'),
            'pageViews', page_views
          )
          order by day
        )
        from daily
      ),
      '[]'::jsonb
    ),
    'sectionPerformance', coalesce(
      (
        select jsonb_agg(
          jsonb_build_object('section', section, 'pageViews', page_views)
          order by section
        )
        from sections
      ),
      '[]'::jsonb
    ),
    'topPages', coalesce(
      (
        select jsonb_agg(
          jsonb_build_object(
            'pagePath', page_path,
            'section', section,
            'contentId', content_id,
            'pageViews', page_views
          )
          order by page_views desc, page_path
        )
        from top_pages
      ),
      '[]'::jsonb
    ),
    'devices', coalesce(
      (
        select jsonb_agg(
          jsonb_build_object('device', device, 'pageViews', page_views)
          order by device
        )
        from devices
      ),
      '[]'::jsonb
    ),
    'sources', coalesce(
      (
        select jsonb_agg(
          jsonb_build_object('source', source, 'pageViews', page_views)
          order by source
        )
        from sources
      ),
      '[]'::jsonb
    )
  )
  into report;

  return report;
end;
$function$;

revoke all on function public.admin_analytics_report(timestamptz, timestamptz)
  from public, anon;
grant execute on function public.admin_analytics_report(timestamptz, timestamptz)
  to authenticated, service_role;
