create or replace function public.is_admin_user()
returns boolean
language sql
stable
security definer
set search_path = ''
as $function$
  select coalesce(
    exists (
      select 1
      from auth.users as auth_user
      where auth_user.id = auth.uid()
        and auth_user.raw_app_meta_data ->> 'role' = 'admin'
        and auth_user.raw_app_meta_data ->> 'account_suspended' is distinct from 'true'
        and (
          auth_user.banned_until is null
          or auth_user.banned_until <= now()
        )
    )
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
