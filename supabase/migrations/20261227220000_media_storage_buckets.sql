-- Approved JUT GAMING media buckets. Existing objects and buckets are preserved.
insert into storage.buckets (id, name, public, file_size_limit)
values
  ('public-assets', 'public-assets', true, 52428800),
  ('protected-media', 'protected-media', false, 524288000)
on conflict (id) do update
set name = excluded.name,
    public = excluded.public,
    file_size_limit = excluded.file_size_limit;

do $$
begin
  if not exists (
    select 1 from pg_policies
    where schemaname = 'storage'
      and tablename = 'objects'
      and policyname = 'Authenticated users can read protected media'
  ) then
    create policy "Authenticated users can read protected media"
      on storage.objects for select
      to authenticated
      using (bucket_id = 'protected-media');
  end if;
end
$$;
