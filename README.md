# Design Intelligence

A **repo-local design intelligence system**: the distilled visual, component,
motion and AI-interface knowledge of 20 live design-engineering sites plus a
1,201-record Refero style study, packaged so any coding agent that starts in
this folder inherits the same taste and the same tools.

It is not a framework and has no build step. It is:

- **instructions** (`AGENTS.md`) that every agent session loads automatically,
- **six on-demand skills** in `.opencode/skills/` that route to the right craft
  guide for the task,
- **twelve reference guides** in `references/` that are opinionated enough to
  act on,
- **a small working design system** in `design-system/` (semantic tokens, base
  styles, ~60 component primitives, research-derived `patterns.css`,
  dependency-free motion helpers, and an internal specimen sheet),
- **the evidence** in `research/` — per-site notes, a searchable 1,201-site
  catalog, aggregate statistics and a 44-direction style atlas,
- **a built landing page** (`index.html`) — the public face and repo front
  door, assembled from the same tokens with live exhibits,
- **a unified Library page** (`components.html`) — one browsable catalogue of
  the **52 in-house patterns** and the **1,193 extracted third-party
  components** (1,245 entries, 16 collections). A tree sidebar on the left
  carries search (with `/` shortcut), Live-only / kind / sort facets, then
  **Explore all → 16 collections → families → item leaves** as an expandable
  tree (collections and families open their own grids; a leaf opens its
  detail). On narrow screens it becomes a drawer. The main column has three
  hash views: **Explore** (head with stats box and collection jump chips, then
  the full grid), **Collection** (header with facts, license links and
  React-Bits-style family sub-tabs) and **Detail** (a full in-main component
  view — Preview | Code tabs, copyable source files, docs, previous/next —
  not a modal). Built on `library/sources.css`, `library/sources.js`, the
  preview-harness `library/library.css`, the shared `library/library.js` helper
  and the generated `library/data/patterns.js` + `library/data/catalog.js`.
- **extracted source** under `library/sources/` — every collected third-party
  component extracted file-for-file (1,193 entries, 5,361 files, 15
  collections, ~50.8 MB): 540 entries compile and preview live in the browser
  (592 live previews with the 52 in-house specimens), 201 Shaders show cover
  images, 452 are source-only with a stated reason. Each entry's detail view
  shows the real upstream files, highlighted code, dependencies, provenance and
  license; `library/sources/README.md` records licenses and exclusions.

## Current stage

| Part | Status |
| --- | --- |
| Research of all monitor-2 tabs + Refero `Styles` | Complete |
| `AGENTS.md`, six skills, twelve references | Complete |
| `design-system/` tokens, CSS, patterns, motion helpers, specimen | Complete |
| Final **landing page** | Built — `index.html`, served static from the repo root |
| Final **unified Library page** | Built — `components.html` + `library/sources.css` + `library/sources.js`: Explore, Collection (sub-tabs), Detail (Preview / Code + docs) for 52 patterns + 1,193 extracted entries |
| **Extracted source** — third-party files + live previews | Built — `library/sources/` (1,193 entries from 15 collections) rendered inside `components.html`; see `library/sources/README.md`; `sources.html` only redirects there |
| `design-system/specimen.html` | Internal visual test bench only, not a product page |

The landing page is the "Editorial field manual" direction in the approved
studio-workbench palette (warm paper, ink type, cobalt for actions, acid lime
for evidence marks, specimen colours only on swatches and previews). It is
built as one argument in seven numbered folios: a top bar, a hero whose copy
promises *Taste, written down.* beside a live proof sheet (four real pattern
markup specimens in a specimen frame with an audit stamp), the evidence ledger
with a 17/17 audit panel and copyable command, the 44-recipe style atlas as a
keyboard-driven index + detail sheet, a 52-pattern specimen shelf with family
filter chips (eight highlights first, all 52 on demand), a CSS replica of the
Library page framed as `components.html#explore`, the four-step method with a
copyable kick-off brief, a closing call to action and footer. A right-hand
drawer carries the same navigation below 1060px. Every number links to its
data file, all content is in the HTML (no JS required), and every CTA points
at `components.html#explore`.

The surface is print-studio: a subtle paper tooth (SVG grain tuned per theme),
tighter radii on sheets and cards, ink-tinted shadows, crop marks around the
proof sheet, a typeset colophon in the footer and a thin read-progress hairline.
On every desktop visit (each page load, motion allowed, window at least
1100 x 540, no deep link) a short "raw to rendered" scene plays before the
page settles: the hero first appears as the browser's own unstyled document,
then two decorative actor cursors — an Agent and a Designer, never the real
pointer — restyle it in three beats (set the type and sweep the highlighter,
drag the proof sheet into the second column, stamp the audit and ink the
details) in about five seconds. On short laptop windows (roughly 600 CSS px
of viewport height, e.g. 1366 x 768 with browser chrome) the scene scales the
hero to fit so the whole sheet stays in view, then eases back to full size as
it ends. A grey Skip intro pill sits bottom centre; Esc, a click anywhere on
the scene or a resize below 1040 x 500 finishes instantly. Reduced motion,
small screens, deep links (any hash), in-page anchor clicks and no-JS never
see it, a head failsafe removes the raw state if
`landing/landing.js` does not boot, and the hero carries a quiet "Replay the
design" control for desktop visitors. After the scene ends, the finished page
is the plain static document.

The Library is "paper docs / catalogue": quiet hairline chrome, a tree sidebar
(collections → families → items, with removable facet chips for active
filters), and a 3/2/1 preview grid in the main column. Clicking a collection
or family opens its grid; clicking a leaf or card opens the component in the
main column right of the sidebar, with Preview | Code tabs, code file chips,
copy feedback, docs and Previous/Next stepping the current filtered list.
Hash routes are plain links (`#explore`, `#collection/<site>/<family>`,
`#pattern-<id>`, `#source/<site>/<slug>`; `#how` aliases the Design
Intelligence collection), so Back/Forward and deep links work on `file://`.
It was shaped after React Bits' docs pattern of live specimens, copyable code
and category sub-tabs, without copying its brands, assets or code (research
notes: `research/react-bits.md`); `references/component-page-blueprint.md`
holds the IA and QA record.

```powershell
# Open the landing page from disk
Start-Process .\index.html

# Open the unified Library from disk (Explore, collections, detail views)
Start-Process .\components.html

# Old atlas links (sources.html#source/...) redirect to the Library with hash + query intact
Start-Process .\sources.html

# Rebuild the compact landing data from the research files
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\build-landing-index.ps1
```

## How an agent uses this repo

1. OpenCode loads `AGENTS.md` automatically at session start.
2. For any UI task, the agent loads
   `.opencode/skills/design-intelligence/SKILL.md` — the router.
3. The router points to one or more focused skills:

   | Skill | Use when |
   | --- | --- |
   | `design-intelligence` | Always first for UI work: frame, route, build, audit |
   | `design-research-styles` | Choosing a visual direction, palette, type pairing, Refero style |
   | `component-pattern-craft` | Designing or building UI components, forms, dashboards, AI/agent surfaces |
   | `motion-scroll-craft` | Adding animation, scroll storytelling, parallax, shaders, 3D backgrounds |
   | `landing-page-craft` | Planning, writing, designing or reviewing a landing/marketing page |
   | `component-page-craft` | Building a component catalogue, docs site or design-system showcase |

4. The skill routes to the exact references and research files needed. Skills
   are discovered from `.opencode/skills/<name>/SKILL.md`; no configuration is
   required.

## Quick start

```html
<link rel="stylesheet" href="design-system/tokens.css">
<link rel="stylesheet" href="design-system/base.css">
<link rel="stylesheet" href="design-system/components.css">
<link rel="stylesheet" href="design-system/patterns.css">

<script src="design-system/motion.js" defer></script>
<script>
  document.addEventListener("DOMContentLoaded", function () {
    if (window.DesignMotion) window.DesignMotion.init();
  });
</script>
```

```html
<button class="btn btn--primary">Start building</button>
<span class="badge badge--highlight"><i class="status-dot"></i>Live</span>
<article class="card card--interactive">
  <p class="card__eyebrow">Agent primitives</p>
  <h3 class="card__title">Every state designed</h3>
  <p class="card__text">Idle, loading, streaming, error and done are all first-class.</p>
</article>
```

Dark theme: set `data-theme="dark"` on `<html>` or any section. Everything
below it re-maps semantic roles. Full details, tokens and component list:
`design-system/README.md`.

## Repository map

```text
AGENTS.md                      persistent operating instructions (auto-loaded)
README.md                      this file
index.html                     landing page — public face + repo front door
components.html                unified Library — Explore | Collection (sub-tabs) | Detail for 52 patterns + 1,193 extracted entries
sources.html                   redirect to components.html (preserves hash + query)
library/
  library.css                  preview-harness-only .lib-* styles (cards, stages, specimen previews)
  library.js                   shared DesignLib helper (DOM, copy, theme toggle, focus trap, onReady)
  sources.css                  Library layout: tree sidebar, page heads, family tabs, cards, detail view, code, docs
  sources.js                   unified engine: hash router, tree/filters, lazy previews, detail, copy, drawer
  sources/                     extracted third-party files per collection, _licenses/, _registry/, index.json, README.md
  data/                        generated patterns.js (52 local) + catalog.js + 160 files-*.js shards (do not hand-edit)
  preview/                     preview.html + preview.js (iframe runtime), compiler.js (Babel/VFS), stage.js (controller)
  vendor/                      pinned React 18 UMD, Babel, Tailwind Play CDN, Motion, Lucide, D3, GSAP, utils, Sonner + licenses
landing/
  landing.css                  landing layout: top bar, hero + proof sheet, ledger + audit, atlas, pattern shelf, frame replica, method, CTA, footer, drawer
  landing.js                   theme, header/scroll spy, opt-in reveal + stagger, atlas tablist, pattern filter + zoom-fit, copy feedback, mobile drawer, read-progress hairline, raw-to-rendered intro (actors, skip, replay, failsafes)
  catalog-index.js             generated 1,201-row catalogue index (127 KB, not the 3.9 MB original)
  atlas-recipes.js             generated 44 style directions for the recipe exhibit
.opencode/skills/              six auto-discovered skills
design-system/
  tokens.css / tokens.json     semantic tokens + primitive ramps (light + dark)
  base.css                     reset, typography, layout and utility classes
  components.css               buttons, cards, forms, chrome, pricing/FAQ, agent UI
  patterns.css                 research-derived patterns: glow card, stat row, marquee, rotator, field plate, skeleton, cta-panel, tab-panel…
  motion.js                    dependency-free motion helpers (reveal, count-up, progress…)
  specimen.html                internal visual test bench
  README.md                    how to use each file
references/
  visual-foundations.md        hierarchy, type, color, space, shape, imagery, motion
  anti-patterns.md             AI-slop tells and what to do instead
  accessibility-performance.md WCAG 2.2 AA + performance budgets checklist
  install-recipes.md           when to use which library/registry; exact install setup
  component-taxonomy.md        what components exist, roles, states, keyboard/ARIA
  agent-ai-ui-patterns.md      streaming, reasoning, tool calls, approvals, sources, runs
  motion-cookbook.md           timing tokens, CSS motion, Motion/GSAP/Anime.js/Lenis recipes
  scroll-patterns.md           reveals, sticky storytelling, ScrollTrigger, Lenis, parallax
  shader-backgrounds.md        Shaders, R3F, Vanta, React Bits/Aceternity/Cult UI; budgets
  landing-page-blueprint.md    narrative spines, section specs, motion plan, QA scoring
  conversion-and-copy.md       message hierarchy, headlines, CTAs, proof, microcopy, bans
  component-page-blueprint.md  catalogue/detail/foundations IA, preview UX, code UX, QA
research/
  README.md                    how the evidence is organized
  site-matrix.md               all 21 sources side by side: what to borrow from each
  refero.md                    Refero product, taxonomies, API, catalog data
  refero/style-atlas.md        44 style directions → concrete recipes
  refero/refero-styles-catalog.json   1,201 records: palette, type, surfaces, URL
  refero/refero-stats.json     aggregate colors, fonts, sizes, mode estimates
  showcase/lenis-showcase.md   276 sites built with Lenis (directory)
  showcase/lenis-showcase.json same, machine-readable
  shaders.md · kokonut-ui-pro.md · bklit-ui.md · heroui.md · cult-ui.md
  motion.md · react-bits.md · fragments-ui.md · aceternity-ui.md
  claudedesignskills.md · animejs.md · gsap-scrolltrigger.md
  react-three-fiber.md · vanta.md · auto-animate.md · lenis.md
scripts/
  audit.ps1                    repo integrity + link + syntax audit (run this)
  import-refero.ps1            re-fetch all Refero style pages from the public API
  compact-refero.ps1           reduce raw Refero JSON to the compact catalog + stats
  extract-lenis-showcase.ps1   re-extract the Lenis showcase directory from JSON-LD
  build-landing-index.ps1      rebuild landing/catalog-index.js + landing/atlas-recipes.js
```

## What was researched

All 20 browser tabs on monitor 2 plus the Refero Styles page:

| Source | URL | Notes |
| --- | --- | --- |
| Refero (Styles) | `https://refero.design/styles` | `research/refero.md`, `research/refero/style-atlas.md` |
| Shaders | `https://shaders.com` | `research/shaders.md` |
| Kokonut UI Pro | `https://kokonutui.pro/docs/components` | `research/kokonut-ui-pro.md` |
| Bklit UI | `https://bklit.com/docs/components` | `research/bklit-ui.md` |
| HeroUI | `https://heroui.com/en/docs/react/components` | `research/heroui.md` |
| Cult UI | `https://cult-ui.com/docs` | `research/cult-ui.md` |
| Motion | `https://motion.dev/docs` | `research/motion.md` |
| React Bits | `https://reactbits.dev/get-started/installation` + repo | `research/react-bits.md` |
| Fragments UI | `https://usefragments.com/components` | `research/fragments-ui.md` |
| Aceternity UI | `https://ui.aceternity.com/components` | `research/aceternity-ui.md` |
| freshclaudedesignskills | `https://github.com/freshtechbro/claudedesignskills` | `research/claudedesignskills.md` |
| Anime.js | `https://animejs.com/documentation` | `research/animejs.md` |
| GSAP | `https://gsap.com/docs/v3/Installation/` | `research/gsap-scrolltrigger.md` |
| React Three Fiber | `https://r3f.docs.pmnd.rs/getting-started/introduction` | `research/react-three-fiber.md` |
| Vanta | `https://github.com/tengbao/vanta` | `research/vanta.md` |
| AutoAnimate | `https://auto-animate.formkit.com` + repo | `research/auto-animate.md` |
| Lenis | `https://github.com/darkroomengineering/lenis/tree/main` | `research/lenis.md` |
| Lenis showcase | `https://lenis.dev/showcase` | `research/showcase/lenis-showcase.md` |

Headline numbers from the study:

- **1,201** Refero style records (1 per site), **1,542** unique font families,
  **9,445** typography entries and **6,487** surface entries.
- **44** displayed Refero style directions, grouped into 5 taxonomies.
- **276** sites in the Lenis showcase directory.
- **201** Shaders effects, **253** Kokonut UI Pro components/sections,
  **71** Fragments components, **26** Bklit chart components, **220+** React
  Bits components, **14** Vanta effects, **22** skills in
  claudedesignskills.

## Verification

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\audit.ps1
```

The audit runs 17 checks: required files, skill frontmatter, JSON validity and
record counts (1,201 Refero records, 276 Lenis showcase sites, 44 style
recipes), local markdown link targets, local HTML `href`/`src` references,
backticked repo-relative paths, CSS brace balance (`tokens.css`, `base.css`,
`components.css`, `design-system/patterns.css`, `library/library.css`,
`library/sources.css`, `landing/landing.css` and the specimen's inline style
block), JS delimiter balance across `design-system/motion.js`, the landing
scripts, `library/library.js`, `library/sources.js`, the preview runtime and
every inline script block in the HTML pages, UTF-8/mojibake hygiene and the
Vanta 14-effect list. It prints PASS/FAIL per check and exits non-zero when
anything fails. Both pages were also exercised end to end in headless Chrome:
landing atlas tablist (click + Arrow/Home/End keys, wrap-around), pattern
filter chips (Highlights 8, All 52, each family) with zoom-fit checks, copy
feedback, theme toggle + persistence, mobile drawer (open, Tab trap, Escape,
link close, focus restore), reduced-motion and JavaScript-off runs, the
raw-to-rendered intro (raw and beat screenshots, Skip / Esc / scene click,
replay, reload plays the scene again, deep-link hash skip, reduced motion,
small windows, blocked-script head failsafe and mid-scene resize abort), and
360/768/1280/1440 layouts in light
and dark with zero horizontal overflow, zero console errors and
`data-landing-error` empty; Library Explore,
collection switching, family sub-tabs, card → in-main detail, live + local
previews, Code tab file switching, copy, Previous/Next, search/facet return
from detail, empty state, Load more, deep links (`#pattern-*`, `#source/...`,
`#collection/...`, `#how`), theme, drawer and 360/768/1440 layouts in light
and dark.

## Ground rules

- **Direction before pixels.** Name the visual direction, audience and one
  memorable idea before layout code.
- **Content first.** Real headings, numbers, labels, empty/error states.
- **One accent, one type voice, deliberate rhythm.**
- **Semantic tokens only** in product code (`var(--color-text)`, not hex).
- **Every interactive component covers all states**, light and dark.
- **Accessibility is design**: semantic HTML, labels, visible focus, keyboard
  operation, 4.5:1 contrast, 44px targets, reduced-motion fallback.
- **Motion must explain or orient**; never hide content waiting for JS.
- **Extract patterns, don't copy brands.** Third-party libraries keep their
  licenses (see `references/install-recipes.md` §12).

## Environment

Windows + PowerShell 5.1. The repo uses static HTML, CSS, vanilla JS and
PowerShell scripts only — no package manager, no bundler, no build step. Do not
add build tooling without being asked.

## Provenance

Research was conducted on 2026-12-25 from public pages, documentation, GitHub
repositories and the Refero public API. Per-site facts link to original URLs in
each `research/*.md`. Counts change over time: re-run
`scripts/import-refero.ps1`, `scripts/compact-refero.ps1`,
`scripts/extract-lenis-showcase.ps1` or `scripts/build-landing-index.ps1` to
refresh the data.
