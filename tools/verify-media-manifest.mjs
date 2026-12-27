import { createHash } from 'node:crypto'
import { readFile, writeFile } from 'node:fs/promises'
import { access } from 'node:fs/promises'
import path from 'node:path'

const root = process.cwd()
const manifestPath = path.join(root, 'docs', 'media', 'media-manifest.json')
const reportPath = path.join(root, 'docs', 'media', 'media-verification-report.json')
const manifest = JSON.parse(await readFile(manifestPath, 'utf8'))
const failures = []
const verified = []
const hashes = new Map()

for (const entry of manifest) {
  const localPath = path.join(root, entry.original_local_path)
  try {
    await access(localPath)
    const bytes = await readFile(localPath)
    const sha256 = createHash('sha256').update(bytes).digest('hex')
    if (sha256 !== entry.sha256) {
      failures.push({ path: entry.original_local_path, reason: 'sha256_mismatch', expected: entry.sha256, actual: sha256 })
      continue
    }
    hashes.set(sha256, (hashes.get(sha256) ?? 0) + 1)
    verified.push({ path: entry.original_local_path, sha256, storagePath: entry.proposed_storage_path, bucket: entry.proposed_bucket })
  } catch (error) {
    failures.push({ path: entry.original_local_path, reason: 'missing_or_unreadable', message: error instanceof Error ? error.message : String(error) })
  }
}

const report = {
  generatedAt: new Date().toISOString(),
  productionUploadPerformed: false,
  totalManifestEntries: manifest.length,
  verifiedEntries: verified.length,
  failedEntries: failures.length,
  uniqueContents: hashes.size,
  duplicateSourceEntries: [...hashes.values()].filter((count) => count > 1).reduce((total, count) => total + count - 1, 0),
  failures,
  verified,
}
await writeFile(reportPath, `${JSON.stringify(report, null, 2)}\n`, 'utf8')
console.log(JSON.stringify({ reportPath, totalManifestEntries: report.totalManifestEntries, verifiedEntries: report.verifiedEntries, failedEntries: report.failedEntries, uniqueContents: report.uniqueContents }, null, 2))
if (failures.length > 0) process.exitCode = 1
