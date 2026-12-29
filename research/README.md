# Research Index

Evidence gathered on **2026-12-25** from the 20 browser tabs open on monitor 2
plus `https://refero.design/styles`. Every file here records what a source
actually offers, with URLs, counts and the patterns worth carrying into
`design-system/` and `references/`.

## Read in this order

1. `research/site-matrix.md` — all 21 sources side by side: what each is for,
   what to borrow, what to ignore, primary links.
2. `research/refero.md` — the style-research engine, its UI/taxonomies, public
   API, and the 1,201-site study with aggregate numbers.
3. `research/refero/style-atlas.md` — 44 Refero style directions translated
   into concrete recipes (palette, type pairing, layout signature, motion).
4. The per-site dossier for whatever you are about to use.

## Source dossiers

| Source | Tab URL | Dossier | Kind |
| --- | --- | --- | --- |
| Refero | `https://refero.design/styles` | `research/refero.md` | Style research + catalog |
| Shaders | `https://shaders.com` | `research/shaders.md` | WebGPU effect library + agent workflow |
| Kokonut UI Pro | `https://kokonutui.pro/docs/components` | `research/kokonut-ui-pro.md` | Component/section catalogue, agentic UI |
| Bklit UI | `https://bklit.com/docs/components` | `research/bklit-ui.md` | Animated chart components |
| HeroUI | `https://heroui.com/en/docs/react/components` | `research/heroui.md` | Accessible component system (free + Pro) |
| Cult UI | `https://cult-ui.com/docs` | `research/cult-ui.md` | shadcn registry, Motion + Base UI |
| Motion | `https://motion.dev/docs` | `research/motion.md` | Animation library + AI kit |
| React Bits | `https://reactbits.dev/get-started/installation` | `research/react-bits.md` | Copy-owned animated components |
| Fragments UI | `https://usefragments.com/components` | `research/fragments-ui.md` | Accessible React component library (AI kit) |
| Aceternity UI | `https://ui.aceternity.com/components` | `research/aceternity-ui.md` | Free + Pro effects/component catalogue |
| freshclaudedesignskills | `https://github.com/freshtechbro/claudedesignskills` | `research/claudedesignskills.md` | Agent skill bundles for 3D/motion tools |
| Anime.js | `https://animejs.com/documentation` | `research/animejs.md` | JS animation engine (v4) |
| GSAP | `https://gsap.com/docs/v3/Installation/` | `research/gsap-scrolltrigger.md` | Professional animation + ScrollTrigger |
| React Three Fiber | `https://r3f.docs.pmnd.rs/getting-started/introduction` | `research/react-three-fiber.md` | React renderer for three.js |
| Vanta | `https://github.com/tengbao/vanta` | `research/vanta.md` | Drop-in WebGL backgrounds |
| AutoAnimate | `https://auto-animate.formkit.com` | `research/auto-animate.md` | One-line list transitions |
| Lenis | `https://github.com/darkroomengineering/lenis/tree/main` | `research/lenis.md` | Smooth scrolling |
| Lenis showcase (276 sites) | `https://lenis.dev/showcase` | `research/showcase/lenis-showcase.md` | Live reference directory |
| react-bits repo | `https://github.com/DavidHDev/react-bits` | covered in `research/react-bits.md` | Source, license, install |
| auto-animate repo | `https://github.com/formkit/auto-animate` | covered in `research/auto-animate.md` | Source, license |
| Vanta repo | `https://github.com/tengbao/vanta` | covered in `research/vanta.md` | Source, effects list |

## Data files

| File | Size / count | Schema |
| --- | --- | --- |
| `research/refero/refero-styles-catalog.json` | 1,201 records, ~3.98 MB | `{ meta, records: [{ id, url, site, domain, description, palette, accents, neutrals, fonts, typography, surfaces }] }` |
| `research/refero/refero-stats.json` | ~24 KB | `{ recordCount, uniqueSites, uniqueFontFamilies, modeEstimate, topPaletteColors, topAccentColors, topNeutralColors, topFonts, topSubstitutes, topDisplaySizes }` |
| `research/showcase/lenis-showcase.json` | 276 entries | Structured extraction of the Lenis showcase |
| `research/showcase/lenis-showcase.md` | 276 rows | Markdown table `# · Site · URL` + notes |

Record notes for the Refero catalog:

- `palette` — ordered visited hex palette as `{ value, name? }`; `accents` — the
  accent colors; `neutrals` — neutral ramp.
- `fonts` — object keyed by role (`sans`, `mono`, `serif`, `display`,
  `label-mono`, …); each has `family`, `substitute`, `use`.
- `typography` — array of `{ name, font, weight, size, lineHeight, tracking,
  use }` describing real roles on that site.
- `surfaces` — array of `{ name, level, use, background, color }` describing
  canvas, panel, card and gradient layers.
- `url` — deep link `https://refero.design/styles/<uuid>`.

Example queries in PowerShell:

```powershell
# Find sites with a serif display or mono accent
$c = Get-Content .\research\refero\refero-styles-catalog.json -Raw -Encoding UTF8 | ConvertFrom-Json
$c.records | Where-Object { $_.fonts.serif.family -match 'Instrument|Editorial|Signifier' } |
  Select-Object -First 20 site, domain, description

# Find dark-canvas records with acid accents
$c.records | Where-Object {
  ($_.surfaces | Where-Object { $_.level -eq 0 -and $_.background -match '^#(0|1)[0-9a-f]{5}' }) -and
  ($_.accents | Where-Object { $_.value -match '#(d|e|f)[0-9a-f]{5}' })
} | Select-Object -First 20 site, domain
```

## Refresh commands (PowerShell 5.1)

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\import-refero.ps1
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\compact-refero.ps1
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\extract-lenis-showcase.ps1
```

`import-refero.ps1` pages through `https://api.refero.design/v1/styles?page=N`
(24 records per page, 51 pages), caches raw pages under a temp folder and writes
the raw catalog. `compact-refero.ps1` reduces it to the compact catalog and
stats above. `extract-lenis-showcase.ps1` reads the JSON-LD on the Lenis
showcase page. Re-run `scripts/audit.ps1` after refreshing (it checks counts).

## Reliability & caveats

- **Snapshot in time.** Counts and library versions were true on 2026-12-25.
  Version-specific facts are called out per dossier (e.g. Motion v15.0.1,
  GSAP v3.15, Anime.js v4, R3F v9 docs, Lenis v1). Re-check before installing.
- **Aggregates are descriptive, not prescriptive.** Refero's common values show
  what shipped sites do, not what every page should do.
- **Older third-party examples.** The freshclaudedesignskills documentation
  included some Anime.js v3 / earlier-library syntax; the dossiers record the
  verified current APIs separately. Do not copy old snippets blindly.
- **No brand assets.** Logos, screenshots and proprietary fonts referenced in
  records belong to their owners. Extract patterns and palettes, not assets.
- **Licenses.** Each dossier notes licensing where known. React Bits is MIT +
  Commons Clause; paid tiers (HeroUI Pro, Kokonut Pro, Aceternity Pro, Motion
  Plus, Cult Pro) require their own license before production use.
