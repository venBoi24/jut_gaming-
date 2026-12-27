$ErrorActionPreference = 'Continue'
$root = (Get-Location).Path
$manifest = Get-Content (Join-Path $root 'docs\media\media-manifest.json') -Raw | ConvertFrom-Json
$remoteListing = (& npx supabase storage ls ss:///public-assets --remote=tzznketmvlndxltyaqai --experimental -r 2>$null | ConvertFrom-Json).paths
$seen = @{}
$unique = @()
foreach ($entry in $manifest) {
  if (-not $seen.ContainsKey($entry.sha256)) {
    $seen[$entry.sha256] = $true
    $unique += $entry
  }
}
$uploaded = @()
$failures = @()
foreach ($entry in $unique) {
  $local = Join-Path $root ($entry.original_local_path -replace '/', '\')
  $destination = 'ss:///public-assets/' + $entry.proposed_storage_path
  try {
    $remotePath = '/public-assets/' + $entry.proposed_storage_path
    if ($remoteListing -contains $remotePath) {
      $output = 'already exists'
    } else {
      & npx supabase storage cp $local $destination --remote=tzznketmvlndxltyaqai --experimental --yes 2>$null | Out-Null
      $output = 'uploaded'
    }
    $uploaded += $entry
    Write-Host ("uploaded {0}/{1} {2}" -f $uploaded.Count, $unique.Count, $entry.proposed_storage_path)
  } catch {
    $failures += [pscustomobject]@{ path = $entry.original_local_path; message = $_.Exception.Message }
    Write-Host ("failed {0}: {1}" -f $entry.original_local_path, $_.Exception.Message)
  }
}
$report = [pscustomobject]@{
  generatedAt = (Get-Date).ToUniversalTime().ToString('o')
  totalSourceEntries = $manifest.Count
  uniqueSourceContents = $unique.Count
  uploadedUniqueObjects = $uploaded.Count
  failedUniqueObjects = $failures.Count
  uploaded = $uploaded
  failures = $failures
}
$report | ConvertTo-Json -Depth 8 | Set-Content (Join-Path $root 'docs\media\media-upload-report.json')
if ($failures.Count -gt 0) { exit 1 }
