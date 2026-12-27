import { createHash } from 'node:crypto'
import { readFile, writeFile } from 'node:fs/promises'
import { spawn } from 'node:child_process'
import path from 'node:path'

const root = process.cwd()
const project = 'tzznketmvlndxltyaqai'
const manifest = JSON.parse(await readFile(path.join(root, 'docs/media/media-manifest.json'), 'utf8'))
const unique = new Map()
for (const entry of manifest) if (!unique.has(entry.sha256)) unique.set(entry.sha256, entry)

function upload(entry) {
  return new Promise((resolve, reject) => {
    const local = path.join(root, entry.original_local_path)
    const destination = `ss:///public-assets/${entry.proposed_storage_path}`
    const command = `npx supabase storage cp "${local.replaceAll('"', '""')}" "${destination}" --remote=${project} --experimental --yes`
    const child = spawn('cmd.exe', ['/d', '/s', '/c', command], {
      cwd: root,
      stdio: ['ignore', 'pipe', 'pipe'],
    })
    let stderr = ''
    child.stderr.on('data', (chunk) => { stderr += chunk.toString() })
    child.on('error', reject)
    child.on('close', (code) => code === 0 ? resolve() : reject(new Error(stderr || `upload exited with ${code}`)))
  })
}

const uploaded = []
const failures = []
for (const entry of unique.values()) {
  try {
    await upload(entry)
    uploaded.push(entry)
    process.stdout.write(`uploaded ${uploaded.length}/${unique.size} ${entry.proposed_storage_path}\n`)
  } catch (error) {
    failures.push({ path: entry.original_local_path, message: error instanceof Error ? error.message : String(error) })
    process.stderr.write(`failed ${entry.original_local_path}\n`)
  }
}

const report = {
  generatedAt: new Date().toISOString(),
  totalSourceEntries: manifest.length,
  uniqueSourceContents: unique.size,
  uploadedUniqueObjects: uploaded.length,
  failedUniqueObjects: failures.length,
  uploaded,
  failures,
}
await writeFile(path.join(root, 'docs/media/media-upload-report.json'), `${JSON.stringify(report, null, 2)}\n`)
if (failures.length) process.exitCode = 1
