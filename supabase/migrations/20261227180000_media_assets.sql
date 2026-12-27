-- Local-only preparation for the existing image inventory.
-- Storage buckets, uploads, and policies require separate production approval.

create table if not exists public.media_assets (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  sha256 text not null check (sha256 ~ '^[a-f0-9]{64}$'),
  file_path text not null,
  bucket_name text not null check (bucket_name in ('public-assets', 'protected-media', 'avatars')),
  media_type text not null check (media_type in ('image', 'video')),
  category text not null,
  visibility text not null check (visibility in ('public', 'protected', 'private')),
  mime_type text not null,
  file_size bigint not null check (file_size >= 0),
  width integer check (width is null or width > 0),
  height integer check (height is null or height > 0),
  duration_seconds numeric check (duration_seconds is null or duration_seconds >= 0),
  alt_text text,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (bucket_name, file_path)
);

create unique index if not exists media_assets_sha256_unique
  on public.media_assets(sha256);

create table if not exists public.media_asset_sources (
  id uuid primary key default gen_random_uuid(),
  media_asset_id uuid not null references public.media_assets(id) on delete cascade,
  original_local_path text not null unique,
  original_filename text not null,
  reference_status text not null check (reference_status in ('referenced', 'unreferenced', 'dynamic-review')),
  source_reference text,
  created_at timestamptz not null default now(),
  unique (media_asset_id, original_local_path)
);

create index if not exists media_assets_category_visibility_idx
  on public.media_assets(category, visibility, is_published);
create index if not exists media_asset_sources_asset_idx
  on public.media_asset_sources(media_asset_id);

alter table public.media_assets enable row level security;
alter table public.media_asset_sources enable row level security;

grant select on public.media_assets to anon, authenticated;
grant select on public.media_asset_sources to anon, authenticated;

do $$
begin
  if not exists (
    select 1 from pg_policies
    where schemaname = 'public'
      and tablename = 'media_assets'
      and policyname = 'Public assets are publicly readable'
  ) then
    create policy "Public assets are publicly readable"
      on public.media_assets for select
      to anon, authenticated
      using (visibility = 'public' and is_published);
  end if;

  if not exists (
    select 1 from pg_policies
    where schemaname = 'public'
      and tablename = 'media_assets'
      and policyname = 'Authenticated protected assets are readable'
  ) then
    create policy "Authenticated protected assets are readable"
      on public.media_assets for select
      to authenticated
      using (visibility = 'protected' and is_published);
  end if;

  if not exists (
    select 1 from pg_policies
    where schemaname = 'public'
      and tablename = 'media_asset_sources'
      and policyname = 'Published asset source mappings are readable'
  ) then
    create policy "Published asset source mappings are readable"
      on public.media_asset_sources for select
      to anon, authenticated
      using (
        exists (
          select 1
          from public.media_assets a
          where a.id = media_asset_id
            and a.is_published
            and (
              a.visibility = 'public'
              or (a.visibility = 'protected' and auth.role() = 'authenticated')
            )
        )
      );
  end if;
end
$$;
