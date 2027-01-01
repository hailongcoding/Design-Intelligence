# AGENTS.md — Design Intelligence

Repo-local design intelligence library with two static pages: the landing
page (`index.html`, "Editorial field manual") and the unified Library
(`components.html`, "paper docs / catalogue") where the 52 in-house patterns
and the 1,193 extracted third-party components live in one browsable
catalogue with collections, family sub-tabs, live previews, source code and a
full in-page detail view. Backing it: six on-demand skills, twelve craft
references, a token-driven CSS/JS design system, research evidence (1,201
Refero styles, 16 source dossiers, 276-site Lenis showcase) and extracted
third-party source under `library/sources/` (1,193 entries, 5,361 files, 15
collections). No framework, no package manager, no build step.

## Current stage

- Complete: research, reusable design system, landing page (`index.html` +
  `landing/`), and the unified Library page (`components.html` +
  `library/sources.css` + `library/sources.js`) with 52 in-house specimens in
  8 families plus 1,193 extracted entries from 15 collections (16 collections
  total). `design-system/patterns.css` holds the shared pattern styles.
- The pages share one palette ("studio workbench": warm paper, ink, cobalt for
  actions, lime for evidence marks, specimen colours only on swatches and
  previews) and one type pairing (Inter Tight + Instrument Serif + JetBrains
  Mono), all from `design-system/tokens.css`.
- Library views, all inside the column right of the tree sidebar:
  - **Explore** (`#explore`, also the empty hash): page head with the stats
    box, jump chips to every collection, and the full 1,245-entry grid.
  - **Collection** (`#collection/<site>[/<family-slug>]`): collection header
    (note, facts, license + links, adopt snippet for Design Intelligence) and
    React-Bits-style family sub-tabs built from upstream `category` (the DI
    collection has 8 family sub-tabs; single-category collections skip tabs).
  - **Detail** (`#pattern-<id>` or `#source/<site>/<slug>`): full in-main
    component view — breadcrumb, title, Preview | Code tablist (roving
    tabindex, Arrow/Home/End), Copy with feedback, docs (About / states /
    a11y / when / runtime / deps / provenance / license / related / adopt),
    back link and Previous/Next stepping the current `state.filtered`.
  - `#how` is an alias for `#collection/di` (rewritten with
    `history.replaceState`); `#catalogue` is an alias for `#explore`.
- The landing page `index.html` is one argument in seven numbered folios:
  top bar, hero (promise "Taste, written down." + live proof sheet), evidence
  ledger + audit panel, style atlas (44-recipe tablist + detail sheet),
  52-pattern shelf (highlight chips + family filters), Library frame replica
  with figures and four paths, method steps + copyable brief, closing CTA with
  colour-control strip, footer, and a right-hand drawer below 1060px. Keep
  counts (1,201 / 1,542 / 44 / 276 / 16 / 52 / 260 / 1,193 / 1,245 / 592 /
  5,361 / 50.8 MB) in sync with their data files and the audit.
- `design-system/specimen.html` is an internal visual test bench, not a product page.
- Generated data: `library/data/patterns.js` holds the 52 local patterns
  (preview wrapper, markup code, states, when, a11y, related, family label,
  tags, number) generated from the pattern catalogue; `library/data/catalog.js`
  plus 160 `library/data/files-*.js` shards hold the extracted catalogue;
  `library/sources/index.json` is the source atlas index. Never hand-edit these
  generated files.
- Extracted source: 1,193 entries extracted file-for-file from 15 public
  collections into `library/sources/<collection>/<entry>/` with
  `library/sources/README.md` (licenses, exclusions, provenance). 540 entries
  compile and preview live in the browser through `library/preview/` and
  `library/vendor/`; 201 Shaders show cover images; 452 are source-only with a
  reason. With the 52 in-house specimens that makes 592 live previews. Keep the
  static fallback numbers in `components.html` (1,193 / 5,361 / 540 / 15 /
  50.8 MB / 201, plus 1,245 / 592 / 16 in the Explore head) in sync with
  `library/sources/index.json` `meta.totals` and `library/data/patterns.js`.
- `sources.html` is now only a file://-safe redirect to `components.html`
  preserving `location.search` and `location.hash`, so old deep links such as
  `sources.html#source/react-bits/Animations/AnimatedContent` keep working.
- `index.html` is the public face and repo front door. Its evidence ledger and
  the inverted audit panel mirror the 17 checks in `scripts/audit.ps1`; keep
  both in sync and keep every number on the page traceable to a repo file.
- The hero proof sheet (`.proof__hit` links) and the Library frame replica
  point at `components.html#pattern-<id>` and `components.html#explore`; the
  pattern shelf cards are static markup that `landing/landing.js` replaces on
  filter changes.
- The landing surface is print-studio (paper grain, tighter radii, ink-tinted
  shadows, crop marks on the proof sheet, footer colophon, read-progress
  hairline, staggered ledger/audit rows) and opens every desktop visit (each
  page load, guard rails permitting) with a ~5 s "raw to rendered" intro
  driven by decorative actor cursors — see the Landing page gotchas for the
  exact contract.

## Commands

```powershell
# Integrity audit: 17 checks, exit 0 required (run before every hand-off)
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\audit.ps1

# Open the landing page from disk (no server; must work on file://)
Start-Process .\index.html

# Open the unified Library from disk
Start-Process .\components.html

# Old atlas links redirect to the Library (sources.html only forwards hash + query)
Start-Process .\sources.html

# Regenerate landing/catalog-index.js + landing/atlas-recipes.js
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\build-landing-index.ps1
```

Research refresh chain (needs network): `import-refero.ps1` writes the full
Refero catalog + stats, `compact-refero.ps1` compacts the catalog in place
(stats untouched), then `build-landing-index.ps1` regenerates the landing data.
`extract-lenis-showcase.ps1` refreshes the 276-site showcase independently.

## Start every UI task

1. Load `.opencode/skills/design-intelligence/SKILL.md` (router). It owns the
   full workflow: frame → 4-line thesis → foundations → build passes → verify.
2. Load only the focused skills it routes to, and only the references needed:

| Task | Skill | Go-to references |
| --- | --- | --- |
| Any UI task, start here | `design-intelligence` | `references/anti-patterns.md`, `references/accessibility-performance.md` |
| Look, palette, typography | `design-research-styles` | `research/refero/style-atlas.md`, `references/visual-foundations.md` |
| Components, dashboards, AI/chat UI | `component-pattern-craft` | `references/component-taxonomy.md`, `references/agent-ai-ui-patterns.md` |
| Motion, scroll, shaders | `motion-scroll-craft` | `references/motion-cookbook.md`, `references/scroll-patterns.md`, `references/shader-backgrounds.md` |
| Landing/marketing page | `landing-page-craft` | `references/landing-page-blueprint.md`, `references/conversion-and-copy.md` |
| Component page/docs/showcase | `component-page-craft` | `references/component-page-blueprint.md` |
| Library/registry choice | any | `research/site-matrix.md`, a dossier in `research/`, `references/install-recipes.md` |

If brand, audience, stack or page goal is ambiguous in a way that changes the
result, ask one concise question before building.

## Non-negotiables

- **Direction before pixels.** Name audience, visual direction and one memorable
  idea (the 4-line thesis) before layout code.
- **Semantic tokens only** in product code (`var(--color-text)`, not raw hex);
  add a token only for a real role; spacing from the 4px scale.
- **Every interactive component covers all states** in light + dark: default,
  hover, focus-visible, active, disabled, loading/empty/error/success.
- **Accessibility is design:** semantic HTML, labels, visible focus, keyboard
  operation, 4.5:1 text contrast, 44px targets, reduced motion, no traps; never
  signal status by color alone.
- **Content first; no JS-only content.** Real headings, numbers, labels and
  empty/error states; nothing hidden waiting for JavaScript.
- **Motion explains or orients.** Animate `transform`/`opacity`, one WebGL
  canvas max, pause offscreen.
- **Extract patterns, never copy** brands, assets or code; keep third-party
  licenses. Prefer CSS/vanilla JS; add libraries only when asked (see
  `references/install-recipes.md`).
- **Do not add build tooling unasked.** Static HTML, CSS, vanilla JS, PS 5.1.

## Quality gate (definition of done)

- [ ] Thesis exists and is visible; strong first viewport with clear promise,
      specific CTA and a real product visual or distinctive composition.
- [ ] Type, spacing, radii and color roles come from tokens; hierarchy survives
      grayscale and 200% zoom.
- [ ] 360px, 768px and 1280px+ checked; no horizontal scroll or clipped UI.
- [ ] Keyboard-only path works, focus visible, landmarks/heading order sane,
      controls have accessible names.
- [ ] WCAG AA text/UI contrast; status is never color-only.
- [ ] Async/AI surfaces show idle, loading/streaming, empty, error and success.
- [ ] Motion uses duration/easing tokens, has a reduced-motion fallback and
      causes no layout shift.
- [ ] No dead controls, placeholder links or copied brand assets.
- [ ] `scripts/audit.ps1` passes; no console errors in the browser.

## Repository map

```text
AGENTS.md                 persistent instructions (auto-loaded)
README.md                 overview, quick start, stage table
index.html                landing page (field manual - seven folios + drawer)
landing/
  landing.css             landing layout: top bar, hero + proof sheet, ledger + audit, atlas, pattern shelf, frame replica, method, CTA, footer, drawer, raw-to-rendered intro layers + HUD
  landing.js              theme, header/scrollspy, opt-in reveal + stagger, atlas tablist, pattern filter + zoom-fit, copy feedback, mobile drawer, read-progress hairline, intro timeline (actors, skip, replay, failsafes)
  catalog-index.js        GENERATED 1,201-row catalogue index
  atlas-recipes.js        GENERATED 44 style directions
components.html           unified Library page (Explore | Collection | Detail for 52 patterns + 1,193 sources)
sources.html              redirect to components.html (keeps hash + query)
library/
  library.css             preview-harness-only .lib-* styles (cards, stages, specimen previews, adopt block)
  library.js              shared DesignLib helper (DOM, copy, theme toggle, focus trap, onReady)
  sources.css             Library layout: tree sidebar, page heads, family tabs, cards, detail, code, docs
  sources.js              unified engine: router, tree builder, filters, lazy previews, detail, copy, drawer
  sources/                extracted third-party files per collection + _licenses/ + _registry/ + README.md + index.json
  data/                   GENERATED patterns.js (52 local), catalog.js + 160 files-*.js shards (never hand-edit)
  preview/                preview.html, preview.js (iframe runtime), compiler.js (Babel + VFS), stage.js (controller)
  vendor/                 pinned React 18 UMD, Babel, Tailwind Play CDN, Motion, Lucide, D3, GSAP, utils, Sonner
.opencode/skills/         six auto-discovered skills (no opencode.json needed)
design-system/
  tokens.css / tokens.json  semantic roles + raw ramps (light + dark)
  base.css                reset, type, layout utilities (bare pre = inverse surface)
  components.css          ~60 component patterns (btn, card, form, AI primitives…)
  patterns.css            research-derived patterns (glow card, stat row, marquee, rotator, field plate…)
  motion.js               window.DesignMotion helpers (reveal, count-up, Lenis)
  specimen.html           internal visual smoke test
references/               12 distilled craft guides
research/                 16 source dossiers + Refero study + Lenis showcase
scripts/                  audit + data import/build scripts
```

## Repo-specific gotchas

### Landing page
- Load order in `index.html` matters: design-system CSS (`tokens.css`,
  `base.css`, `components.css`, `patterns.css`) → `library/library.css` →
  `landing/landing.css`; deferred `design-system/motion.js` →
  `library/library.js` → `library/data/patterns.js` → `landing/catalog-index.js`
  → `landing/atlas-recipes.js` → `landing/landing.js`. `landing.js` reads
  `window.DesignLib`, `window.DESIGN_LOCAL_PATTERNS`,
  `window.DESIGN_ATLAS_RECIPES` and `DesignMotion`; keep the order if you
  touch the script tags.
- `landing/landing.js` feature units: `initHeader` (sticky `.is-stuck` +
  scrollspy `.is-current`/`aria-current="location"`), `initReveal` (opt-in
  `.reveal` → `.is-in` via IntersectionObserver, adds `html.reveal-ready`;
  skipped for reduced motion or missing IO, with a safety net), `initAtlas`
  (44 `.atlas__tab` buttons in `#atlas-names[role=tablist]`, roving tabindex,
  click/focus selection, Arrow/Home/End with wrap, renders `.recipe` HTML into
  `#atlas-detail` from `window.DESIGN_ATLAS_RECIPES`), `initPatterns` (chips
  in `#pat-filter`: `All patterns`, `Highlights` (default, one per family),
  then family chips; re-renders `#pat-grid` cards, updates `#pat-status`,
  runs `fitAll`), `attachCopy`/`initCopy` (`[data-copy]` with label →
  "Copied", `.is-copied`, `[data-copy-status]` message, legacy fallback),
  `initDrawer` (`#menu-toggle` → `#drawer`/`#drawer-panel`, `hidden`,
  `is-open`, `aria-expanded`, `no-scroll`, `inert` on outside content, focus
  trap, Escape, scrim, restore focus, auto-close ≥1061px), `initIntro` (see
  below), `initProgress` (creates `.readbar`, sets `--read` 0–1 on scroll,
  skipped for reduced motion). `initReveal` also sets `--row` on every
  `.ledger__row` and `.audit .checks li` so they tick in one by one.
- Raw → rendered intro (landing.css section 15, landing.js section 9):
  - Gate: the inline `<head>` script in `index.html` adds `html.intro-on`
    before paint on **every page load** where motion is allowed,
    `innerWidth >= 1100`, `innerHeight >= 540` and there is no hash (deep
    links skip it; in-page anchor clicks never reload). The low height bound
    keeps ordinary laptops in play: a 1366 x 768 screen with browser chrome
    leaves roughly 1366 x 600 CSS px of viewport. There is no
    sessionStorage flag — each visit (each load) gets the scene. It arms a
    1600 ms failsafe that strips the class if `landing.js` never boots
    (`window.__diIntroBooted`); `landing.js` clears that timer in `initIntro`
    and owns a 9 s master failsafe. For final-state QA use a `#top` URL or
    wait out the scene.
  - Raw layers are `all: revert` rules that stop matching as
    `html.intro-type` (typography), `.intro-layout` (two-column hero, bar,
    sheet, proof stages) and `.intro-detail` (buttons, strip, crop marks,
    stamp, palette, theme toggle, paper colour) are added. `#main > :not(.hero)`
    and `.foot` are `display: none` while `intro-on`; the HUD is appended to
    `<body>`, `inert` is set on `#site-top`, `#main`, `.foot`, `.skip-link`.
  - `runIntro` timeline (ms): actors enter 70/150, agent selects the headline
    1310, `.intro-type` 1560, `.intro-layout` + WAAPI FLIP on `.sheet` and
    `.hero__copy` + designer drag 2900, `.intro-detail` 4180, wrap-up 4600,
    finish 4980. Positions are always read live from `getBoundingClientRect`.
  - Short-window fit: `fitIntroStage()` (called at the start of `runIntro`)
    measures the hero with the final layout at `--intro-z: 1` inside a hidden
    `intro-measuring` pass (transitions/animations off), and when the grid
    would not fit above a 66px bottom reserve for the Skip pill, sets
    `html.intro-fit` + `--intro-z` (clamped at 0.5) on `<html>`. CSS then
    top-aligns the hero and scales `.hero__grid` from its top centre, so a
    ~600px-tall laptop viewport shows the whole sheet, stamp and palette. Tall
    windows (1440 x 900 and up) never get `intro-fit`. Layout-beat FLIP
    translations divide by `--intro-z` because the scaled ancestor would
    otherwise multiply them. `stripIntro()` removes `intro-fit`/`--intro-z`.
    On finish (when `fade` is true) `finishIntro` FLIPs `.hero__grid` from the
    fitted rect back to the real one (520ms ease) instead of snapping.
  - HUD: `.intro-hud` (fixed, click anywhere = finish), `.intro-select`
    (box + size label, `.is-left` puts the label bottom-left, `.is-above`
    flips it above when the selection is within 88px of the bottom edge so it
    clears the Skip pill), `.intro-bubble`
    (types via string slicing), `.intro-chip` (status bottom-left),
    `.intro-cursor--designer/--agent` (decorative pointers that never replace
    the real cursor, CSS transform transitions). Skip is the only control:
    grey `.intro-skip` pill bottom centre; Tab is trapped on it, Esc finishes.
  - `finishIntro` clears timers, removes `inert`, strips all `intro-*`
    classes (and `intro-fit`), runs the zoom-up FLIP if the hero was fitted,
    fades/removes the HUD, dispatches `scroll` so the scroll spy and
    readbar recompute, and re-syncs the replay button.
  - Replay: `[data-intro-replay]` in `.hero__risk` (hidden attribute, unhidden
    by `initIntro` only when roomy, motion allowed and not playing; CSS hides
    it again under `html.intro-on`). It calls `runIntro` again.
  - The intro never runs for reduced motion, windows under 1100 x 540, deep
    links (any hash) or no-JS; resizing below 1040 x 500 mid-scene aborts
    instantly. Verify with the temp intro QA harness at 1440 x 900 and a short
    laptop viewport such as 1366 x 602 (load, beats, Skip / Esc / scene click,
    replay, reload plays again, hash skips, reduced motion, blocked
    `landing.js`, resize).
- Print surface tokens live on `.land` in `landing/landing.css`
  (`--land-grain` per theme, `--land-r-ctl/card/panel`, `--land-shadow-*`);
  the grain is a small SVG data URI whose quotes are single quotes inside a
  double-quoted `url("...")` — keep it that way for audit check 11. Crop marks
  use `.sheet::after` (`.sheet::before` stays the colour strip) and are hidden
  below 1064px.
- `fitStage(stage, fitSelector, minZoom)` iteratively computes a CSS `zoom`
  (and freezes width when the natural width exceeds the stage) so pattern
  cards and the Library frame previews never clip at any breakpoint; it is
  re-run on load, resize and `fonts.ready`.
- Never hand-edit `landing/catalog-index.js` or `landing/atlas-recipes.js`.
  Edit `research/refero/refero-styles-catalog.json` or
  `research/refero/style-atlas.md`, then run `scripts/build-landing-index.ps1`.
  The recipe generator expects `### NN Name` headings with
  `- **Thesis:** …` style fields and strips markdown ticks/bold.
- Landing chrome uses semantic tokens. Raw hex is allowed only in specimen
  preview markup / swatches (`.proof` demo states, recipe swatches, the
  colour-control strip) and CSS alpha-mask gradients (`#000`). Inverse
  surfaces are only the audit panel (`.audit`) and the kick-off brief
  (`.brief`); `.cta` stays on the subtle theme bg.
- The head inline script adds `.js` to `<html>`, applies
  `localStorage["di-theme"]` and arms the intro gate before paint to avoid
  theme/reveal flash; the landing toggle, Library toggle and
  `design-system/specimen.html` share the theme key. Keep it and keep the gate
  inside the same inline `<script>` (audit check 13). With JS disabled,
  `.reveal` content stays visible (`.reveal`
  is only hidden under `html.js` + `reveal-ready`), the static Highlights grid
  renders and the drawer stays `hidden`; the atlas index is built by JS, so
  without JS only the default recipe in `#atlas-detail` shows.
- `.audit` is `position: sticky` with `overflow: hidden; contain: paint;` —
  the paint containment is required: the allowed `.audit::before` gradient
  bleeds past the viewport otherwise and produces +80 px horizontal overflow
  at ≤960px (only visible after scrolling).
- `design-system/base.css` gives bare `<pre>` an inverse surface (dark in light
  theme, light in dark theme); landing `<pre>` panels override it explicitly
  (`.audit__cmd`, `.brief__text`). Check new `<pre>` in both themes.
- Headings: `.sec-head h2 .serif-accent` is `display: block` so the serif
  phrase always starts its own line; keep that in new section heads.
- `landing/landing.js` wraps each unit in `safe(name, fn)`: a failure is
  recorded space-separated in `<html data-landing-error="…">` instead of
  throwing; `window.__diLandingReady === true` means init finished. Check both
  when debugging.
- `landing/landing.js` is covered by audit check 13, whose lexer does not
  understand regex literals — it avoids them (string-based checks instead).

### Library page (unified catalogue)
- `components.html` loads, in order: `design-system/tokens.css`, `base.css`,
  `components.css`, `patterns.css`, `library/library.css`, `library/sources.css`,
  then deferred `library/data/patterns.js` → `library/data/catalog.js` →
  `library/vendor/babel.min.js` → `library/preview/compiler.js` →
  `library/preview/stage.js` → `library/sources.js`. Do not change the load
  order. `patterns.js` and `catalog.js` are classic scripts (no `fetch()` on
  `file://`); `compiler.js` exposes `LibCompiler` (loads shards relative to
  `../data/`, transforms TSX with Babel, resolves imports through a virtual file
  system, returns modules/CSS); `stage.js` exposes `LibStage.create` (one
  preview iframe).
- One engine, `library/sources.js`, owns all three views. It builds one `items`
  array (52 local `pattern:<id>` items from `window.DESIGN_LOCAL_PATTERNS` plus
  1,193 `source:<id>` items from `window.DESIGN_SOURCE_CATALOG`), derives
  `familiesBySite` from `originalCategory` (`familyLabel` for DI) in
  first-appearance order, and routes on plain hashes: `#explore` (empty hash
  and `#catalogue` too), `#collection/<site>[/<family-slug>]`, `#how` (alias
  for `#collection/di`), `#pattern-<id>`, `#source/<site>/<slug>`. Unknown
  hashes after load are ignored; forward navigation uses `location.hash`
  (`pushState` may throw on `file://`).
- State: `{ view, site, subtab, category, kind, live, sort, shown, q, filtered,
  currentUid }`. `computeFiltered()` is the single filter pipeline; `state.filtered`
  is the context for Previous/Next even in Detail. Entering a collection clears
  the search only when coming from outside or from another collection and keeps
  category/kind/live/sort. Typing in the sidebar search from a collection or
  detail returns to `#explore` with the full facet set preserved. Opening a
  deep-linked detail item that is not in `state.filtered` clears facets and
  derives its collection + family context first.
- Sidebar (`.lib-side`, `#lib-side`) is a true docs tree plus facets:
  `#lib-search` (with `/` shortcut, `#lib-search-clear`), `#lib-live` checkbox
  ("Live previews only", count `#side-live-count`), `#lib-kind` select,
  `#lib-sort` select (Curated / A–Z / Live first), `#lib-reset`, then
  `#tree-explore` ("Explore all", count `#side-explore-count`) and `#lib-tree`
  built by `buildTree()`: for each collection a `.tree__site[data-site]`
  holding a `.tree__toggle` button (`aria-expanded`, `aria-controls`) and a
  `.tree__link--site` (`href="#collection/<id>/all"`), plus a hidden
  `.tree__children--families` list of `.tree__family[data-site][data-family]`
  rows (family toggle button + `.tree__link--family` →
  `#collection/<id>/<slug>` or `/all` when the collection has no sub-tabs) and
  a lazily filled `.tree__children--items` list of leaf `.tree__link--item`
  links to `#pattern-<id>` / `#source/<site>/<slug>`. Expand/collapse state
  lives in `expandedSites` / `expandedFamilies`, restored per route by
  `sync()`/`syncTree()`; active links get `aria-current="page"`.
- Mobile (≤1000px, `MOBILE_QUERY`): the sidebar becomes a drawer driven by
  `initDrawer()` — `#lib-menu` opens (`html.lib-drawer-open`,
  `aria-expanded`), `#lib-side-close` / `#lib-backdrop` / Escape close,
  `#lib-backdrop` is shown, `#lib-main` gets `inert` while open, focus returns
  to the trigger, and the breakpoint change handler resets state.
- Filters/chips: `#sa-chips` renders the active facet chips (one removable chip
  each) next to `#sa-count[role=status]`; `#sa-grid` holds the cards (PAGE_SIZE
  per page, `#sa-more` / `#sa-more-wrap` load more), `#sa-empty` is the empty
  state with `#sa-empty-reset`. Facets live in the sidebar, not in a top bar;
  typing in `#lib-search` from a collection or detail returns to `#explore`
  with the facet set preserved.
- Cards are whole-card anchors: `<article class="sa-card">` holds
  `.sa-stage` (sibling) and `<a class="sa-card__hit" href="<item hash>">` whose
  stretched `::after` covers the card and carries the `:focus-visible` ring.
  Keep the retry button (`.sa-stage__btn`) above the overlay
  (`pointer-events: auto`); badges and status overlays stay
  `pointer-events: none`. Local previews sit in `.sa-local-preview` with
  `inert` + `aria-hidden` and `tabindex="-1"` on inner controls inside cards;
  in Detail the preview is mounted into `#detail-mount` with `inert` /
  `aria-hidden` removed so it is genuinely interactive.
- Lazy previews: `MAX_ACTIVE = 2` iframes via IntersectionObserver
  (`rootMargin: 360px`), queued/loading/ready/failed overlays, a Try again
  button, and `window.__LIB_FAILED_PREVIEWS__[uid]` for diagnostics. Detail
  previews are created by `setupDetailPreview` and destroyed by
  `destroyDetailPreview` on every route change; they use `interactive: true`.
- Detail view: Preview | Code tablist (`#detail-tab-preview`,
  `#detail-tab-code`, roving tabindex, Arrow/Home/End) toggles
  `#detail-pane-preview` / `#detail-pane-code`. The Code pane shows file chips
  (`#detail-files .detail-file` with full paths and `preview` / `entry` /
  `demo` / `usage` roles) for extracted entries and `pattern.html` for local
  ones; the first file is `entry.pf || entry.entry` else the first non-binary
  file. Shards are loaded through `LibCompiler.ensureShard`. Binary files show
  `#detail-binary`. Local entries never expose file chips.
- Detail docs: `#doc-usage` (when / a11y / states, local only), `#doc-details`
  (`#doc-kv` always), `#doc-runtime` and `#doc-deps` (extracted only),
  `#doc-related` (local only, `.sa-related` links), `#doc-adopt` (local only).
  The adopt snippet (`#col-adopt`, `#doc-adopt`) copies the four design-system
  stylesheet links via delegated `[data-copy-adopt]` clicks.
- `design-system/base.css` gives bare `<pre>` an inverse surface; the code pane
  overrides `.sa-code` / `.sa-code-gutter` backgrounds and colours explicitly.
  Check new `<pre>` in both themes.
- The page uses `[hidden] { display: none !important; }` so `hidden` wins over
  class display rules for `#view-listing`, `#view-detail`, `#explore-head`,
  `#col-head`, `#col-tabs`, `#detail-pane-*`, `#detail-status`, `#doc-*`.
- Live previews: `LibStage` sends the compiled bundle to
  `library/preview/preview.html`, verifies `event.source`, and maps externals
  in `preview.js` through `getExternal(spec)` to `library/vendor/` bundles.
  External packages without a bundle (three.js, ogl, base-ui, HeroUI styles)
  keep their entries source-only — never fake them. Candidates that failed the
  headless-Chrome probe are demoted in the catalog (`pm: "none"`, `pr:
  "runtime: …"`); `sources.js` shows that reason on the plate.
- The Library is a catalogue, not a build step: compiled previews run only in
  the browser. Never copy extracted third-party code into `design-system/` or
  present it as the repo's own. React Bits is MIT + Commons Clause v1.0 (no
  resale/redistribution), Aceternity ships no license file, Kokonut UI Pro is
  paid and excluded, Aceternity's 183 HTTP 401 items are excluded, GSAP is
  under its standard "no charge" license; see `library/sources/README.md`.
- `library/data/patterns.js`, `library/data/catalog.js`, the 160
  `library/data/files-*.js` shards and `library/sources/index.json` are
  generated as a set; edit the extraction manifests and regenerate, never by
  hand. Shards are classic scripts (`window.__LIB_FILES__`) because `fetch()`
  of local files fails on `file://`.
- Entries that import shared local modules their registry item does not ship
  carry verbatim copies from the same collection's public repo under
  `shared/<upstream path>` (role `dependency`, listed in `index.json` as `o`);
  do not strip them or the entry stops compiling. Preview-only sample props
  live in `library/preview/stage.js` `PROP_OVERRIDES`; `preview.js` resolves
  `__icon` prop descriptors through the icon proxy and builds
  `__previewChildren` descriptors into elements (functions cannot cross
  `postMessage`). Both files are covered by audit check 13, so avoid regex
  literals there and in `library/sources.js` (its `HL_RE` is built from
  escaped strings for that reason).

### Tokens and theming
- Light roles live in `:root`, dark overrides in `[data-theme="dark"]` (works
  on any section, not just `<html>`), plus `@media (prefers-contrast: more)`
  overrides for border/text roles. Change a role in all relevant blocks of
  `design-system/tokens.css` and mirror it in `design-system/tokens.json`;
  components never get theme-specific rules.
- Verify small text: `--color-text-tertiary` is used for 9–10px mono labels and
  must clear 4.5:1 on `bg`, `bg-subtle`, `bg-muted`, `surface`, `surface-2` and
  `surface-3` in both themes.

### Audit rules that bite (`scripts/audit.ps1`, 17 checks)
- Required files, skill folders, reference files, research dossiers, CSS files
  and landing JS files are hard-coded in `scripts/audit.ps1` (`$required`,
  `$skillDirs`, `$referenceFiles`, `$dossiers` and the check bodies). Adding,
  moving or renaming them usually means editing the audit; keep the total at 17
  checks and update the evidence list in `index.html` when checks change.
- Check 16 requires `research/README.md` to mention every dossier. Checks 3–7
  and 17 assert exact counts/shape (1,201 Refero records, 1,542 unique font
  families, 276 showcase sites, sequential ranks, 44 style recipes, tokens.json
  keys/roles) — do not "clean up" data files without updating the audit and docs.
- Check 10: every backticked token in Markdown outside code fences that looks
  like a repo path (`AGENTS.md`, `README.md`, `index.html`, `components.html`,
  `sources.html`, `design-system/`, `library/`, `landing/`, `references/`, `research/`,
  `scripts/`, `.opencode/`) or a loose name (`specimen.html`, `tokens.css`,
  `tokens.json`, `base.css`, `components.css`, `patterns.css`,
  `library.css`, `library.js`, `sources.css`, `sources.js`, `motion.js`) must resolve to a real file/folder.
  Never write placeholder example paths in prose; docs here use backticked
  paths rather than inline Markdown links.
- Check 13 balances delimiters across `landing/landing.js`,
  `landing/catalog-index.js`, `landing/atlas-recipes.js`, `library/library.js`,
  `library/sources.js`, `library/preview/compiler.js`, `library/preview/stage.js`
  and `library/preview/preview.js` plus every inline `<script>` in the HTML
  files. Its lexer does not know regex literals, so a regex containing an odd
  quote or comment-like `//` can fail it — avoid regex literals there or verify.
- Check 14: all `.md`, `.html`, `.css`, `.js`, `.json`, `.ps1` files must be
  strict UTF-8 with no U+FFFD or mojibake. Write UTF-8 without BOM. The audit's
  own output is ASCII-only for PS 5.1 consoles.
- Check 11 covers `tokens.css`, `base.css`, `components.css`,
  `design-system/patterns.css`, `library/library.css`, `library/sources.css`,
  `landing/landing.css` and specimen's inline `<style>` — a new CSS file is not
  checked unless added.
- Skill frontmatter: `.opencode/skills/<folder>/SKILL.md` needs YAML frontmatter
  with `name` equal to the folder and a `description` of at least 40 characters
  saying when to use it.

### Environment
- Windows PowerShell 5.1; `git` is not on PATH and Python is only a non-working
  Microsoft Store alias. Node/npm exist on this machine, but the repo
  intentionally has no `package.json` or build step — do not introduce tooling
  or dependencies unasked. Use PowerShell and `curl.exe`.
- PowerShell 5.1 mangles non-ASCII console output; redirect command output to a
  temp file and read it with `-Encoding UTF8` when checking Unicode text.
- Browser verification has no server: the page must work from `file://`.
  Headless Chrome (`C:\Program Files\Google\Chrome\Application\chrome.exe`,
  `--headless=new --disable-gpu --allow-file-access-from-files`, CDP via
  `--remote-debugging-port`) is the known-working automated route; check
  360/768/1280px+ in light and dark.
- After editing `index.html`, `landing/landing.css` or `landing/landing.js`:
  rerun the audit and browser-check. After editing research data: rerun
  `scripts/build-landing-index.ps1`. After adding/moving files: update
  `README.md` and the audit. Keep this file concise — push detail into skills
  and references; cite local file + original URL and mark inferences as such.
