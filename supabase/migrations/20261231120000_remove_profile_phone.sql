-- Destructive: review and verify a restorable backup before applying.
-- Coordinate with deployment of the phone-free frontend and Edge Functions.
begin;

do $$
begin
  if not exists (
    select 1
    from pg_catalog.pg_proc p
    join pg_catalog.pg_namespace n on n.oid = p.pronamespace
    where n.nspname = 'public'
      and p.proname = 'handle_new_user'
      and p.pronargs = 0
      and regexp_replace(lower(p.prosrc), '[[:space:]]+', '', 'g')
        = 'begininsertintopublic.profiles(id,full_name,username,phone)values(new.id,new.raw_user_meta_data->>''full_name'',new.raw_user_meta_data->>''username'',new.raw_user_meta_data->>''phone'');returnnew;end;'
  ) or not exists (
    select 1
    from pg_catalog.pg_trigger
    where tgrelid = 'auth.users'::regclass
      and tgname = 'on_auth_user_created'
      and tgfoid = 'public.handle_new_user()'::regprocedure
      and not tgisinternal
  ) then
    raise exception 'Profile registration trigger differs from the reviewed version.';
  end if;

  if exists (
    select 1 from auth.users
    where nullif(btrim(coalesce(phone, '')), '') is not null
       or nullif(btrim(coalesce(phone_change, '')), '') is not null
       or phone_confirmed_at is not null
       or raw_user_meta_data ?| array['phone_number', 'telephone']
       or raw_app_meta_data ?| array['phone', 'phone_number', 'telephone']
  ) or exists (
    select 1 from auth.mfa_factors
    where nullif(btrim(coalesce(phone, '')), '') is not null
  ) or exists (
    select 1 from auth.identities
    where provider = 'phone'
       or (provider <> 'email' and identity_data ? 'phone')
       or identity_data ?| array['phone_number', 'telephone']
  ) then
    raise exception 'Phone authentication or additional phone metadata requires separate review.';
  end if;
end
$$;

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path to ''
as $$
begin
  insert into public.profiles (id, full_name, username)
  values (
    new.id,
    new.raw_user_meta_data ->> 'full_name',
    new.raw_user_meta_data ->> 'username'
  );
  return new;
end;
$$;

update auth.users
set raw_user_meta_data = raw_user_meta_data - 'phone'
where raw_user_meta_data ? 'phone';

update auth.identities
set identity_data = identity_data - 'phone'
where provider = 'email' and identity_data ? 'phone';

alter table public.profiles drop column phone;

commit;
