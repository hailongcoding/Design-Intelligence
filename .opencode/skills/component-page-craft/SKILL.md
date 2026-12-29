---
name: component-page-craft
description: Use when designing or building a component showcase page, component documentation page, design-system docs, "browse components" experience, or component detail view with live previews, code, props and usage. Covers information architecture, preview/code UX, navigation patterns, metadata, and QA for component libraries and registries.
---

# Component Page Craft

A component page exists so a builder can **find the right component, see it
work, understand its states, and take the code**. It is a tool, not a poster.
The visual direction should make browsing feel considered and fast, but the
page's job is selection → inspection → adoption.

Full blueprint: `references/component-page-blueprint.md`. Component behaviour:
`component-pattern-craft`. Direction: `design-research-styles`.

Built reference in this repo: `components.html` — the unified Library holding
52 in-house specimens (8 families, 260 states) and 1,193 extracted third-party
components (15 collections) in one catalogue. It is styled by
`library/sources.css` (plus the preview-harness `library/library.css` and
`design-system/patterns.css`) and driven by `library/sources.js` (with the
shared `DesignLib` helper in `library/library.js`) and the generated
`library/data/patterns.js` and `library/data/catalog.js`. Its "paper docs /
catalogue" direction pairs a tree sidebar (search with `/` shortcut, live-only
check, kind, sort, reset; Explore all → 16 collections → families → item
leaves; mobile drawer under 1000px) with a main column that holds three hash
views: Explore (head with stats box and collection jump chips, then the full
1,245-entry grid), Collection (header with facts, license links and
React-Bits-style family sub-tabs) and a full Detail view rendered in the main
column, right of the sidebar, replacing the grid — never a modal: Preview |
Code tabs, file chips, copy feedback, docs, back link and prev/next. Deep
links use `components.html#explore`, `#collection/<site>/<family>`,
`#pattern-<id>` and `#source/<site>/<slug>`.

## 1. What type of page is this?

| Type | Job | Typical shape |
| --- | --- | --- |
| **Library showcase / catalogue** | Browse a large set of components by category, preview visually | Sidebar/category rail + responsive card grid; optional detail pages |
| **Component detail** | Understand, preview, copy one component | Preview + code tabs, variants, props, accessibility, usage |
| **Design-system foundations** | Teach tokens, typography, color, spacing, motion | Long-form sections with live specimens and copyable values |
| **Docs page** | Teach a workflow or API | Navigation tree + prose + live examples + API reference |

Large sites often combine: catalogue index (`/components`) → detail page
(`/components/button`) → docs sections. Decide which surfaces are needed; do
not build a mega docs site if only a showcase is requested.

## 2. Reference patterns observed in the research

- **Refero** catalogues styles, not components, but its browsing pattern is
  directly reusable: left rail categories, big search, dense visual grid of
  preview cards, per-item visual specimens (typography `Aa`, palette dots,
  mini screenshot). Learn from its **filter + visual specimen cards**.
- **Kokonut UI Pro** (`/docs/components`): massive catalogue split into
  components (137) and sections (116), grouped by category; AI/agent components
  get their own groups (AI Chat, AI Agents, AI Media); homepage templates and
  heroes; premium docs with agent-readable `/docs/agents`.
- **HeroUI**: two-column docs shell — left navigation grouped by role
  (Buttons, Collections, Overlays, AI, Voice…), main pane with live examples,
  code, props/API tables, usage notes; free core and Pro share one theme.
- **Fragments UI**: component grid with category filter; detail pages lead
  with a live interactive example, then usage, variants, accessibility notes,
  strict type/row tokens; accessible-by-default positioning.
- **Shadcn-style registries (Cult UI, React Bits, Aceternity, Bklit, Fragments)**:
  install command blocks (`npx shadcn@latest add …` / package manager tabs),
  code preview with copy, variant demos, dependency notes, MCP/agent install
  hints.
- **Bklit UI** docs: per-chart page keeps chart preview first, controls to
  change data/theme, then code and props.
- **React Bits**: per-component live demo with **controls panel**; flavor
  tabs (JS/TS × CSS/TW); code tab; install via CLI; copy by hand.
- **Shaders**: filterable catalogue of 201 effect components with categories
  and counts; docs on composing layers; agent skill/MCP.
- **Kokonut-style showcase quality bar:** previews are the hero; consistent
  canvas sizing; dark neutral chrome lets varied previews shine; concise names.

What to copy: **category/search browsing, consistent preview frames, live
controls, copyable code, clear install, accessible API notes**. What not to
copy: demo-only states, giant walls of equal cards, unlabeled animation,
default-library appearance with no design direction.

## 3. Information architecture

### Catalogue page
1. **Header** — brand, top-level nav (Components, Sections/Templates, Docs,
   Changelog), search (`⌘K`/`/`), theme toggle, primary action (Install / Get
   started / GitHub).
2. **Hero/lede** — short, honest description of the library, count ("120
   components, 40 sections"), one install command or primary CTA. Keep it
   compact; the catalogue is the star. No 100vh marketing hero above the grid.
3. **Search + filters** — category tabs/pills with counts, optional tags
   (free/pro, animated, accessible, new), maybe a view switch (grid/list).
   Filtering must update URL or at least announce result count.
4. **Grid** — cards with a **live or rendered preview** (not just an icon),
   name, one-line description, optional badge (New/Pro/v2). 2 columns on
   mobile → 3 tablet → 3–4 desktop. Consistent aspect ratio per category.
5. **Grouping** — categories as sections with headings when not filtered;
   sticky category jump nav for long pages.
6. **Empty state** — when no match: query echoed, clear action, suggestions.
7. **Footer** — docs, license, community; sparse.

### Component detail page
1. **Breadcrumbs** + title + one-line description + badges (version, status,
   free/pro).
2. **Live preview** in a framed canvas with realistic data, theme toggle
   (light/dark), background grid/checker option, responsive viewport controls
   where relevant, reset/replay for animations. Every component should have
   at least one "hero" example plus 2–4 variants.
3. **Install / usage** — package manager tabs (npm/pnpm/yarn/bun) for real
   packages; single `npx shadcn@latest add …` for registry items; copy button
   with success feedback; dependencies and peer requirements noted.
4. **Code** — syntax-highlighted, copyable, collapsible if long; match the
   preview exactly; tabs for JS/TS or CSS/Tailwind only if that is a real
   variant offered.
5. **Anatomy & variants** — a table or gallery of sizes, states, tones.
6. **Props / API** — name, type, default, description; required marked; events
   and slots; accessibility attributes.
7. **Accessibility & keyboard** — roles, keyboard interactions, focus order,
   ARIA notes, known limitations. Use real behaviour; don't claim "fully
   accessible" without specifics.
8. **Usage do/don't** — 2–4 concise rules including common pitfalls.
9. **Related components** — previous/next or related links.

### Foundations / theme docs
- Live token swatches with copyable values; type specimens; spacing scale;
  radius/shadow samples; motion durations/easing demos that respect reduced
  motion.
- Keep sample content realistic; show light and dark side-by-side or via toggle.

## 4. Preview craft (the make-or-break part)

- Previews are the product: invest in **varied, real compositions** (forms,
  chat, charts, pricing, nav) not six empty cards.
- Consistent preview frame: same padding, radius, background, aspect ratio per
  card family; use subtle neutral checker/grid or soft tinted canvas to frame
  varied previews without competing.
- Each preview is interactive where safe: hover states, click to open menu,
  type in fields. Label interactive previews and stop key handling from
  hijacking page scroll.
- Performance: do not mount 60 heavy WebGL demos at once. Use IntersectionObserver
  to mount/animate previews only in view; show a static poster first; lazy-load
  libraries per preview; pause offscreen; keep one animated preview per row.
- Dark/light: preview container can stay neutral, but components must honor the
  current theme and be checked in both.
- State coverage: catalogue "featured" previews can show the default; detail
  pages must show states (loading, empty, error, disabled, focus) where relevant.
- No dead controls: every preview control works or is clearly static.

## 5. Code & copy UX

- Code panel styled with semantic tokens, not hard-coded GitHub colors only;
  ensure contrast in light and dark.
- Copy button: icon + text, `aria-label`, success state ("Copied") reverts ~1.4s;
  fallback for insecure contexts.
- Long code collapses with a fade + "Show full code" button; don't hide
  install commands.
- One primary language / stack at a time; avoid tab sprawl.
- Keep examples runnable and minimal; no placeholder imports; show required
  CSS/tokens import or setup.
- If the component needs a library (e.g., Motion, Base UI), state it and show
  install commands. Don't imply zero dependencies if peers are required.

## 6. Search, nav & filtering behaviour

- Search matches name, description and keywords; group results by category;
  highlight match; keyboard navigable (`/` or `⌘K` to focus, Esc clears).
- Filters are buttons/tabs with `aria-pressed` or real tabs; include result
  count; combine search + category + tag sensibly; clear-all action.
- Deep-link state where feasible (`?category=ai`, `?q=composer`); back button
  restores state.
- Mobile: sidebar becomes a top filter rail or drawer; category chips scroll
  horizontally with visible affordance; previews remain full-width.
- Sticky detail-page subnav (Preview / Code / Props / Accessibility) with
  active section highlighting; do not cover anchor targets (`scroll-margin`).
- Theme toggle persists; respect `prefers-color-scheme` initially.

## 7. Visual direction for this repo

The project's component page is built at `components.html` in the "paper docs /
specimen catalogue" direction derived from the landing thesis — not a shadcn
clone. Keep new work on that direction: warm paper canvas + mono metadata +
cobalt active states + lime highlights; restrained chrome so previews carry
colour; a consistent 3/2/1 grid; one typographic voice (display for titles,
sans for UI, mono for labels/code); border-led surfaces with subtle hover
elevation only. If a second component/docs surface is ever requested, extend
these rules rather than importing a default kit.

## 8. QA checklist

- [ ] A visitor can find a component in ≤ 2 clicks/filters or one search.
- [ ] Every catalogue card has a real preview, name and short description.
- [ ] Filters + search + empty state work; result counts are accurate; keyboard usable.
- [ ] Detail page has working live preview and matching copyable code.
- [ ] Install commands are correct for the actual delivery model; copy feedback works.
- [ ] Props/API table is complete for the public interface; required props marked.
- [ ] Accessibility/keyboard notes are specific and true.
- [ ] States shown: hover/focus/disabled/loading/empty/error where applicable.
- [ ] Light/dark both pass contrast; previews readable on both.
- [ ] Heavy previews lazy-mount, pause offscreen; no console errors; mobile fast.
- [ ] Responsive 360/768/1280+; no horizontal overflow; code blocks scroll.
- [ ] Headings/landmarks/alt text/focus visible; skip link; reduced motion honored.
- [ ] No dead links or placeholder routes; no copied brand assets or unlicensed components.
- [ ] `scripts/audit.ps1` passes.

## 9. Current repo status

The component page is **built** as one unified static Library: `components.html`
("paper docs / catalogue": Explore in-house patterns (52 in 8 families) and
extracted source (1,193 entries from 15 collections) together, 1,245 entries
in 16 collections), with `library/sources.css`, `library/sources.js`, the
preview-harness `library/library.css`, the shared `library/library.js` helper
and `design-system/patterns.css`, and the generated
`library/data/patterns.js` + `library/data/catalog.js`. A true tree sidebar
lists Explore all and each collection with expandable family rows and lazily
loaded item leaves; clicking a collection or family opens its grid, clicking a
leaf opens its Detail view. Cards are whole-card anchor links. A collection
shows React-Bits-style family sub-tabs; a card opens the Detail view in the
main column right of the sidebar (Preview | Code tabs, file chips, copy
feedback, docs, prev/next) with no modal dialog. Deep links use
`components.html#explore`, `#collection/<site>[/<family>]`, `#pattern-<id>`
and `#source/<site>/<slug>`; `#how` aliases `#collection/di`, and
`sources.html` only redirects into the Library keeping hash + query.
`index.html` (the "studio workbench" field manual) is the landing page: its
proof sheet and Library frame replica point at `components.html#pattern-<id>`
and `components.html#explore`, and its pattern shelf shows 8 highlights by
default with chips for all 52 and each family.
`design-system/specimen.html` remains an internal visual test bench, not the
product. Extend the built catalogue and keep counts (52 / 8 / 59 / 260 for the
in-house specimens; 1,193 / 5,361 / 540 / 201 for the extracted source;
1,245 / 592 / 16 for the Library) in sync across `components.html`,
`index.html`, `AGENTS.md` and `README.md`.
