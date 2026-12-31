begin;

do $$
begin
  if exists (
    select 1
    from (
      values
        (
          'profiles', 'Users can view their own profile', '{authenticated}', 'SELECT',
          $policy$(auth.uid()=id)$policy$, null
        ),
        (
          'profiles', 'Users can update their own profile', '{authenticated}', 'UPDATE',
          $policy$(auth.uid()=id)$policy$, $policy$(auth.uid()=id)$policy$
        ),
        (
          'media_assets', 'Public assets are publicly readable', '{anon,authenticated}', 'SELECT',
          $policy$((visibility='public'::text)ANDis_published)$policy$, null
        ),
        (
          'media_assets', 'Authenticated protected assets are readable', '{authenticated}', 'SELECT',
          $policy$((visibility='protected'::text)ANDis_published)$policy$, null
        ),
        (
          'media_asset_sources', 'Published asset source mappings are readable', '{anon,authenticated}', 'SELECT',
          $policy$(EXISTS(SELECT1FROMmedia_assetsaWHERE((a.id=media_asset_sources.media_asset_id)ANDa.is_publishedAND((a.visibility='public'::text)OR((a.visibility='protected'::text)AND(auth.role()='authenticated'::text))))))$policy$, null
        )
    ) as expected(tablename, policyname, roles, cmd, qual, with_check)
    left join pg_catalog.pg_policies as actual
      on actual.schemaname = 'public'
      and actual.tablename = expected.tablename
      and actual.policyname = expected.policyname
    where actual.policyname is null
      or actual.permissive <> 'PERMISSIVE'
      or actual.roles::text <> expected.roles
      or actual.cmd <> expected.cmd
      or regexp_replace(actual.qual, '\s+', '', 'g') is distinct from expected.qual
      or regexp_replace(actual.with_check, '\s+', '', 'g') is distinct from expected.with_check
  ) then
    raise exception 'RLS policies differ from the reviewed versions; review before applying.';
  end if;
end
$$;

alter policy "Users can view their own profile"
  on public.profiles
  using ((select auth.uid()) = id);

alter policy "Users can update their own profile"
  on public.profiles
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

alter policy "Published asset source mappings are readable"
  on public.media_asset_sources
  using (
    exists (
      select 1
      from public.media_assets a
      where a.id = media_asset_sources.media_asset_id
        and a.is_published
        and (
          a.visibility = 'public'
          or (a.visibility = 'protected' and (select auth.role()) = 'authenticated')
        )
    )
  );

alter policy "Public assets are publicly readable"
  on public.media_assets
  to anon;

alter policy "Authenticated protected assets are readable"
  on public.media_assets
  using (visibility in ('public', 'protected') and is_published);

commit;
