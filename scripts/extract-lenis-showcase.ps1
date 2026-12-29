#Requires -Version 5.1
<#
.SYNOPSIS
  Extracts the Lenis showcase directory from the page's public JSON-LD into
  a compact JSON + Markdown catalog.
#>
param(
  [string]$OutDir
)
$ErrorActionPreference = 'Stop'
if (-not $OutDir) {
  $OutDir = Join-Path (Split-Path -Parent $PSScriptRoot) 'research\showcase'
}
if (-not (Test-Path $OutDir)) { New-Item -ItemType Directory -Path $OutDir -Force | Out-Null }

$html = (Invoke-WebRequest -Uri 'https://lenis.dev/showcase' -UseBasicParsing -UserAgent 'Mozilla/5.0 design-research').Content
$match = [regex]::Match($html, '<script type="application/ld\+json">(\{"@context":"https://schema\.org","@type":"CollectionPage".*?"numberOfItems":\d+"?.*?\})</script>')
if (-not $match.Success) {
  # Fallback: find the CollectionPage block only.
  $match = [regex]::Match($html, '<script type="application/ld\+json">(\{[^<]*?"@type":"CollectionPage"[^<]*?\})</script>')
}
if (-not $match.Success) { throw 'Lenis showcase JSON-LD block was not found.' }

$data = $match.Groups[1].Value | ConvertFrom-Json
$items = @($data.mainEntity.itemListElement)
$rows = @()
foreach ($item in $items) {
  $url = [string]$item.url
  $uri = [uri]$url
  $rows += [ordered]@{
    rank = [int]$item.position
    name = [string]$item.name
    url  = $url
    host = $uri.Host -replace '^www\.', ''
  }
}

$payload = [ordered]@{
  meta = [ordered]@{
    source = 'https://lenis.dev/showcase'
    title  = [string]$data.name
    reportedCount = [int]$data.mainEntity.numberOfItems
    extractedAtUtc = (Get-Date).ToUniversalTime().ToString('yyyy-MM-ddTHH:mm:ssZ')
    note = 'Public showcase directory of sites using Lenis smooth scroll. Study these for scroll rhythm, pinned storytelling, horizontal sections and WebGL sync.'
  }
  sites = $rows
}
$payload | ConvertTo-Json -Depth 6 | Set-Content (Join-Path $OutDir 'lenis-showcase.json') -Encoding UTF8

$md = New-Object System.Collections.Generic.List[string]
$md.Add('# Lenis Showcase Directory')
$md.Add('')
$md.Add("Extracted from <https://lenis.dev/showcase> JSON-LD on $($payload.meta.extractedAtUtc).")
$md.Add("The page reports **$($payload.meta.reportedCount)** sites; **$($rows.Count)** were present in the public structured-data payload.")
$md.Add('')
$md.Add('| # | Site | URL |')
$md.Add('|---:|---|---|')
foreach ($r in $rows) {
  $md.Add(("| {0} | {1} | <{2}> |" -f $r.rank, ($r.name -replace '\|','/'), $r.url))
}
$md | Set-Content (Join-Path $OutDir 'lenis-showcase.md') -Encoding UTF8

Write-Host ("Extracted {0} showcase sites into {1}" -f $rows.Count, $OutDir)
Write-Host ("Top hosts: " + (($rows | ForEach-Object { $_.host } | Select-Object -First 12) -join ', '))
