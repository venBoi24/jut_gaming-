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
      and id not in (
        'ed9bbf24-a7ca-48b9-813e-e5bed0308716'::uuid,
        '06956bc3-e9ae-4063-928b-32298c48ba73'::uuid
      )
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
    from (values ('home'), ('games'), ('setup'), ('store'), ('gameplay'), ('other'))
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
