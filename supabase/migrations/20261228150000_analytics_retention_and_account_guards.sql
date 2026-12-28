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
    )
    and auth.jwt() -> 'app_metadata' ->> 'account_suspended' is distinct from 'true'
    and not exists (
      select 1
      from auth.users as auth_user
      where auth_user.id = auth.uid()
        and auth_user.banned_until > now()
    ),
    false
  ) and not exists (
    select 1
    from public.admin_account_status as status
    where status.user_id = auth.uid()
  );
$function$;

create or replace function public.is_active_account()
returns boolean
language sql
stable
security definer
set search_path = ''
as $function$
  select auth.uid() is not null
    and auth.jwt() -> 'app_metadata' ->> 'account_suspended' is distinct from 'true'
    and not exists (
      select 1
      from auth.users as auth_user
      where auth_user.id = auth.uid()
        and auth_user.banned_until > now()
    )
    and not exists (
      select 1
      from public.admin_account_status as status
      where status.user_id = auth.uid()
    );
$function$;

create extension if not exists pg_cron with schema pg_catalog;

create or replace function public.purge_expired_analytics_events()
returns bigint
language plpgsql
security definer
set search_path = ''
as $function$
declare
  deleted_count bigint;
begin
  delete from public.analytics_events
  where occurred_at < now() - interval '90 days'
    and id not in (
      'ed9bbf24-a7ca-48b9-813e-e5bed0308716'::uuid,
      '06956bc3-e9ae-4063-928b-32298c48ba73'::uuid
    );

  get diagnostics deleted_count = row_count;
  return deleted_count;
end;
$function$;

revoke all on function public.purge_expired_analytics_events()
  from public, anon, authenticated, service_role;

comment on function public.purge_expired_analytics_events() is
  'Daily 90-day retention cleanup for analytics_events only. The two owner-preserved QA event IDs are excluded.';

do $schedule$
begin
  if not exists (
    select 1
    from cron.job
    where jobname = 'jut-gaming-analytics-events-90-day-retention'
  ) then
    perform cron.schedule(
      'jut-gaming-analytics-events-90-day-retention',
      '17 3 * * *',
      'select public.purge_expired_analytics_events();'
    );
  end if;
end
$schedule$;
