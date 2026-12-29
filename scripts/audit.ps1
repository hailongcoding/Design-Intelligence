#requires -Version 5.1
<#
  scripts/audit.ps1 - integrity audit for the Design Intelligence repository.

  ASCII-only output so it is safe in Windows PowerShell 5.1 consoles.
  Exit code 0 = every check passed; 1 = at least one failure.

  Checks
    1. Required files exist.
    2. Skill frontmatter: name matches folder and description is present.
    3. JSON artifacts parse and carry the expected counts/shape.
    4. Markdown links and HTML href/src references resolve.
    5. Backticked repo-relative paths resolve (outside code fences).
    6. CSS brace balance (design-system CSS, landing.css plus specimen style block).
    7. motion.js bracket/quote sanity and DesignMotion API surface.
    8. UTF-8 validity and no replacement-character/mojibake corruption.
    9. Content regressions: Vanta 14-effect list, research index coverage.
    Inline/landing scripts are balanced in check 13; landing data files are
    required in check 1 and covered by reference and UTF-8 checks.
#>

$ErrorActionPreference = 'Stop'
$root = (Resolve-Path -LiteralPath (Join-Path $PSScriptRoot '..')).Path

$script:passCount = 0
$script:failCount = 0
$script:failures = New-Object 'System.Collections.Generic.List[string]'

function Add-Pass {
  param([string]$Name, [string]$Detail = '')
  $script:passCount++
  if ($Detail) { Write-Output ("[PASS] " + $Name + " - " + $Detail) }
  else { Write-Output ("[PASS] " + $Name) }
}

function Add-Fail {
  param([string]$Name, [string]$Detail = '')
  $script:failCount++
  $script:failures.Add($Name + ": " + $Detail)
  Write-Output ("[FAIL] " + $Name + " - " + $Detail)
}

function Get-RepoText {
  param([string]$RelativePath)
  $full = Join-Path $root ($RelativePath -replace '/', '\')
  return [System.IO.File]::ReadAllText($full, [System.Text.Encoding]::UTF8)
}

function Get-RepoFile {
  param([string]$RelativePath)
  return (Join-Path $root ($RelativePath -replace '/', '\'))
}

function Test-SessionTranscript {
  param([System.IO.FileInfo]$File)
  return ($File.DirectoryName -eq $root -and $File.Name -match '^session-[0-9a-f-]+\.md$')
}

function Get-MarkdownFiles {
  $all = Get-ChildItem -LiteralPath $root -Recurse -File -Filter '*.md'
  return @($all | Where-Object { $_.FullName -notmatch '\\node_modules\\' -and -not (Test-SessionTranscript $_) })
}

function Remove-FencedBlocks {
  param([string]$Text)
  return [regex]::Replace($Text, '(?s)```.*?```', '')
}

$dossiers = @(
  'aceternity-ui', 'animejs', 'auto-animate', 'bklit-ui', 'claudedesignskills',
  'cult-ui', 'fragments-ui', 'gsap-scrolltrigger', 'heroui', 'kokonut-ui-pro',
  'lenis', 'motion', 'react-bits', 'react-three-fiber', 'shaders', 'vanta'
)

$skillDirs = @(
  'design-intelligence', 'design-research-styles', 'component-pattern-craft',
  'motion-scroll-craft', 'landing-page-craft', 'component-page-craft'
)

$referenceFiles = @(
  'accessibility-performance', 'agent-ai-ui-patterns', 'anti-patterns',
  'component-page-blueprint', 'component-taxonomy', 'conversion-and-copy',
  'install-recipes', 'landing-page-blueprint', 'motion-cookbook',
  'scroll-patterns', 'shader-backgrounds', 'visual-foundations'
)

# ---------------------------------------------------------------------------
# 1. Required files
# ---------------------------------------------------------------------------
$required = New-Object 'System.Collections.Generic.List[string]'
$required.Add('AGENTS.md')
$required.Add('README.md')
$required.Add('index.html')
$required.Add('components.html')
$required.Add('sources.html')
foreach ($s in $skillDirs) { $required.Add(".opencode/skills/$s/SKILL.md") }
foreach ($f in @('README.md', 'tokens.css', 'tokens.json', 'base.css', 'components.css', 'patterns.css', 'motion.js', 'specimen.html')) { $required.Add("design-system/$f") }
foreach ($f in @('library.css', 'library.js', 'sources.css', 'sources.js')) { $required.Add("library/$f") }
foreach ($f in @('sources/README.md', 'sources/index.json', 'preview/preview.html', 'preview/preview.js', 'preview/compiler.js', 'preview/stage.js')) { $required.Add("library/$f") }
foreach ($f in @('data/catalog.js', 'vendor/react.umd.js', 'vendor/react-dom.umd.js', 'vendor/babel.min.js', 'vendor/tailwind.js', 'vendor/motion-react.js', 'vendor/lucide.js', 'vendor/d3.js', 'vendor/utils.js', 'vendor/gsap.min.js', 'vendor/sonner.js')) { $required.Add("library/$f") }
foreach ($f in @('landing.css', 'landing.js', 'catalog-index.js', 'atlas-recipes.js')) { $required.Add("landing/$f") }
foreach ($f in $referenceFiles) { $required.Add("references/$f.md") }
foreach ($d in $dossiers) { $required.Add("research/$d.md") }
foreach ($f in @('README.md', 'site-matrix.md', 'refero.md', 'refero/style-atlas.md', 'refero/refero-stats.json', 'refero/refero-styles-catalog.json', 'showcase/lenis-showcase.md', 'showcase/lenis-showcase.json')) { $required.Add("research/$f") }
foreach ($f in @('audit.ps1', 'import-refero.ps1', 'compact-refero.ps1', 'extract-lenis-showcase.ps1', 'build-landing-index.ps1')) { $required.Add("scripts/$f") }

$missing = @()
foreach ($rel in $required) {
  if (-not (Test-Path -LiteralPath (Get-RepoFile $rel) -PathType Leaf)) { $missing += $rel }
}
if ($missing.Count -eq 0) {
  Add-Pass 'Required files exist' ($required.Count.ToString() + ' files present')
} else {
  Add-Fail 'Required files exist' ('missing: ' + ($missing -join ', '))
  Write-Output ''
  Write-Output ("Summary: " + $script:passCount + " passed, " + $script:failCount + " failed")
  exit 1
}

# ---------------------------------------------------------------------------
# 2. Skill frontmatter
# ---------------------------------------------------------------------------
$skillProblems = @()
foreach ($dir in $skillDirs) {
  $rel = ".opencode/skills/$dir/SKILL.md"
  $lines = (Get-RepoText $rel) -split "\r?\n"
  if ($lines.Count -lt 4 -or $lines[0].Trim() -ne '---') {
    $skillProblems += "$dir (no opening ---)"
    continue
  }
  $close = -1
  for ($i = 1; $i -lt $lines.Count; $i++) {
    if ($lines[$i].Trim() -eq '---') { $close = $i; break }
  }
  if ($close -lt 0) { $skillProblems += "$dir (no closing ---)"; continue }
  $fm = @()
  if ($close -gt 1) { $fm = $lines[1..($close - 1)] }

  $nameVal = ''
  $descParts = New-Object 'System.Collections.Generic.List[string]'
  $inDesc = $false
  foreach ($line in $fm) {
    if ($line -match '^name:\s*(.*)$') {
      $nameVal = $Matches[1].Trim().Trim([char]34, [char]39)
      $inDesc = $false
    } elseif ($line -match '^description:\s*(.*)$') {
      $inDesc = $true
      if ($Matches[1].Trim()) { $descParts.Add($Matches[1].Trim()) }
    } elseif ($inDesc -and $line -match '^\s+\S') {
      $descParts.Add($line.Trim())
    } elseif ($line -match '^[A-Za-z_][A-Za-z0-9_-]*:') {
      $inDesc = $false
    }
  }
  $desc = ($descParts -join ' ').Trim()
  if ($nameVal -ne $dir) { $skillProblems += "$dir (name is '$nameVal')" }
  if ($desc.Length -lt 40) { $skillProblems += "$dir (description missing or shorter than 40 chars)" }
}
if ($skillProblems.Count -eq 0) {
  Add-Pass 'Skill frontmatter' '6 skills: name matches folder and description is present'
} else {
  Add-Fail 'Skill frontmatter' ($skillProblems -join '; ')
}

# ---------------------------------------------------------------------------
# 3. JSON artifacts
# ---------------------------------------------------------------------------
try {
  $tokens = (Get-RepoText 'design-system/tokens.json') | ConvertFrom-Json
  $tokenKeys = @('$schema', 'meta', 'color', 'typography', 'space', 'radius', 'shadow', 'motion', 'z')
  $tokenProps = @($tokens.PSObject.Properties.Name)
  $missingTokenKeys = @($tokenKeys | Where-Object { $tokenProps -notcontains $_ })
  $lightRoles = @($tokens.color.semantic.light.PSObject.Properties).Count
  $darkRoles = @($tokens.color.semantic.dark.PSObject.Properties).Count
  $typeSizes = @($tokens.typography.size.PSObject.Properties).Count
  $spaceKeys = @($tokens.space.PSObject.Properties).Count
  $okTokens = ($missingTokenKeys.Count -eq 0) -and ($lightRoles -gt 0) -and ($darkRoles -gt 0) -and ($typeSizes -gt 0) -and ($spaceKeys -gt 0)
  $tokenDetail = "lightRoles=$lightRoles darkRoles=$darkRoles typeSizes=$typeSizes spaceGroups=$spaceKeys"
  if ($missingTokenKeys.Count -gt 0) { $tokenDetail += " missingKeys=$($missingTokenKeys -join ',')" }
  if ($okTokens) { Add-Pass 'tokens.json structure' $tokenDetail } else { Add-Fail 'tokens.json structure' $tokenDetail }
} catch {
  Add-Fail 'tokens.json structure' ('parse error: ' + $_.Exception.Message)
}

$catalogCount = 0
try {
  $cat = (Get-RepoText 'research/refero/refero-styles-catalog.json') | ConvertFrom-Json
  $records = @($cat.records)
  $catalogCount = $records.Count
  $reqProps = @('id', 'url', 'site', 'domain', 'description', 'palette', 'accents', 'neutrals', 'fonts', 'typography', 'surfaces')
  $shapeBad = 0
  $typoRecords = 0
  $surfaceRecords = 0
  $ids = New-Object 'System.Collections.Generic.HashSet[string]'
  $domains = New-Object 'System.Collections.Generic.HashSet[string]'
  $siteNames = New-Object 'System.Collections.Generic.HashSet[string]'
  foreach ($r in $records) {
    $props = @($r.PSObject.Properties.Name)
    $bad = $false
    foreach ($p in $reqProps) { if ($props -notcontains $p) { $bad = $true; break } }
    if ($bad) { $shapeBad++ }
    if (@($r.typography).Count -gt 0) { $typoRecords++ }
    if (@($r.surfaces).Count -gt 0) { $surfaceRecords++ }
    if ($r.id) { [void]$ids.Add([string]$r.id) }
    if ($r.domain) { [void]$domains.Add([string]$r.domain) }
    if ($r.site) { [void]$siteNames.Add([string]$r.site) }
  }
  $metaCount = 0
  if ($cat.meta -and $cat.meta.recordCount) { $metaCount = [int]$cat.meta.recordCount }
  $okCatalog = ($records.Count -eq 1201) -and ($metaCount -eq 1201) -and ($shapeBad -eq 0) -and ($typoRecords -gt 0) -and ($surfaceRecords -gt 0) -and ($ids.Count -eq 1201) -and ($domains.Count -eq 1201)
  $catDetail = "records=$($records.Count) meta.recordCount=$metaCount uniqueIds=$($ids.Count) domains=$($domains.Count) distinctSiteNames=$($siteNames.Count) recordsWithTypography=$typoRecords recordsWithSurfaces=$surfaceRecords badShape=$shapeBad"
  if ($okCatalog) { Add-Pass 'Refero catalog count and shape' $catDetail } else { Add-Fail 'Refero catalog count and shape' $catDetail }
} catch {
  Add-Fail 'Refero catalog count and shape' ('parse error: ' + $_.Exception.Message)
}

try {
  $stats = (Get-RepoText 'research/refero/refero-stats.json') | ConvertFrom-Json
  $subs = @($stats.topSubstitutes).Count
  $sizes = @($stats.topDisplaySizes).Count
  $okStats = ([int]$stats.recordCount -eq 1201) -and ([int]$stats.recordCount -eq $catalogCount) -and ([int]$stats.uniqueFontFamilies -eq 1542) -and ($subs -gt 0) -and ($sizes -gt 0)
  $statsDetail = "recordCount=$($stats.recordCount) catalogRecords=$catalogCount uniqueFontFamilies=$($stats.uniqueFontFamilies) topSubstitutes=$subs topDisplaySizes=$sizes"
  if ($okStats) { Add-Pass 'Refero stats' $statsDetail } else { Add-Fail 'Refero stats' $statsDetail }
} catch {
  Add-Fail 'Refero stats' ('parse error: ' + $_.Exception.Message)
}

try {
  $showcase = (Get-RepoText 'research/showcase/lenis-showcase.json') | ConvertFrom-Json
  $showcaseSites = @($showcase.sites)
  $ranksOk = $true
  for ($i = 0; $i -lt $showcaseSites.Count; $i++) {
    if ([int]$showcaseSites[$i].rank -ne ($i + 1)) { $ranksOk = $false; break }
  }
  $urls = New-Object 'System.Collections.Generic.HashSet[string]'
  foreach ($site in $showcaseSites) { if ($site.url) { [void]$urls.Add([string]$site.url) } }
  $reported = [int]$showcase.meta.reportedCount
  $extracted = [string]$showcase.meta.extractedAtUtc
  $okShowcase = ($showcaseSites.Count -eq 276) -and ($reported -eq 276) -and $ranksOk -and ($urls.Count -eq 276) -and ($extracted.Length -gt 0)
  $scDetail = "sites=$($showcaseSites.Count) reportedCount=$reported sequentialRanks=$ranksOk uniqueUrls=$($urls.Count) extractedAtUtc=$extracted"
  if ($okShowcase) { Add-Pass 'Lenis showcase JSON' $scDetail } else { Add-Fail 'Lenis showcase JSON' $scDetail }
} catch {
  Add-Fail 'Lenis showcase JSON' ('parse error: ' + $_.Exception.Message)
}

$showcaseMd = Get-RepoText 'research/showcase/lenis-showcase.md'
$rows = @([regex]::Matches($showcaseMd, '(?m)^\|\s*(\d+)\s*\|'))
$rowsSequential = $true
for ($i = 0; $i -lt $rows.Count; $i++) {
  if ([int]$rows[$i].Groups[1].Value -ne ($i + 1)) { $rowsSequential = $false; break }
}
if ($rows.Count -eq 276 -and $rowsSequential) {
  Add-Pass 'Lenis showcase Markdown' '276 sequential table rows'
} else {
  Add-Fail 'Lenis showcase Markdown' ("tableRows=$($rows.Count) sequential=$rowsSequential")
}

# ---------------------------------------------------------------------------
# 4. Markdown links and HTML references
# ---------------------------------------------------------------------------
$mdFiles = @(Get-MarkdownFiles)
$linkCount = 0
$badLinks = @()
foreach ($f in $mdFiles) {
  $text = Remove-FencedBlocks ([System.IO.File]::ReadAllText($f.FullName, [System.Text.Encoding]::UTF8))
  $matches = [regex]::Matches($text, '\]\(([^)\r\n]+)\)')
  foreach ($m in $matches) {
    $target = $m.Groups[1].Value.Trim()
    if ($target -match '^([A-Za-z][A-Za-z0-9+.-]*:|#|//)') { continue }
    $target = $target -replace '\s+["''][^"'']*["'']\s*$', ''
    if ($target -match '^<(.+)>$') { $target = $Matches[1] }
    $clean = ($target -split '#')[0]
    $clean = ($clean -split '\?')[0]
    if (-not $clean) { continue }
    $linkCount++
    $resolved = Join-Path $f.DirectoryName ($clean -replace '/', '\')
    if (-not (Test-Path -LiteralPath $resolved)) {
      $decoded = [System.Uri]::UnescapeDataString($clean)
      $resolved2 = Join-Path $f.DirectoryName ($decoded -replace '/', '\')
      if (-not (Test-Path -LiteralPath $resolved2)) {
        $badLinks += ($f.Name + ' -> ' + $clean)
      }
    }
  }
}
if ($badLinks.Count -eq 0) {
  if ($linkCount -eq 0) { Add-Pass 'Markdown links resolve' 'no inline markdown links found (docs use backticked paths)' }
  else { Add-Pass 'Markdown links resolve' ("$linkCount inline markdown links checked") }
} else {
  Add-Fail 'Markdown links resolve' ($badLinks -join '; ')
}

$htmlFiles = @(Get-ChildItem -LiteralPath $root -Recurse -File -Filter '*.html' | Where-Object { $_.FullName -notmatch '\\node_modules\\' })
$htmlRefs = 0
$badHtmlRefs = @()
foreach ($f in $htmlFiles) {
  $text = [System.IO.File]::ReadAllText($f.FullName, [System.Text.Encoding]::UTF8)
  $matches = [regex]::Matches($text, '(?i)(?:href|src)\s*=\s*["'']([^"'']+)["'']')
  foreach ($m in $matches) {
    $raw = $m.Groups[1].Value.Trim()
    if ($raw -match '^([A-Za-z][A-Za-z0-9+.-]*:|#|//)') { continue }
    $clean = ($raw -split '[?#]')[0]
    if (-not $clean) { continue }
    $htmlRefs++
    $resolved = Join-Path $f.DirectoryName ($clean -replace '/', '\')
    if (-not (Test-Path -LiteralPath $resolved)) {
      $badHtmlRefs += ($f.Name + ' -> ' + $raw)
    }
  }
}
if ($badHtmlRefs.Count -eq 0) {
  Add-Pass 'HTML local href/src references resolve' ("$htmlRefs local references across $($htmlFiles.Count) HTML file(s)")
} else {
  Add-Fail 'HTML local href/src references resolve' ($badHtmlRefs -join '; ')
}

# ---------------------------------------------------------------------------
# 5. Backticked repo-relative paths in Markdown
# ---------------------------------------------------------------------------
$pathPrefixes = @('AGENTS.md', 'README.md', 'index.html', 'components.html', 'sources.html', 'design-system/', 'library/', 'landing/', 'references/', 'research/', 'scripts/', '.opencode/')
$looseNames = @('specimen.html', 'tokens.css', 'tokens.json', 'base.css', 'components.css', 'patterns.css', 'library.css', 'library.js', 'sources.css', 'sources.js', 'motion.js')
$allBasenames = New-Object 'System.Collections.Generic.HashSet[string]'
foreach ($f in (Get-ChildItem -LiteralPath $root -Recurse -File)) { [void]$allBasenames.Add($f.Name) }

$btChecked = 0
$btSeen = New-Object 'System.Collections.Generic.HashSet[string]'
$badBt = @()
foreach ($f in $mdFiles) {
  $text = Remove-FencedBlocks ([System.IO.File]::ReadAllText($f.FullName, [System.Text.Encoding]::UTF8))
  $matches = [regex]::Matches($text, '`([^`\r\n]+)`')
  foreach ($m in $matches) {
    $tok = $m.Groups[1].Value.Trim()
    if (-not $tok) { continue }
    if ($tok.StartsWith('./')) { $tok = $tok.Substring(2) }
    if ($tok -match '[\s<>*{}|()\[\]="'',;:]') { continue }
    if ($tok.Contains('...')) { continue }
    if ($tok.IndexOf([char]0x2026) -ge 0) { continue }

    $isCandidate = $false
    $isLoose = $false
    foreach ($p in $pathPrefixes) {
      if ($tok -eq $p.TrimEnd('/') -or $tok.StartsWith($p)) { $isCandidate = $true; break }
    }
    if ((-not $isCandidate) -and ($looseNames -contains $tok)) { $isCandidate = $true; $isLoose = $true }
    if (-not $isCandidate) { continue }
    if (-not $btSeen.Add($tok)) { continue }
    $btChecked++

    $pathPart = ($tok -split '#')[0]
    if ($isLoose) {
      if (-not $allBasenames.Contains($pathPart)) { $badBt += ($f.Name + ' -> ' + $tok) }
      continue
    }
    $isDir = $pathPart.EndsWith('/')
    $relPath = $pathPart.TrimEnd('/')
    if (-not $relPath) { continue }
    $resolved = Get-RepoFile $relPath
    if ($isDir) {
      if (-not (Test-Path -LiteralPath $resolved -PathType Container)) { $badBt += ($f.Name + ' -> ' + $tok) }
    } else {
      if (-not ((Test-Path -LiteralPath $resolved -PathType Leaf) -or (Test-Path -LiteralPath $resolved -PathType Container))) { $badBt += ($f.Name + ' -> ' + $tok) }
    }
  }
}
if ($badBt.Count -eq 0) {
  Add-Pass 'Backticked repo paths resolve' ("$btChecked distinct paths checked across $($mdFiles.Count) Markdown files")
} else {
  Add-Fail 'Backticked repo paths resolve' ($badBt -join '; ')
}

# ---------------------------------------------------------------------------
# 6. CSS brace balance
# ---------------------------------------------------------------------------
function Get-CssBalance {
  param([string]$Source)
  $t = [regex]::Replace($Source, '(?s)/\*.*?\*/', '')
  $t = [regex]::Replace($t, '"(?:\\.|[^"\\])*"', '""')
  $t = [regex]::Replace($t, "'(?:\\.|[^'\\])*'", "''")
  $open = 0; $close = 0; $depth = 0; $minDepth = 0
  foreach ($ch in $t.ToCharArray()) {
    if ($ch -eq '{') { $open++; $depth++ }
    elseif ($ch -eq '}') { $close++; $depth--; if ($depth -lt $minDepth) { $minDepth = $depth } }
  }
  $ok = ($open -eq $close) -and ($depth -eq 0) -and ($minDepth -eq 0)
  return [pscustomobject]@{ Ok = $ok; Detail = "open=$open close=$close finalDepth=$depth minDepth=$minDepth" }
}

$cssProblems = @()
$cssDetails = @()
foreach ($rel in @('design-system/tokens.css', 'design-system/base.css', 'design-system/components.css', 'design-system/patterns.css', 'library/library.css', 'library/sources.css', 'landing/landing.css')) {
  $r = Get-CssBalance (Get-RepoText $rel)
  if ($r.Ok) { $cssDetails += (($rel -split '/')[-1] + " (" + $r.Detail + ")") }
  else { $cssProblems += ($rel + " (" + $r.Detail + ")") }
}
$specimenHtml = Get-RepoText 'design-system/specimen.html'
$styleMatches = [regex]::Matches($specimenHtml, '(?s)<style[^>]*>(.*?)</style>')
$styleIndex = 0
foreach ($sm in $styleMatches) {
  $styleIndex++
  $r = Get-CssBalance $sm.Groups[1].Value
  if ($r.Ok) { $cssDetails += ("specimen style " + $styleIndex + " (" + $r.Detail + ")") }
  else { $cssProblems += ("specimen style " + $styleIndex + " (" + $r.Detail + ")") }
}
if ($cssProblems.Count -eq 0) {
  Add-Pass 'CSS brace balance' ($cssDetails -join '; ')
} else {
  Add-Fail 'CSS brace balance' ($cssProblems -join '; ')
}

# ---------------------------------------------------------------------------
# 7. motion.js syntax sanity + DesignMotion API surface
# ---------------------------------------------------------------------------
function Get-JsBalance {
  param([string]$Source)
  $curly = 0; $paren = 0; $square = 0
  $state = 'code'
  $i = 0
  $n = $Source.Length
  while ($i -lt $n) {
    $c = $Source[$i]
    $nx = [char]0
    if ($i + 1 -lt $n) { $nx = $Source[$i + 1] }
    if ($state -eq 'code') {
      if ($c -eq '/' -and $nx -eq '/') { $state = 'line'; $i += 2; continue }
      if ($c -eq '/' -and $nx -eq '*') { $state = 'block'; $i += 2; continue }
      if ($c -eq '"') { $state = 'dq'; $i++; continue }
      if ($c -eq "'") { $state = 'sq'; $i++; continue }
      if ($c -eq '`') { $state = 'tpl'; $i++; continue }
      if ($c -eq '{') { $curly++ }
      elseif ($c -eq '}') { $curly-- }
      elseif ($c -eq '(') { $paren++ }
      elseif ($c -eq ')') { $paren-- }
      elseif ($c -eq '[') { $square++ }
      elseif ($c -eq ']') { $square-- }
      if ($curly -lt 0 -or $paren -lt 0 -or $square -lt 0) { return ('negative balance at char ' + $i) }
      $i++
      continue
    }
    if ($state -eq 'line') {
      if ([int]$c -eq 10) { $state = 'code' }
      $i++
      continue
    }
    if ($state -eq 'block') {
      if ($c -eq '*' -and $nx -eq '/') { $state = 'code'; $i += 2 } else { $i++ }
      continue
    }
    if ($state -eq 'tpl') {
      if ($c -eq '\') { $i += 2; continue }
      if ($c -eq '`') { $state = 'code' }
      $i++
      continue
    }
    if ($c -eq '\') { $i += 2; continue }
    if (($state -eq 'dq' -and $c -eq '"') -or ($state -eq 'sq' -and $c -eq "'")) { $state = 'code' }
    $i++
  }
  if ($state -ne 'code') { return ('unterminated ' + $state + ' context') }
  if ($curly -ne 0 -or $paren -ne 0 -or $square -ne 0) { return "unclosed curly=$curly paren=$paren square=$square" }
  return 'ok'
}

$motionJs = Get-RepoText 'design-system/motion.js'
$jsBalance = Get-JsBalance $motionJs
$apiNames = @('init', 'initHeader', 'initReveal', 'initPointerGlow', 'initCountUp', 'initLenis', 'initScrollProgress', 'prefersReducedMotion', 'onMotionChange')
$missingApi = @()
$exportAt = $motionJs.LastIndexOf('global.DesignMotion')
if ($exportAt -lt 0) {
  $missingApi += 'DesignMotion export'
} else {
  $exportBlock = $motionJs.Substring($exportAt)
  foreach ($api in $apiNames) {
    if ($exportBlock -notmatch ('(?m)^\s*' + [regex]::Escape($api) + '\s*:')) { $missingApi += $api }
  }
  if ($exportBlock -match 'smoothScroll\s*:') { $missingApi += 'unexpected smoothScroll export' }
}
if ($jsBalance -eq 'ok' -and $missingApi.Count -eq 0) {
  Add-Pass 'motion.js syntax and API surface' 'delimiters balanced; 9 DesignMotion members exported; no smoothScroll'
} else {
  Add-Fail 'motion.js syntax and API surface' ("balance=$jsBalance missing=$($missingApi -join ',')")
}

# Landing scripts + inline script blocks in all HTML pages (no src attribute).
$landingJsFiles = @('landing/landing.js', 'landing/catalog-index.js', 'landing/atlas-recipes.js', 'library/library.js', 'library/sources.js', 'library/preview/compiler.js', 'library/preview/stage.js', 'library/preview/preview.js')
$inlineProblems = @()
$landingBalanced = 0
foreach ($rel in $landingJsFiles) {
  $res = Get-JsBalance (Get-RepoText $rel)
  if ($res -eq 'ok') { $landingBalanced++ }
  else { $inlineProblems += ($rel + ": " + $res) }
}

$inlineChecked = 0
foreach ($htmlFile in $htmlFiles) {
  $htmlText = [System.IO.File]::ReadAllText($htmlFile.FullName, [System.Text.Encoding]::UTF8)
  $inlineScripts = [regex]::Matches($htmlText, '(?s)<script(?![^>]*\bsrc=)[^>]*>(.*?)</script>')
  $scriptIndex = 0
  foreach ($ism in $inlineScripts) {
    $scriptIndex++
    $body = $ism.Groups[1].Value
    if (-not $body.Trim()) { continue }
    $inlineChecked++
    $res = Get-JsBalance $body
    if ($res -ne 'ok') { $inlineProblems += ($htmlFile.Name + " inline script " + $scriptIndex + ": " + $res) }
  }
}
if ($inlineProblems.Count -eq 0) {
  Add-Pass 'Inline script balance' ("$landingBalanced/$($landingJsFiles.Count) landing scripts balanced; $inlineChecked inline block(s) across $($htmlFiles.Count) HTML file(s) balanced")
} else {
  Add-Fail 'Inline script balance' ($inlineProblems -join '; ')
}

# ---------------------------------------------------------------------------
# 8. UTF-8 validity and mojibake
# ---------------------------------------------------------------------------
$strictUtf8 = New-Object System.Text.UTF8Encoding($false, $true)
$textFiles = New-Object 'System.Collections.Generic.List[object]'
foreach ($ext in @('.md', '.html', '.css', '.js', '.json', '.ps1')) {
  $found = Get-ChildItem -LiteralPath $root -Recurse -File -Filter ("*" + $ext) | Where-Object { $_.FullName -notmatch '\\node_modules\\' -and -not (Test-SessionTranscript $_) }
  foreach ($f in $found) { $textFiles.Add($f) }
}
$encodingProblems = @()
$replacementHits = 0
$mojibakeHits = 0
# Regex uses escapes only so this script stays pure ASCII.
$mojibakePattern = '[\u00C2\u00C3][\u0080-\u00BF]|\u00E2\u20AC|\u00F0\u0178'
foreach ($f in $textFiles) {
  $bytes = [System.IO.File]::ReadAllBytes($f.FullName)
  $text = ''
  try {
    $text = $strictUtf8.GetString($bytes)
  } catch {
    $encodingProblems += ($f.FullName.Substring($root.Length + 1) + ' (invalid UTF-8)')
    continue
  }
  if ($text.IndexOf([char]0xFFFD) -ge 0) {
    $replacementHits++
    $encodingProblems += ($f.FullName.Substring($root.Length + 1) + ' (U+FFFD found)')
  }
  $moji = [regex]::Matches($text, $mojibakePattern)
  if ($moji.Count -gt 0) {
    $mojibakeHits += $moji.Count
    $encodingProblems += ($f.FullName.Substring($root.Length + 1) + ' (mojibake sequence)')
  }
}
if ($encodingProblems.Count -eq 0) {
  Add-Pass 'UTF-8 validity and mojibake' ("$($textFiles.Count) text files valid; replacement chars=0; mojibake sequences=0")
} else {
  Add-Fail 'UTF-8 validity and mojibake' ($encodingProblems -join '; ')
}

# ---------------------------------------------------------------------------
# 9. Content regressions
# ---------------------------------------------------------------------------
$vanta = Get-RepoText 'research/vanta.md'
$effects = @('birds', 'cells', 'clouds', 'clouds2', 'dots', 'fog', 'globe', 'halo', 'net', 'rings', 'ripple', 'topology', 'trunk', 'waves')
$missingFx = @()
foreach ($fx in $effects) {
  if ($vanta -notmatch ('\b' + [regex]::Escape($fx) + '\b')) { $missingFx += $fx }
}
$staleVanta = @()
foreach ($f in $mdFiles) {
  $t = [System.IO.File]::ReadAllText($f.FullName, [System.Text.Encoding]::UTF8)
  if ($t -match '(?i)\b15\s+(Vanta|drop-in|WebGL backgrounds|effects|animated)') { $staleVanta += $f.Name }
}
if ($missingFx.Count -eq 0 -and $staleVanta.Count -eq 0) {
  Add-Pass 'Vanta 14-effect content' 'all 14 effect names present in research/vanta.md; no stale 15-effect claims'
} else {
  Add-Fail 'Vanta 14-effect content' ("missingEffects=[$($missingFx -join ',')] staleClaimsIn=[$($staleVanta -join ',')]")
}

$researchReadme = Get-RepoText 'research/README.md'
$unindexed = @()
foreach ($d in $dossiers) {
  if ($researchReadme -notmatch [regex]::Escape('research/' + $d + '.md')) { $unindexed += ($d + '.md') }
}
if ($unindexed.Count -eq 0) {
  Add-Pass 'Research index coverage' 'all 16 source dossiers named in research/README.md'
} else {
  Add-Fail 'Research index coverage' ('not named in research/README.md: ' + ($unindexed -join ', '))
}

$atlas = Get-RepoText 'research/refero/style-atlas.md'
$atlasCount = [regex]::Matches($atlas, '(?m)^###\s+\d{2}\s').Count
if ($atlasCount -eq 44) {
  Add-Pass 'Style atlas recipe count' '44 numbered style recipes'
} else {
  Add-Fail 'Style atlas recipe count' ("numbered '### NN ' headings=$atlasCount expected=44")
}

# ---------------------------------------------------------------------------
# Summary
# ---------------------------------------------------------------------------
Write-Output ''
Write-Output ("Summary: " + $script:passCount + " passed, " + $script:failCount + " failed")
if ($script:failCount -gt 0) {
  Write-Output 'Failures:'
  foreach ($line in $script:failures) { Write-Output ('  - ' + $line) }
  exit 1
}
exit 0
