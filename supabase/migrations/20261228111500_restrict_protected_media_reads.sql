drop policy if exists "Authenticated users can read protected media"
  on storage.objects;

create policy "Authenticated users can read published protected media"
  on storage.objects
  for select
  to authenticated
  using (
    bucket_id = 'protected-media'
    and exists (
      select 1
      from public.protected_content as content
      where content.media_path = storage.objects.name
        and content.is_published
    )
  );
