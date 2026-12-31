-- Apply only after review and explicit approval for the target database.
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
      and p.prosecdef
      and regexp_replace(lower(p.prosrc), '[[:space:]]+', '', 'g')
        = 'begininsertintopublic.profiles(id,full_name,username)values(new.id,new.raw_user_meta_data->>''full_name'',new.raw_user_meta_data->>''username'');returnnew;end;'
  ) or not exists (
    select 1
    from pg_catalog.pg_trigger t
    where t.tgrelid = 'auth.users'::regclass
      and t.tgname = 'on_auth_user_created'
      and t.tgfoid = to_regprocedure('public.handle_new_user()')
      and t.tgtype = 5
      and t.tgenabled in ('O', 'A')
      and t.tgqual is null
      and not t.tgisinternal
  ) or not exists (
    select 1
    from pg_catalog.pg_index i
    where i.indrelid = 'public.profiles'::regclass
      and i.indexrelid = to_regclass('public.profiles_username_unique')
      and i.indisunique and i.indisvalid and i.indisready and i.indislive
      and pg_catalog.pg_get_indexdef(i.indexrelid) = 'CREATE UNIQUE INDEX profiles_username_unique ON public.profiles USING btree (lower(username))'
  ) then
    raise exception 'Profile registration function or username index differs from the reviewed version.';
  end if;
end;
$$;

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path to ''
as $$
declare
  conflict_name text;
  attempt integer;
begin
  if new.raw_app_meta_data ->> 'provider' = 'google' then
    for attempt in 1..32 loop
      begin
        insert into public.profiles (id, full_name, username)
        values (
          new.id,
          coalesce(
            nullif(btrim(new.raw_user_meta_data ->> 'full_name'), ''),
            nullif(btrim(new.raw_user_meta_data ->> 'name'), ''),
            'Google user'
          ),
          substr(replace(pg_catalog.gen_random_uuid()::text, '-', ''), 1, 5)
        );
        return new;
      exception when unique_violation then
        get stacked diagnostics conflict_name = constraint_name;
        if conflict_name is distinct from 'profiles_username_unique' then
          raise;
        end if;
      end;
    end loop;
    raise exception 'Unable to allocate a unique Google profile username';
  end if;

  insert into public.profiles (id, full_name, username)
  values (
    new.id,
    new.raw_user_meta_data ->> 'full_name',
    new.raw_user_meta_data ->> 'username'
  );
  return new;
end;
$$;

commit;
