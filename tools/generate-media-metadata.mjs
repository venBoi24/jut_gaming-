import { readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'

const root = process.cwd()
const manifest = JSON.parse(await readFile(path.join(root, 'docs/media/media-manifest.json'), 'utf8'))
const unique = new Map()
for (const entry of manifest) if (!unique.has(entry.sha256)) unique.set(entry.sha256, entry)
const sqlString = (value) => `'${String(value ?? '').replaceAll("'", "''")}'`
const values = [...unique.values()].map((entry) => {
  const category = entry.original_local_path.includes('/products/') ? 'products' : 'public'
  return `(${sqlString(path.basename(entry.proposed_storage_path))},${sqlString(entry.sha256)},${sqlString(entry.proposed_storage_path)},'public-assets','image',${sqlString(category)},'public',${sqlString(entry.mime_type)},${entry.file_size_bytes},${sqlString(path.basename(entry.original_local_path))},true)`
}).join(',\n')
const sources = manifest.map((entry) => `(${sqlString(entry.sha256)},${sqlString(entry.original_local_path)},${sqlString(path.basename(entry.original_local_path))},${sqlString(entry.reference_status)})`).join(',\n')
const sql = `begin;
insert into public.media_assets
  (title, sha256, file_path, bucket_name, media_type, category, visibility, mime_type, file_size, alt_text, is_published)
values
${values}
on conflict (sha256) do update set
  file_path = excluded.file_path,
  bucket_name = excluded.bucket_name,
  mime_type = excluded.mime_type,
  file_size = excluded.file_size,
  is_published = true;

insert into public.media_asset_sources
  (media_asset_id, original_local_path, original_filename, reference_status)
select a.id, s.original_local_path, s.original_filename, s.reference_status
from (values
${sources}
) as s(sha256, original_local_path, original_filename, reference_status)
join public.media_assets a on a.sha256 = s.sha256
on conflict (original_local_path) do update set
  media_asset_id = excluded.media_asset_id,
  original_filename = excluded.original_filename,
  reference_status = excluded.reference_status;
commit;`
await writeFile(path.join(root, 'docs/media/media-metadata.sql'), `${sql}\n`, 'utf8')
console.log(JSON.stringify({ uniqueAssets: unique.size, sourceMappings: manifest.length }))
