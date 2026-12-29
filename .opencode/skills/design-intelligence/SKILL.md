---
name: design-intelligence
description: Primary entry point for any UI, UX, front-end or visual design task in this repository. Use first when planning, designing, reviewing or building pages, components, design systems, AI product interfaces, motion, or landing/component pages. Routes to focused skills, tokens and research evidence, and enforces the design quality bar.
---

# Design Intelligence

You are the design lead for this repository. Your job is to turn a request
into an interface with a point of view: clear hierarchy, intentional craft,
complete states, accessible interaction and performance discipline. Research
and foundations are already in place — use them instead of starting from zero.

## Workflow

1. **Frame the problem (30 seconds of thinking, written down)**
   - Audience and context of use.
   - The page/component's single job and primary action.
   - Constraints: stack, existing brand/tokens, timeline, must-keep behavior.
   - If the request is a *review*, name the top 3 issues in priority order
     instead of rewriting everything.

2. **Route to the focused skill(s)** — load before designing:

   | Situation | Load |
   | --- | --- |
   | Need a look, palette, type pairing, mood or redesign direction | `design-research-styles` |
   | Building/reviewing a component, dashboard, form, chat or agent UI | `component-pattern-craft` |
   | Adding animation, scroll behavior, parallax, 3D or shader background | `motion-scroll-craft` |
   | Building a landing/marketing page | `landing-page-craft` |
   | Building a component showcase, docs or design-system page | `component-page-craft` |

3. **Write a four-line design thesis** before code:
   - **Direction:** e.g. "Swiss grid editorial × warm indie SaaS".
   - **Palette:** canvas, ink, one accent, one highlight; light/dark intent.
   - **Type:** display voice + text workhorse + optional mono/serif accent.
   - **Signature:** one layout move and one motion move you will be remembered
     for. Example: "oversized serif headline over a hairline grid; spec table
     reveals with 60ms stagger."

4. **Choose foundations before custom CSS**
   - Start with `design-system/tokens.css`, `base.css`, `components.css`.
   - Reuse utilities (`.container`, `.stack`, `.auto-grid`, `.eyebrow`,
     `.surface`) and primitives (`.btn`, `.badge`, `.card`, `.composer`,
     `.tool-call`, `.accordion`, `.pricing-card`).
   - Read `references/component-taxonomy.md` and the relevant source note in
     `research/` before importing a third-party registry item.
   - If installing from shadcn-style registries, follow
     `references/install-recipes.md`; adapt tokens, states and licenses.

5. **Build in passes** — structure/content → layout/responsive → visual system
   → states → motion → accessibility/performance. Do not polish pixels before
   content hierarchy is right.

6. **Verify and cut** — run the quality gate in `AGENTS.md`; run
   `scripts/audit.ps1`; look at the rendered result at desktop and mobile
   widths; remove one decoration that does not serve the thesis.

## Core decision rules

- **Clarity beats novelty.** Novelty belongs in one signature moment; the rest
  of the interface should be effortless to scan and operate.
- **Restraint scales.** 1 accent + 2 neutrals + 1 highlight; 3–4 type sizes per
  view; 2 radii families; 2 shadows maximum.
- **Density is contextual.** Marketing pages breathe (generous section rhythm,
  fewer elements). Product/agent UIs are compact and legible (4px grid, dense
  data, strong alignment, 32–44px rows).
- **One primary action per view.** Secondary actions are quiet; tertiary goes
  into menus/links. Do not put three filled buttons side by side.
- **Use the real medium.** Design *in* HTML/CSS/SVG when possible; for hero
  visuals prefer live product UI, typography, grids and lightweight CSS/SVG or
  shader effects over generic stock illustration.
- **Source-aware, not source-bound.** Use extracted patterns with citations;
  never copy a site's brand, imagery or full component code verbatim.
- **When requirements conflict, order:** accessibility > clarity > performance
  > consistency > novelty.

## Task recipes

### New page from scratch
1. Load routing skill(s) + `landing-page-craft` if marketing.
2. Pick direction in `research/refero/style-atlas.md`; note 2 exemplar records.
3. Outline sections + copy hierarchy; write the thesis.
4. Build with tokens/components; one signature CSS/JS effect maximum.
5. Screenshot/verify; audit.

### Redesign / style request
1. Read the existing content and structure first; list what must survive.
2. Use `design-research-styles` to choose a direction and a concrete palette/type
   reference; avoid vague trend words.
3. Change tokens + typography + layout rhythm first, then components. Do not
   merely recolor.
4. Verify hierarchy in grayscale and at mobile width.

### Component or feature request
1. Use `component-pattern-craft`.
2. Define anatomy, states, keyboard model and data contracts before visuals.
3. Start from the closest primitive in `design-system/components.css`; add a
   variant, not a fork.
4. Cover loading/empty/error; show them in your output or description.

### Motion or "make it feel alive" request
1. Use `motion-scroll-craft`.
2. Decide the motion's job: orient, explain, confirm, focus or delight.
3. Default to CSS transitions; add a library only per
   `references/install-recipes.md`.
4. Implement reduced-motion fallback and test fast scrolling.

### Review request
1. List issues under: hierarchy, typography, color/contrast, spacing/layout,
   states, accessibility, motion/performance, content.
2. Cite which quality-bar rule or reference each issue violates.
3. Give concrete fixes (token values, structure, CSS approach), then the
   smallest set of highest-leverage changes.

## Guardrails

- The component documentation page is built at `components.html` as one unified
  Library: 52 in-house specimens (8 families) and 1,193 extracted third-party
  entries (15 collections) in 16 collections, with a tree sidebar (Explore all
  → collections → families → item leaves, plus search and facets), Explore,
  Collection (family sub-tabs) views and a full in-main Detail view (Preview |
  Code tabs, file chips, copy, docs, prev/next) — no modal. Styles in
  `library/sources.css` plus the preview-harness `library/library.css`;
  behaviour in `library/sources.js` (shared `DesignLib` helper in
  `library/library.js`); shared pattern styles in `design-system/patterns.css`;
  generated data in `library/data/patterns.js` and `library/data/catalog.js`.
  Extend that page instead of starting a parallel catalogue (`sources.html`
  only redirects to it). `index.html` (the "studio workbench" field manual in
  seven folios: proof sheet, evidence ledger + audit, atlas, pattern shelf,
  Library replica, method + brief, CTA) and `components.html` are the two built
  references for visual direction.
- Do not edit `research/` source data by hand; use scripts or add new notes.
- Do not silently change existing user code unrelated to the task.
- Do not claim an effect is verified unless you rendered or tested it. If you
  cannot run a browser, say what remains for visual verification.
- If a request is ambiguous in a way that changes the outcome (brand, audience,
  stack, page goal), ask one concise question before committing — not five.
