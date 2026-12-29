#Requires -Version 5.1
<#
.SYNOPSIS
  Imports the public Refero styles API into a compact, offline-searchable catalog.

.DESCRIPTION
  Refero publishes structured analyses of the sites in its style library:
  palettes, surfaces, type scales, font roles, and substitutions. This script
  pulls every public page, flattens the useful fields, writes a JSON catalog,
  and prints aggregate statistics used by the design playbook.

  The default output is research/refero/refero-styles-catalog.json. Raw API
  responses are not committed. Pass -MaxPages for a quick partial refresh.
#>
param(
  [string]$OutDir,
  [int]$MaxPages = 0
)

$ErrorActionPreference = 'Stop'

if (-not $OutDir) {
  $OutDir = Join-Path (Split-Path -Parent $PSScriptRoot) 'research\refero'
}
if (-not (Test-Path $OutDir)) {
  New-Item -ItemType Directory -Path $OutDir -Force | Out-Null
}

function Get-ReferoPage {
  param([int]$Page)
  $url = "https://api.refero.design/v1/styles?page=$Page"
  for ($attempt = 1; $attempt -le 4; $attempt++) {
    try {
      return Invoke-RestMethod -Uri $url -UserAgent 'design-intelligence-research/1.0' -TimeoutSec 45
    } catch {
      if ($attempt -eq 4) { throw }
      Start-Sleep -Seconds ($attempt * 2)
    }
  }
}

function Flatten-StyleRecord {
  param($Record)

  $palette = @()
  if ($Record.views -and $Record.views.card -and $Record.views.card.palette) {
    $palette = @($Record.views.card.palette | ForEach-Object {
      [ordered]@{ name = [string]$_.name; value = [string]$_.value }
    })
  }

  $colors = @()
  if ($Record.data -and $Record.data.colors) {
    $colors = @($Record.data.colors.PSObject.Properties | ForEach-Object {
      $c = $_.Value
      [ordered]@{
        key   = $_.Name
        name  = [string]$c.name
        value = [string]$c.value
        group = [string]$c.group
        usage = @($c.usage)
        use   = [string]$c.use
      }
    })
  }

  $fonts = [ordered]@{}
  if ($Record.data -and $Record.data.fonts) {
    foreach ($role in $Record.data.fonts.PSObject.Properties) {
      $f = $role.Value
      $fonts[$role.Name] = [ordered]@{
        family         = [string]$f.family
        use            = [string]$f.use
        character      = [string]$f.character
        substitute     = [string]$f.substitute
        substituteNote = [string]$f.substituteNote
        fallback       = [string]$f.fallback
      }
    }
  }

  $typography = @()
  if ($Record.data -and $Record.data.typography) {
    $typography = @($Record.data.typography | ForEach-Object {
      [ordered]@{
        name       = [string]$_.name
        font       = [string]$_.font
        weight     = $_.weight
        size       = [string]$_.size
        lineHeight = [string]$_.lineHeight
        tracking   = [string]$_.tracking
        scales     = if ($_.scales) {
          [ordered]@{
            size       = [string]$_.scales.size
            lineHeight = [string]$_.scales.lineHeight
            tracking   = [string]$_.scales.tracking
          }
        } else { $null }
        use        = [string]$_.use
      }
    })
  }

  $surfaces = @()
  if ($Record.data -and $Record.data.surfaces) {
    $surfaces = @($Record.data.surfaces | ForEach-Object {
      [ordered]@{
        name  = [string]$_.name
        level = $_.level
        use   = [string]$_.use
        css   = $_.css
      }
    })
  }

  $shots = @()
  if ($Record.screenshots) {
    $shots = @($Record.screenshots | Select-Object -First 2)
  }

  [ordered]@{
    id          = [string]$Record.uuid
    styleUrl    = "https://refero.design/styles/$($Record.uuid)"
    site        = [string]$Record.site.name
    domain      = [string]$Record.site.domain
    description = [string]$Record.site.description
    palette     = $palette
    colors      = $colors
    fonts       = $fonts
    typography  = $typography
    surfaces    = $surfaces
    screenshots = $shots
    video       = [string]$Record.video_preview_url
  }
}

$first = Get-ReferoPage -Page 1
$totalPages = [int]$first.pagination.pages
$totalCount = [int]$first.pagination.count
if ($MaxPages -gt 0 -and $MaxPages -lt $totalPages) {
  $pageLimit = $MaxPages
} else {
  $pageLimit = $totalPages
}

$records = New-Object System.Collections.ArrayList
for ($p = 1; $p -le $pageLimit; $p++) {
  if ($p -eq 1) {
    $payload = $first
  } else {
    $payload = Get-ReferoPage -Page $p
    Start-Sleep -Milliseconds 180
  }
  foreach ($record in $payload.records) {
    [void]$records.Add((Flatten-StyleRecord -Record $record))
  }
  Write-Host ("page {0}/{1} -> {2} records" -f $p, $pageLimit, $records.Count)
}

$catalog = [ordered]@{
  meta = [ordered]@{
    source       = 'https://api.refero.design/v1/styles'
    site         = 'https://refero.design/styles'
    fetchedAtUtc = (Get-Date).ToUniversalTime().ToString('yyyy-MM-ddTHH:mm:ssZ')
    pagesFetched = $pageLimit
    totalPages   = $totalPages
    reportedCount = $totalCount
    recordCount  = $records.Count
    note         = 'Derived from the public Refero styles API for offline design research. Each record links back to its Refero style page.'
  }
  records = $records
}

$catalogPath = Join-Path $OutDir 'refero-styles-catalog.json'
$catalog | ConvertTo-Json -Depth 12 | Set-Content -Path $catalogPath -Encoding UTF8

# ---- Aggregates used by the playbook -------------------------------------
$paletteGroups = $records | ForEach-Object { $_.palette } | Group-Object { $_.value.ToLower() }
$topPaletteColors = @($paletteGroups | Sort-Object Count -Descending | Select-Object -First 24 | ForEach-Object {
  $hex = $_.Name
  $name = ($_.Group | Select-Object -First 1).name
  [ordered]@{ hex = $hex; name = $name; count = $_.Count }
})

$accentColors = New-Object System.Collections.ArrayList
$fontFamilies = @{}
$fontSubstitutes = @{}
$neutralCounts = @{}
foreach ($rec in $records) {
  foreach ($c in $rec.colors) {
    $v = ([string]$c.value).ToLower()
    if ($v -match '^#[0-9a-f]{3,8}$') {
      if ($c.group -in @('accent', 'brand', 'success', 'warning', 'danger', 'error', 'info')) {
        [void]$accentColors.Add($v)
      } elseif ($c.group -eq 'neutral') {
        if (-not $neutralCounts.ContainsKey($v)) { $neutralCounts[$v] = 0 }
        $neutralCounts[$v]++
      }
    }
  }
  foreach ($role in $rec.fonts.Keys) {
    $family = $rec.fonts[$role].family
    if ($family) {
      $key = "$role|$family"
      if (-not $fontFamilies.ContainsKey($key)) { $fontFamilies[$key] = 0 }
      $fontFamilies[$key]++
    }
    $sub = $rec.fonts[$role].substitute
    if ($sub) {
      if (-not $fontSubstitutes.ContainsKey($sub)) { $fontSubstitutes[$sub] = 0 }
      $fontSubstitutes[$sub]++
    }
  }
}

$topAccents = @($accentColors | Group-Object | Sort-Object Count -Descending | Select-Object -First 24 | ForEach-Object {
  [ordered]@{ hex = $_.Name; count = $_.Count }
})
$topNeutrals = @($neutralCounts.GetEnumerator() | Sort-Object Value -Descending | Select-Object -First 16 | ForEach-Object {
  [ordered]@{ hex = $_.Key; count = $_.Value }
})
$topFonts = @($fontFamilies.GetEnumerator() | Sort-Object Value -Descending | Select-Object -First 24 | ForEach-Object {
  $parts = $_.Key -split '\|', 2
  [ordered]@{ role = $parts[0]; family = $parts[1]; count = $_.Value }
})
$topSubstitutes = @($fontSubstitutes.GetEnumerator() | Sort-Object Value -Descending | Select-Object -First 20 | ForEach-Object {
  [ordered]@{ family = $_.Key; count = $_.Value }
})

$displaySizes = @($records | ForEach-Object {
  $t = $_.typography | Where-Object { $_.name -eq 'display' } | Select-Object -First 1
  if (-not $t) { $t = $_.typography | Select-Object -First 1 }
  if ($t) { $t.size }
} | Where-Object { $_ } | Group-Object | Sort-Object Count -Descending | Select-Object -First 24 | ForEach-Object {
  [ordered]@{ size = $_.Name; count = $_.Count }
})

$lightLike = 0
$darkLike = 0
$unknownMode = 0
foreach ($rec in $records) {
  $canvas = $rec.surfaces | Where-Object { $_.level -eq 0 } | Select-Object -First 1
  $bg = $null
  if ($canvas -and $canvas.css -and $canvas.css.background) { $bg = [string]$canvas.css.background }
  if ($bg -match '^#[0-9a-fA-F]{6}$') {
    $r = [Convert]::ToInt32($bg.Substring(1,2),16)
    $g = [Convert]::ToInt32($bg.Substring(3,2),16)
    $b = [Convert]::ToInt32($bg.Substring(5,2),16)
    $lum = (0.2126*$r + 0.7152*$g + 0.0722*$b) / 255
    if ($lum -ge 0.5) { $lightLike++ } else { $darkLike++ }
  } else {
    $unknownMode++
  }
}

$stats = [ordered]@{
  recordCount        = $records.Count
  uniqueSites        = @($records | ForEach-Object { $_.domain } | Sort-Object -Unique).Count
  uniqueFontFamilies = @($fontFamilies.Keys | ForEach-Object { ($_ -split '\|',2)[1] } | Sort-Object -Unique).Count
  modeEstimate       = [ordered]@{ lightCanvas = $lightLike; darkCanvas = $darkLike; unknown = $unknownMode }
  topPaletteColors   = $topPaletteColors
  topAccentColors    = $topAccents
  topNeutralColors   = $topNeutrals
  topFonts           = $topFonts
  topSubstitutes     = $topSubstitutes
  topDisplaySizes    = $displaySizes
}

$statsPath = Join-Path $OutDir 'refero-stats.json'
$stats | ConvertTo-Json -Depth 8 | Set-Content -Path $statsPath -Encoding UTF8

Write-Host ''
Write-Host ("Saved {0} records across {1} pages to {2}" -f $records.Count, $pageLimit, $catalogPath)
Write-Host ("Unique domains: {0}; unique font families: {1}" -f $stats.uniqueSites, $stats.uniqueFontFamilies)
Write-Host ("Mode estimate: light={0} dark={1} unknown={2}" -f $lightLike, $darkLike, $unknownMode)
