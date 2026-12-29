#Requires -Version 5.1
<#
.SYNOPSIS
  Compacts the full Refero export into an offline-searchable style catalog.

.DESCRIPTION
  Reads research/refero/refero-styles-catalog.json (written by import-refero.ps1)
  and keeps the fields designers actually use: palette, accent colors, font roles
  and substitutes, display/body type specimens, surfaces and links. Run this after
  import-refero.ps1; it overwrites the large raw-derived catalog in place and
  leaves refero-stats.json untouched.
#>
param(
  [string]$InPath,
  [string]$OutPath
)
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
if (-not $InPath)  { $InPath  = Join-Path $root 'research\refero\refero-styles-catalog.json' }
if (-not $OutPath) { $OutPath = Join-Path $root 'research\refero\refero-styles-catalog.json' }

$raw = Get-Content $InPath -Raw | ConvertFrom-Json
$compact = New-Object System.Collections.Generic.List[object]

foreach ($r in $raw.records) {
  $accents = @($r.colors | Where-Object { $_.group -in @('accent','brand','danger','error','warning','success','info') } | Select-Object -First 5 | ForEach-Object {
    [ordered]@{ name = $_.name; value = $_.value; group = $_.group }
  })
  $neutrals = @($r.colors | Where-Object { $_.group -eq 'neutral' } | Select-Object -First 8 | ForEach-Object {
    [ordered]@{ name = $_.name; value = $_.value }
  })
  $fonts = [ordered]@{}
  foreach ($role in $r.fonts.PSObject.Properties) {
    $f = $role.Value
    $fonts[$role.Name] = [ordered]@{
      family     = $f.family
      substitute = $f.substitute
      use        = $f.use
    }
  }
  $type = @($r.typography | Select-Object -First 8 | ForEach-Object {
    [ordered]@{
      name = $_.name; font = $_.font; weight = $_.weight
      size = $_.size; lineHeight = $_.lineHeight; tracking = $_.tracking
      use  = $_.use
    }
  })
  $surfaces = @($r.surfaces | Select-Object -First 6 | ForEach-Object {
    $bg = $null; $fg = $null
    if ($_.css) {
      if ($_.css.background) { $bg = [string]$_.css.background }
      if ($_.css.color)      { $fg = [string]$_.css.color }
    }
    [ordered]@{ name = $_.name; level = $_.level; use = $_.use; background = $bg; color = $fg }
  })
  [void]$compact.Add([ordered]@{
    id          = $r.id
    url         = $r.styleUrl
    site        = $r.site
    domain      = $r.domain
    description = $r.description
    palette     = @($r.palette | Select-Object -First 6)
    accents     = $accents
    neutrals    = $neutrals
    fonts       = $fonts
    typography  = $type
    surfaces    = $surfaces
  })
}

$payload = [ordered]@{
  meta = [ordered]@{
    source      = 'https://api.refero.design/v1/styles'
    site        = 'https://refero.design/styles'
    fetchedAt   = $raw.meta.fetchedAtUtc
    recordCount = $compact.Count
    note        = 'Compact offline catalog. Run scripts/import-refero.ps1 then scripts/compact-refero.ps1 to refresh.'
  }
  records = $compact
}
$payload | ConvertTo-Json -Depth 8 -Compress | Set-Content -Path $OutPath -Encoding UTF8
Write-Host ("Compacted {0} records: {1:N0} bytes -> {2:N0} bytes" -f $compact.Count, (Get-Item $InPath).Length, (Get-Item $OutPath).Length)
