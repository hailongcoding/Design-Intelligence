# Component Page Blueprint

For component showcase, documentation and design-system pages. Read
`component-page-craft` first; pair this with `component-pattern-craft`
(behaviour/states), `component-taxonomy.md` (what exists) and
`agent-ai-ui-patterns.md` (AI surfaces). Source patterns: `research/heroui.md`,
`research/kokonut-ui-pro.md`, `research/fragments-ui.md` (incl. the shadcn
registry model), `research/react-bits.md`, `research/bklit-ui.md`,
`research/cult-ui.md`, `research/shaders.md`, `research/refero.md`.

A component page is **a tool for builders**: find → see it work → understand
its states/contract → take the code. It must feel designed, but browsing speed
and preview quality beat poster layout.

---

## 1. Decide the surfaces first

| Surface | Route (example) | Job | Must have |
| --- | --- | --- | --- |
| **Catalogue** | `/components` | Browse/search all components by category | compact lede, search + filters, preview cards with real previews, counts, empty state |
| **Detail** | `/components/<name>` | Inspect one component and adopt it | live preview + controls, variants/states, code, install, API/props, accessibility, usage, related |
| **Foundations** | `/foundations/*` | Teach tokens, color, type, spacing, motion, icons | live specimens, copyable values, light/dark, reduced-motion demo |
| **Guide/docs** | `/docs/*` | Teach workflows, setup, theming, contribution | nav tree, prose at readable measure, runnable examples, on-page outline |
| **Sections/templates** (optional) | `/sections` | Full marketing/app blocks | preview at desktop/mobile widths, tags, install/code |

Do not build a mega docs site if only a catalogue + details are asked for.
Decide the page count before designing navigation. In this repo one catalogue
page is built: `components.html` (the unified Library: 52 in-house patterns
plus 1,193 extracted components, 16 collections), with a tree sidebar
(Explore all → collections → families → items), Explore, Collection (family
sub-tabs) views and a full in-main Detail view instead of modal dialogs.
`design-system/specimen.html` remains the internal test bench only, and
`index.html` is the landing page (a "studio field manual" in seven numbered
folios) from which the Library's "paper docs / catalogue" direction extends.

### Reference benchmark patterns

- **Refero** — left category rail, big search, dense visual cards with type
  specimen (`Aa`), palette dots, mini screenshot, name + description. Copy the
  *specimen card* idea: every catalogue card should show the thing itself.
- **HeroUI** — two-column docs shell: role-grouped left nav (Buttons, Forms,
  Overlays, Collections, Controls, Feedback, Layout, Media, Pickers,
  Typography, AI, Voice…), live examples, code, props tables, usage notes.
- **Kokonut UI Pro** — separate Components (137) and Sections (116) groups;
  AI/agent components get first-class categories; "illuminated" framed
  previews; agent-readable docs at `/docs/agents`.
- **Fragments UI** — grid + category filter; detail pages start with live
  interactive example → usage → variants → accessibility; explicit type and
  row tokens; components grouped by role (Actions, Inputs, Display, Feedback,
  Overlays, Navigation, Layout, AI, Utilities).
- **React Bits** — per-component demo with a controls panel, flavor tabs
  (JS/TS × CSS/TW), code tab, install command; registry install
  (`npx shadcn@latest add @react-bits/...`).
- **Bklit UI** — chart preview first, controls for data/theme, then code/props.
- **Cult UI / Aceternity UI** — shadcn registry model: `npx shadcn@latest add
  @cult-ui/<name>`; live demos, copy-owned source, install as primary CTA.
- **Shaders** — 201-component filterable catalogue with category counts; docs
  for composing layers and performance; agent skill/MCP hooks.

---

## 2. Page shells

### Catalogue shell (desktop)
```
┌──────────────────────────────────────────────────────────────────┐
│ Header: brand · Components · Sections · Docs · Changelog   ⌘K  ☾ [Install] │
├───────────────┬──────────────────────────────────────────────────┤
│ Sidebar (240) │  Compact lede: "112 components. Copy-owned."      │
│ Search input  │  [New] [Stable] chips · 112 results  Clear        │
│ ───────────── │  ┌────────┐ ┌────────┐ ┌────────┐                 │
│ AI        12  │  │ preview│ │ preview│ │ preview│                 │
│ Actions   14  │  │ name   │ │ name   │ │ name   │                 │
│ Forms     18  │  │ one-liner     │ │ one-liner     │               │
│ ...           │  └────────┘ └────────┘ └────────┘                 │
│               │  ... more sections/cards ...                      │
│ Footer links  │  Footer (sparse)                                  │
└───────────────┴──────────────────────────────────────────────────┘
```
- **Compact lede is not a marketing hero:** one honest sentence + count +
  install command or "How to install" link. The grid starts within the first
  viewport (search/filters + first row visible at 900px height).
- **Sidebar:** categories with counts (`AI Chat 12`), sticky, own scroll if
  long. On < 1024px it collapses into a horizontally scrollable chip rail at
  top or a filter drawer; always show the active category and count.
- **Card = preview + name + one-liner** (+ optional badge: New, Pro, Beta,
  v2). Card itself is one link; inner interactive previews must not nest
  interactive elements inside the link — use a wrapper with a stretched-link
  on the title, or make preview non-interactive in catalogue.
- **Grid:** 3 columns desktop (≥ 1024px), 2 columns tablet (640–1023px), 1–2
  on mobile. Consistent preview frame: same padding/radius/aspect ratio
  family (e.g., 16/10 preview + text block). Vary *what is inside* the frame,
  not its shape.
- **Grouping:** when "All" is active, group by category with section headings
  and jump links; when filtered/searched, show a flat results grid with the
  count announced.
- **Empty state:** echo the query, suggest a shorter term/popular category,
  clear-filters button.
- **Footer:** docs, GitHub/license, changelog, community — sparse.

### Detail shell (desktop)
```
┌ Header ──────────────────────────────────────────────────────────┐
│ ← Components / AI Chat Composer            v1.2 · Stable · Copy   │
│ [Breadcrumbs]  Prompt Composer                                    │
│ One-line description: chat input with attachments, model picker,  │
│ send→stop states, and keyboard shortcuts.                         │
│ ┌ Preview tabs: Preview · Code · Props · Accessibility ────────┐  │
│ │ [Device: Desktop|Mobile] [Theme: Light|Dark] [Reset] [Copy]  │  │
│ │                                                              │  │
│ │                  LIVE PREVIEW (framed canvas)               │  │
│ │                                                              │  │
│ └──────────────────────────────────────────────────────────────┘  │
│ Install   npx shadcn@latest add @acme/prompt-composer   [Copy]    │
│ Usage / Anatomy / Variants / Props / Accessibility / Do & Don't   │
│ Related: Message Thread · Model Picker · Attachment Chip          │
└──────────────────────────────────────────────────────────────────┘
```
- **Detail top block order:** breadcrumbs → title + badges → one-line
  description → preview (the preview should be visible near the top, ideally
  within the first viewport) → install/usage.
- **Sticky subnav** (Preview / Code / Props / Accessibility) appears after
  the header block scrolls away; highlights the active section; anchors have
  `scroll-margin-top` ≥ header height.
- **Code and props belong to the same page** for a component detail — don't
  force an extra click to a separate "API" page unless the library is huge.
- **Related:** previous/next component + 2–4 related links.

### Foundations shell
Left nav (Color, Typography, Spacing, Radius/Shadows, Motion, Iconography,
Accessibility) + specimen sections: swatch groups with copyable token names
and hex values, type scale specimens, spacing rulers, motion demos with
replay and a reduced-motion preview, contrast examples (pass/fail). Every
value should be live from the same tokens the components use.

---

## 3. Catalogue page spec

### Header
Brand, 3–5 links (Components, Sections/Templates, Foundations/Docs,
Changelog, GitHub), search trigger (`⌘K` on Mac / `Ctrl+K` elsewhere, plus `/`
when no input is focused), theme toggle, one primary action (Install / Get
started). On mobile: menu button → sheet with links + search; primary action
stays visible.

### Lede
- Title: real H1 ("Components" or "The copy-owned component library").
- 1–2 sentences: what it is, who it's for, delivery model ("Copy the source
  into your project. No runtime package.").
- Inline count: `112 components · 24 sections · MIT` (derive from data so it
  stays accurate; if the count is wrong the page loses trust).
- One install command with copy button, or a link to Installation.
- No 100vh hero, no feature grid above the catalogue.

### Search & filters
- **Search:** matches name, description, keywords/aliases; case-insensitive;
  trims punctuation; results update as you type (debounce 100–150ms); show
  count; highlight matched text; keyboard: type to search, ArrowUp/Down move
  through results, Enter opens, Esc clears/closes. If results are a dropdown
  (⌘K palette), focus stays in the input and the result count is in
  `aria-live="polite"`.
- **Filters:** category list with counts (single-select), optional secondary
  filters as chips (Status: New/Stable/Beta; Type: Free/Pro; Trait: Animated,
  Accessible, Form, Overlay). Active filters visible as removable chips;
  "Clear all" when any active.
- **URL state:** `?category=ai&q=chat&tag=animated` via `history.replaceState`
  (or router) so back/forward and sharing restore the view. On load, read URL
  params and reflect them in controls.
- **Accessibility:** filters are buttons with `aria-pressed` (not fake divs);
  groups have labels/fieldset/legend or `role="group"` + `aria-labelledby`;
  live result count ("12 components match"); visible focus.

### Preview cards
- **Anatomy:** preview frame (interactive or static), name (heading level
  consistent under section H2), one-line description, optional badge.
- **Badges:** New / Beta / Pro / v2 / Deprecated. Never only color: text +
  shape/icon. Deprecated cards stay findable and link to the replacement.
- **Real previews:** show the component at its best with realistic domain
  content (a chat composer with a real prompt, a pricing card with real
  tiers, a chart with readable axes). Not an empty grey skeleton.
- **Interaction budget:** at most one live/animated preview per row; avoid
  heavy JS in every card. CSS-only hover demos or poster states are fine.
  Disable pointer events on previews inside linked cards or make the title
  the only link.
- **Consistent frame:** neutral surface, 1px border, radius token, grid/dot
  pattern at low contrast if helpful; preview content must honor the current
  theme.

### Empty & edge states
- **No results:** icon/illustration optional, "No components match
  'combobox'" + clear action + 3 suggested categories/terms.
- **Zero-count category:** don't render or mark disabled with count 0.
- **Loading (client data):** skeleton cards matching grid, not a spinner
  centered in the page; keep filters mounted.
- **Error loading data:** short message + retry.

---

## 4. Component detail spec

### Top block
- **Breadcrumbs:** Components / Category / Name (current page not a link,
  `aria-current="page"`).
- **Title row:** H1 + badges (version, status, license/Pro). Copy-link button
  for anchor URL optional.
- **Description:** one sentence on what it is + one on when to use it. Put
  "when to use" links to alternatives if one exists ("Need a free-form field?
  Use Input instead.").
- **Actions:** Copy install / Open in playground / View source (if real).

### Live preview canvas
- Framed canvas with consistent padding and minimum height; background grid
  or checker toggle where transparency matters (glass, floating panels).
- **Toolbar (only real controls):**
  - Theme Light/Dark toggle.
  - Viewport Desktop / Tablet / Mobile where responsive behaviour matters
    (renders preview in a scaled iframe/container, not just a width slider on
    the whole page).
  - Background: default / grid / plain.
  - Reset / Replay for animation and stateful demos.
  - Copy code (copies the exact code shown in the Code tab).
- **Variants:** at least one hero example + 2–4 variants (sizes, tones,
  states). Where a component has important states (loading, empty, error,
  disabled, streaming, approval), show a **states gallery** — static,
  clearly labeled comps are fine; not every state needs to be live.
- **Preview content is real:** realistic labels, names, messages, numbers;
  no "Lorem ipsum", "Option 1", "John Doe".
- **Accessibility inside previews:** control keys must not hijack page
  scrolling (e.g., Space on a focused button is fine; arrow keys in a
  simulated list capture only after focus and Esc exits if it's a roving
  composite). Make the preview a real component, not a screenshot, whenever
  possible.
- Iframe isolation for previews that need global CSS/JS isolation; set
  `title` on iframes for screen readers; don't trap focus inside.

### Install block (delivery model)
- **Registry / copy-owned source:** single command
  `npx shadcn@latest add <registry>/<name>` (or actual package manager
  command), plus "Manual" tab with file list/paths if copy-by-hand is
  supported. State peer dependencies ("Requires Motion, Base UI").
- **npm package:** package manager tabs (npm, pnpm, yarn, bun) that actually
  change the command; package name with copy.
- **Copy button:** 44px target, `aria-label="Copy install command"`, swaps
  to check + "Copied" for ~1.4s with `aria-live="polite"`; clipboard fallback
  for insecure contexts; no layout shift in the button.
- **Prerequisites:** tokens/CSS import, provider wrappers, theme setup,
  framework notes (Next.js `"use client"` for WebGL/preview components).

### Code block
- **Structure:** tab bar (e.g., `PromptComposer.tsx`, or CSS / Tailwind /
  JS flavors) + language label + copy button + optional wrap/expand.
- **Fidelity:** the shown code must reproduce the preview. If the preview uses
  extra demo state, show it or mark demo-only lines clearly.
- **Formatting:** short lines (≤ ~90 chars), syntax colors via tokens with
  AA contrast in light/dark, horizontal scroll (never wrap awkwardly or
  collapse whitespace), line numbers optional (don't make them selectable),
  long files collapsed to ~24 lines with "Show full code" and a fade.
- **Tabs semantics:** real `role="tab"`/`role="tabpanel"`, arrow-key
  navigation, or plain links with `aria-current`. Persist the chosen
  flavor/package manager in `localStorage` across pages.
- Keep code examples minimal and runnable; no placeholder imports; comments
  only where they add non-obvious information.

### Anatomy & variants
- **Anatomy:** an annotated breakdown (diagram or labeled list) of slots and
  subcomponents ("Root → Trigger → Content → Footer") for composite
  components. Numbered markers on the preview optional.
- **Variants table/gallery:** size (sm/md/lg), tone (neutral/accent/danger),
  layout, and state coverage (default, hover, focus-visible, active,
  disabled, loading, error, success, empty, dark).

### Props / API table
Columns: **Prop / Name**, **Type**, **Default**, **Description**. Mark
required with a badge or "required" text, not just color. Include:
- props (name, type union, default, description, required);
- events/callbacks with payload type;
- slots/children/subcomponents;
- data attributes and CSS variables exposed for theming;
- keyboard/ARIA attributes when relevant.
On narrow screens, let the table scroll horizontally inside a focusable
region with a visible scrollbar and `role="region"` + label; or stack rows as
cards. Use real `<table>` with `<th scope="col">` for accessibility.

### Accessibility & keyboard section
Required, specific, and truthful:
- **Roles/structure** rendered ("Trigger has `aria-expanded`; content is
  `role="dialog"` with `aria-labelledby`").
- **Keyboard map:** Tab, Enter/Space, Escape, Arrow keys, Home/End — only
  the keys that work.
- **Focus management:** where focus goes on open, close, delete, error.
- **Screen reader notes:** labels, live-region announcements, described-by
  wiring.
- **Known limitations / tested browsers/AT.**
If the component is not accessible yet, say what's missing — do not claim
"fully accessible".

### Usage, do/don't, related
- **Usage snippet** for the main composition pattern(s), beyond the basic
  preview code when useful (e.g., "controlled value", "with attachments").
- **Do / Don't** (2–4 pairs) targeting real mistakes: nesting interactive
  elements, hiding focus, using color alone, wrong heading levels, overly
  long labels.
- **Related components** + previous/next navigation.

---

## 5. Search, keyboard & deep links

- **Global search palette (`⌘K` / `Ctrl+K`):** opens dialog, focus moves to
  input, results grouped by type (Components, Sections, Foundations, Docs),
  arrow keys navigate, Enter opens, Esc closes and returns focus to the
  trigger. Combobox ARIA pattern (`role="combobox"`, `aria-expanded`,
  `aria-controls`, `aria-activedescendant`); announce result count politely.
- **`/` shortcut** focuses the catalogue search when no editable element is
  focused. Don't hijack `/` inside inputs or when modifiers are held.
- **URL state:** filters/search/sort in query params; back/forward restores;
  Copy-link on the search view optional.
- **Persisted preferences:** theme, preview background, package manager,
  code flavor — remember in `localStorage`, apply before paint to avoid a
  flash (inline script in `<head>` reading the saved theme).
- **Focus after filtering:** keep focus in the search/filter control; do not
  move focus to the grid; announce the count.

---

## 6. Visual design for component pages

Follow the landing page's thesis (same tokens/type/direction) rather than a
default shadcn clone. Two strong defaults from the research:

- **Paper docs:** warm/neutral paper canvas, ink text, 1px hairline borders,
  mono for labels/metadata/code, one saturated accent for active states and
  focus; preview cards slightly raised on hover only. Feels editorial, fast,
  trustworthy.
- **Dark studio:** near-black tinted canvas (#0b0c10-ish, not pure #000),
  layered raised surfaces with subtle rim borders, one luminous accent,
  previews as "lit stages" with a faint grid; Chrome-style mono labels.

Either way:
- **Previews carry the color**; chrome stays quiet.
- **Type:** display face for page titles/hero component names, text sans for
  UI, mono for category labels, code, counts, props/types. Max 3 families.
- **Rhythm:** container ~1200–1280px; sidebar 240–264px; 32–48px gutters;
  section spacing 64–96px on detail pages.
- **Surfaces:** border-led at rest; shadow only on hover/focus/popovers.
  Radius: 2 families (controls vs cards/panels).
- **Density:** catalogue scannable (cards ~280–360px tall), detail readable
  (measure ≤ 72ch for prose, tables full width of content column).
- **States:** active category, hovered card, copy success, disabled filter,
  loading skeleton, empty results, error banner, focus rings — all designed.

---

## 7. Performance on catalogue pages

The catalogue is the heaviest page: dozens of previews. Budget it.

- Render card previews as **lightweight HTML/CSS first**. Mount interactive or
  WebGL previews only when in view (IntersectionObserver) via dynamic import;
  unmount or pause when they leave (especially canvas/animations).
- One animated/heavy preview per row maximum; reduce motion disables autoplay
  previews and shows static states; `content-visibility: auto` on grid
  sections with `contain-intrinsic-size` to skip offscreen layout/paint.
- Fixed preview aspect ratios reserve space (no CLS). Lazy-load images with
  dimensions; inline tiny SVG icons; subset/limit fonts.
- Avoid shipping every library on every page: code splitting per component
  detail; highlight code at build time or with a lightweight highlighter.
- Search index: prebuilt small JSON (name, category, description, keywords)
  loaded on focus of search or deferred; no server round trip per keystroke.
- Measure: first row visible < 2s on mid mobile; typing in search stays <
  50ms per keystroke; no long tasks when scrolling the grid.

---

## 8. Content quality bar for docs entries

Every component entry needs:
- **Name** — what designers/developers call it (avoid internal codenames).
- **One-liner** — what it is + when to use it (≤ 120 chars for cards, 2
  sentences on detail).
- **Category** — one primary; tags secondary.
- **Preview(s)** — default + key variants/states.
- **Install** — exact command / files / peers.
- **Code** — runnable, matches preview.
- **Props/API** — complete public surface, required marked.
- **Accessibility** — roles, keyboard, focus, limitations.
- **Do/Don't** — pitfalls specific to this component.
- **Related** — alternatives and compositions.
- **Badges** — New/Beta/Pro/Deprecated, accurate.

If a component is Pro/paid or requires a third-party service, say so on the
card, not only on the detail page.

---

## 9. QA checklist (component pages)

**Catalogue**
- [ ] Visitor can find a component in ≤ 2 actions or one search.
- [ ] Every card has a real preview, name, one-liner; badges are text+shape.
- [ ] Search covers name/description/keywords, handles empty results, announces counts.
- [ ] Category filters have counts, show active state, and sync to URL; back restores.
- [ ] Empty, loading, error states exist; no dead filters/categories.
- [ ] Grid is 3/2/1 columns with consistent preview frames; no horizontal scroll at 360px.
- [ ] Heavy previews lazy-mount/pause; first row loads fast; reduced motion respected.

**Detail**
- [ ] Breadcrumbs, H1, badges, one-liner; preview near top.
- [ ] Preview is live and interactive where sensible; variants + states shown.
- [ ] Preview toolbar controls all work (theme/viewport/background/reset) or are removed.
- [ ] Install command correct for the real delivery model; package manager tabs work; copy feedback works.
- [ ] Code matches the preview; tabs keyboard accessible; long code collapses; contrast AA in both themes.
- [ ] Props table complete for the public API; required marked; scrolls on mobile.
- [ ] Accessibility section names real roles/keys/focus behavior/limitations.
- [ ] Do/Don't and related links present; prev/next works.

**Global**
- [ ] Keyboard-only pass: skip link, header/search, filters, cards, tabs,
      copy buttons, tables; focus visible everywhere; ⌘K/Esc behavior correct.
- [ ] Light/dark both pass; theme toggle persistent, no flash on reload.
- [ ] 360/768/1280/1920 checked; sidebar collapse; code/tables scroll internally.
- [ ] Headings/landmarks/alt text/ARIA valid; live regions polite; no duplicate IDs.
- [ ] No console errors, 404s, layout shift, or unlicensed copied assets.
- [ ] `scripts/audit.ps1` passes.

---

## 10. Repo status

The component documentation page is built as one unified static catalogue,
`components.html` (plus `library/library.css`, `library/sources.css` and
`library/sources.js`), with `design-system/patterns.css` as the shared pattern
stylesheet. It chose the "paper docs / catalogue" direction: warm paper canvas,
ink type, hairline chrome, mono metadata, cobalt active states, lime
highlights, previews carrying the colour. What that means against the blueprint
above:

- **Shell:** top bar (`#lib-top`, theme toggle, link back to the field manual)
  + left tree sidebar (`#lib-side`; `#lib-search` with `/` shortcut, live-only
  check, kind, sort, reset; `#tree-explore` + `#lib-tree` built as an
  expandable tree of collections → families → item leaves; becomes a drawer
  under 1000px via `#lib-menu`) + a main column (`#lib-main`) holding two view
  containers (`#view-listing`, `#view-detail`).
- **Explore (`#explore`):** `#explore-head` with eyebrow, title, lede, the
  five-number stats box (`#explore-stats`) and jump chips to every collection,
  then the full 1,245-entry grid. One search lives in the sidebar; active
  filters show as removable chips (`#sa-chips`); sort, empty state
  (`#sa-empty`), Load more and a provenance `<details>`. No modal anywhere.
- **Collection (`#collection/<site>[/<family>]`):** header with eyebrow, title,
  note, facts row, license + upstream links (`.cat-colhead__links`), the adopt
  snippet for Design Intelligence only, and React-Bits-style family sub-tabs
  (`.col-tabs`, built from upstream categories; e.g. React Bits → Animations
  39, Backgrounds 69, Components 49, Micro-interactions 51, Text animations
  34; DI → 8 families). Single-category collections hide the tabs.
- **Cards:** `<article class="sa-card">` holds the preview stage and one
  whole-card `<a class="sa-card__hit" href="#pattern-… | #source/…">` whose
  stretched `::after` covers the card and carries the focus ring. Preview
  stages are never nested in a link; local previews stay `inert`; extracted
  cards lazily compile in a queue of at most two iframes (Try again on
  failure, `window.__LIB_FAILED_PREVIEWS__`).
- **Detail (`#pattern-<id>` / `#source/<site>/<slug>`):** replaces the card
  grid in the main column, right of the sidebar (never a `<dialog>`).
  Breadcrumb, title, description, external link, then a panel with Preview |
  Code tabs (roving tabindex, Arrow/Home/End). Preview mounts the local
  specimen interactive or compiles the extracted entry on demand; Code shows
  file chips (full path + preview/entry/demo/usage role) or `pattern.html`,
  line numbers, syntax tint, binary previews and Copy with feedback. Below:
  docs sections (About / when / a11y / states for local; preview & source,
  details, runtime, dependencies, license, provenance for extracted; related
  patterns and adopt snippet for local) and a footer with a back link plus
  Previous/Next stepping the current filtered list.
- **Deep links and history:** plain hashes — `#explore` (or `#catalogue`,
  `#how` → rewritten to `#collection/di`), `#collection/<site>/<family>`,
  `#pattern-<id>`, `#source/<site>/<slug>`. Back/Forward, reload and shared
  links work from `file://`; landing proof-sheet links and the Library frame
  replica point at `components.html#pattern-<id>` / `components.html#explore`.
- **What was deliberately left out:** per-component JS/TS flavour tabs across
  the whole catalogue, an install CLI per card and separate props tables —
  every in-house recipe is plain HTML on shared classes, so one "Adopt the
  stack" stylesheet snippet plus the per-pattern recipe is the honest delivery
  model; extracted entries instead show every upstream file variant they ship.

`design-system/specimen.html` stays an internal visual smoke test, not a
product surface. Products reuse `design-system/tokens.css`, `base.css`,
`components.css`, `patterns.css` and `motion.js`; `index.html` and
`components.html` load them from the repo root, and their own page styles live
in `landing/landing.css`, `library/library.css` and `library/sources.css`.

The same engine and detail view cover the 1,193 extracted third-party entries:
cards use the lazy preview queue, and the Detail view adds the real extracted
file chips, syntax-highlighted source, binary previews, original upstream
paths, license and provenance; live previews compile the stored TSX/JSX in the
browser through `library/preview/` and `library/vendor/`. Entry counts, preview
status and exclusions are recorded in `library/sources/README.md`. The former
atlas URL `sources.html` is now only a redirect that preserves the hash and
query, so old `sources.html#source/...` links land on the matching detail view.
