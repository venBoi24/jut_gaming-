-- Reconciled against the existing JUT GAMING production schema.
-- This migration intentionally preserves public.profiles, its constraints,
-- username index, auth trigger, and existing profile policies.

create extension if not exists "pgcrypto";

-- Production profiles already exists. Add only the missing avatar path.
alter table public.profiles
  add column if not exists avatar_path text;

-- The production phone column is NOT NULL. Registration and profile forms
-- must therefore provide a phone value; this migration does not weaken it.

create table if not exists public.protected_product_details (
  id uuid primary key default gen_random_uuid(),
  product_id text not null unique,
  description text not null default '',
  specifications jsonb not null default '{}'::jsonb,
  additional_information text,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.protected_content (
  id uuid primary key default gen_random_uuid(),
  content_type text not null check (content_type in ('SETUP', 'GAMEPLAY')),
  title text not null,
  description text not null default '',
  preview_information text,
  media_path text not null,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists protected_content_type_idx
  on public.protected_content(content_type, is_published);

do $$
begin
  if not exists (
    select 1
    from pg_proc p
    join pg_namespace n on n.oid = p.pronamespace
    where n.nspname = 'public'
      and p.proname = 'set_updated_at'
      and pg_get_function_identity_arguments(p.oid) = ''
  ) then
    create function public.set_updated_at()
    returns trigger
    language plpgsql
    security invoker
    set search_path = ''
    as $function$
    begin
      new.updated_at = now();
      return new;
    end;
    $function$;
  end if;
end
$$;

do $$
begin
  if to_regclass('public.protected_product_details') is not null
     and not exists (
       select 1
       from pg_trigger
       where tgrelid = 'public.protected_product_details'::regclass
         and tgname = 'protected_product_details_updated_at'
     ) then
    create trigger protected_product_details_updated_at
      before update on public.protected_product_details
      for each row execute function public.set_updated_at();
  end if;

  if to_regclass('public.protected_content') is not null
     and not exists (
       select 1
       from pg_trigger
       where tgrelid = 'public.protected_content'::regclass
         and tgname = 'protected_content_updated_at'
     ) then
    create trigger protected_content_updated_at
      before update on public.protected_content
      for each row execute function public.set_updated_at();
  end if;
end
$$;

alter table public.protected_product_details enable row level security;
alter table public.protected_content enable row level security;

grant select on public.protected_product_details to authenticated;
grant select on public.protected_content to authenticated;
grant select on public.profiles to authenticated;
grant update (full_name, username, phone, avatar_path) on public.profiles to authenticated;

do $$
begin
  if not exists (
    select 1 from pg_policies
    where schemaname = 'public'
      and tablename = 'protected_product_details'
      and policyname = 'Authenticated users can view published product details'
  ) then
    create policy "Authenticated users can view published product details"
      on public.protected_product_details
      for select to authenticated
      using (is_published);
  end if;

  if not exists (
    select 1 from pg_policies
    where schemaname = 'public'
      and tablename = 'protected_content'
      and policyname = 'Authenticated users can view published protected content'
  ) then
    create policy "Authenticated users can view published protected content"
      on public.protected_content
      for select to authenticated
      using (is_published);
  end if;
end
$$;

-- Do not create, replace, or rebind the existing profiles registration
-- function or on_auth_user_created trigger here. Production already has:
-- public.handle_new_user(), SECURITY DEFINER, SET search_path TO '',
-- and on_auth_user_created.

-- Storage buckets and policies are intentionally excluded from this
-- migration. They require a separate reviewed production change because
-- the current production catalog inspection returned no visible buckets or
-- storage.objects policies.
