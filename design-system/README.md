# Design System — working assets

Plain CSS and vanilla JS. No build step, no dependencies. Extracted and
synthesized from the sources in `research/` and explained in `references/`.

## Files

| File | What it is | Load order |
| --- | --- | --- |
| `tokens.css` | Semantic tokens (color roles, type, space, radius, shadow, motion, layers) + primitive ramps. Light default, dark via `[data-theme="dark"]`. | 1 |
| `tokens.json` | The same tokens as JSON (color, typography, space, radius, shadow, motion, z) for tooling, JS or docs. | — |
| `base.css` | Reset, document typography, focus, selection, container/grid/stack/cluster/split helpers, surface and texture utilities, reduced-motion fallback. | 2 |
| `components.css` | ~60 reusable patterns: buttons, badges, forms, cards, bento, browser frame, site chrome, stats, quotes, pricing, FAQ, tabs, and agent/AI primitives. | 3 |
| `motion.js` | Optional progressive-enhancement helpers on `window.DesignMotion`. | `defer` |
| `patterns.css` | Research-derived patterns extending components.css: glow card, stat row, marquee, rotator, spark-chart, skeleton, cta-panel, field-plate, tab-panel, notice, meter, empty-state, grain surface and run-steps. Load after tokens, base, components. | 4 |
| `specimen.html` | Internal visual test bench showing every token group and component. Not a product page. | — |

The public Library lives outside this folder: `components.html`, styled by
`library/library.css` (preview-harness `.lib-*` styles for local previews and
the adopt snippet) and `library/sources.css`, driven by `library/sources.js`
with the generated `library/data/patterns.js` (the 52 in-house specimens with
inline recipes, states and accessibility contracts) and
`library/data/catalog.js`. It loads `tokens.css` → `base.css` →
`components.css` → `patterns.css` → `library/library.css` →
`library/sources.css`, then the deferred data and preview scripts. The page
pairs a tree sidebar (search, facets, Explore all → 16 collections → families
→ item leaves, with a mobile drawer) with a main column holding three
hash-routed views: Explore, Collection (family sub-tabs) and a full Detail
view with Preview | Code tabs, file chips and copy feedback.

The same Library also catalogues the third-party source extracted into
`library/sources/` (1,193 entries) and previews it through `library/preview/`
plus pinned bundles in `library/vendor/`. None of that third-party code is part
of this folder's design system; see `library/sources/README.md` for licenses
and provenance. The old `sources.html` URL is only a redirect into the Library.

## Quick start

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="stylesheet" href="design-system/tokens.css">
  <link rel="stylesheet" href="design-system/base.css">
  <link rel="stylesheet" href="design-system/components.css">
  <link rel="stylesheet" href="design-system/patterns.css">
</head>
<body>
  <main class="container section">
    <!-- product UI -->
  </main>
  <script src="design-system/motion.js" defer></script>
  <script>
    document.addEventListener("DOMContentLoaded", function () {
      window.DesignMotion && window.DesignMotion.init();
      // or call individual helpers: initReveal, initHeader, initCountUp, …
    });
  </script>
</body>
</html>
```

Fonts are **not** bundled. `tokens.css` names Inter Tight / Inter (display and
text), Instrument Serif (editorial accent) and Geist Mono / JetBrains Mono
(code and metadata) with full system fallbacks. Load the web fonts you actually
use (for example from Google Fonts) or let the fallbacks render.

### Dark theme

```html
<html lang="en" data-theme="dark">
```

`data-theme="dark"` on any element re-maps the semantic roles for that subtree,
so a dark card or section works inside a light page. Persist the user's choice
and set the attribute before first paint to avoid a flash. `specimen.html`
contains a minimal working toggle.

## Token overview

Everything in product code should reference a **semantic** token. Primitive
values (`--ink-900`, `--blue-500`, …) exist only to feed semantic tokens.

| Group | Examples | Notes |
| --- | --- | --- |
| Type families | `--font-display`, `--font-sans`, `--font-serif`, `--font-mono` | 4 roles; don't add a fifth without a reason |
| Type scale | `--text-2xs` … `--text-6xl` (12 → 108px fluid) | display/heading steps are `clamp()` |
| Color roles | `--color-bg`, `--color-surface`, `--color-surface-2`, `--color-text`, `--color-text-secondary`, `--color-text-tertiary`, `--color-border`, `--color-border-strong` | canvas → surface → text → border |
| Actions | `--color-primary`, `--color-primary-hover`, `--color-primary-active`, `--color-primary-fg`, `--color-primary-soft`, `--color-primary-soft-fg` | plus accent `--color-highlight*` |
| Status | `--color-success`, `--color-warning`, `--color-danger`, `--color-info` + `--color-*-soft` | never the only carrier of meaning |
| Focus / selection | `--color-focus`, `--color-selection-bg`, `--color-selection-fg` | focus ring uses `--shadow-focus` |
| Spacing | `--space-0` … `--space-64` on a 4px base (`--space-0-5` = 2px, `--space-1-5` = 6px, …) | use for padding, gap, margins in components |
| Shape | `--radius-xs` … `--radius-3xl`, `--radius-control`, `--radius-card`, `--radius-full` | controls vs cards are separate aliases |
| Elevation | `--shadow-xs` … `--shadow-xl`, `--shadow-focus`, `--shadow-glow` | borders first, shadows for overlays |
| Motion | `--dur-instant/fast/base/slow/slower`, `--ease-out`, `--ease-in-out`, `--ease-spring`, `--ease-snap`, `--ease-smooth` | see `references/motion-cookbook.md` |
| Layers | `--z-base`, `--z-raised`, `--z-sticky`, `--z-header`, `--z-dropdown`, `--z-overlay`, `--z-modal`, `--z-tooltip`, `--z-toast` | never invent z-index values |
| Layout | `--container-narrow/default/wide`, `--measure`, `--measure-tight` | content widths and line length |
| Atmosphere | `--glass-bg`, `--glass-border`, `--glass-blur`, `--gradient-accent`, `--gradient-highlight`, `--gradient-mesh-hero`, `--gradient-text` | optional; use sparingly |

Theme-aware roles are defined once in `:root` and overridden in
`[data-theme="dark"]`; components never need theme-specific rules. To add a
role, add it to `:root`, `[data-theme="dark"]` and `tokens.json` together.

## Base utilities (`base.css`)

Layout: `.container`, `.container-narrow`, `.container-wide`, `.section`,
`.section-sm`, `.stack`, `.cluster`, `.grid-auto` / `.auto-grid`, `.split`,
`.full-bleed`.
Text: `.display`, `.lead`, `.eyebrow`, `.serif`, `.mono`, `.italic-accent`,
`.text-gradient`, `.text-balance`, `.measure`, `.measure-tight`, `.tabular`.
Surface: `.surface`, `.glass`, `.dot-grid`, `.hairline-grid`, `.mesh`,
`.noise`, `.faint`, `.muted`.
A11y: `.skip-link`, `.sr-only`, `.visually-hidden`.
State hook: `.js` on `<html>` (add it inline or via script) enables reveal
styles that would otherwise hide content.

## Component inventory (`components.css`)

Every interactive class ships default, `:hover`, `:focus-visible`, `:active`,
`[disabled]` / `[aria-disabled="true"]` and `[aria-busy="true"]` where relevant,
and works in both themes.

| Group | Classes |
| --- | --- |
| Buttons & links | `.btn`, `.btn--primary`, `.btn--secondary`, `.btn--ghost`, `.btn--highlight`, `.btn--danger`, `.btn--inverse`, `.btn--pill`, `.btn--sm`, `.btn--lg`, `.btn--block`, `.icon-btn`, `.link-arrow` |
| Badges & metadata | `.badge`, `.badge--primary`, `.badge--highlight`, `.badge--success`, `.badge--warning`, `.badge--danger`, `.badge--info`, `.badge--mono`, `.status-dot`, `.status-dot--live`, `.avatar`, `.avatar--sm`, `.avatar--lg`, `.avatar-stack`, `<kbd>` |
| Cards & surfaces | `.card`, `.card--flat`, `.card--inset`, `.card--interactive`, `.card--inverse`, `.card__eyebrow`, `.card__icon`, `.card__title`, `.card__text`, `.card__footer`, `.bento`, `.browser-frame` (+ `__bar`, `__dots`, `__address`, `__body`) |
| Forms | `.field`, `.label`, `.input`, `.textarea`, `.select`, `.hint`, `.error`, `.checkbox-row`, `.field[data-invalid="true"]` |
| Site chrome | `.site-header`, `.site-header__inner`, `.brand`, `.brand__mark`, `.nav`, `.nav__link`, `.site-footer`, `.site-footer__grid`, `.site-footer__bottom` |
| Section furniture | `.section-head`, `.section-head--center`, `.stat`, `.stat__value`, `.stat__label`, `.quote`, `.logo-row` |
| Marketing blocks | `.pricing-grid`, `.pricing-card`, `.pricing-card--featured`, `.pricing-card__price`, `.faq` (`<details>`), `.tablist`, `.tab` |
| Agent / AI (see `references/agent-ai-ui-patterns.md`) | `.chat-thread`, `.message`, `.message--user`, `.message__body`, `.message__meta`, `.stream-caret`, `.prompt-composer` (+ `__input`, `__toolbar`, `__tools`, `__meta`, `__send`), `.suggestion-chips`, `.chip`, `.thinking`, `.thinking__dots`, `.tool-call`, `.approval-card` (+ `__head`, `__title`, `__detail`, `__actions`), `.source-list`, `.source-pill`, `.run-steps`, `.run-step`, `.run-step__marker`, `.run-step__label`, `.run-step__note` |
| Reveal hooks | `.reveal`, `.reveal.is-visible`, `.js .reveal` (paired with `DesignMotion.initReveal()`) |
| Spacing helpers | `.mt-2/4/6/8/12`, `.mb-4`, `.gap-2/4/6` |

## Pattern extensions (`patterns.css` and `library/library.css`)

`design-system/patterns.css` carries the shared pattern styles that are not
part of the base primitives: `.lib-glow` (gradient-hairline card), `.marquee`,
`.rotator`, `.spark-chart`, `.skeleton`, `.cta-panel`, `.field-plate`,
`.tab-panel`, `.notice`, `.meter`, `.empty-state`, `.grain-surface` and the
prompt-composer streaming caret. `library/library.css` now only carries the
preview-harness styles (`.lib-preview`, `.lib-adopt`, local specimen stages and
the shared `.lib-*` card pieces used inside previews); the Library page
chrome lives in `library/sources.css` (`.lib-top`, `.lib-side`, `.tree`,
`.sa-card`, `.detail-*`), while the landing page owns `landing/landing.css`
(`.hero`, `.proof`, `.ledger`, `.audit`, `.atlas`, `.pat`, `.frame`,
`.paths`, `.method`, `.brief`, `.cta`, `.drawer`).

Class naming is plain semantic BEM-ish (`.block__element--modifier`); state is
expressed with ARIA attributes or `data-*` / `.is-*` classes, never with new
colour names. Spacing inside components uses the 4px scale.

## Motion helpers (`motion.js`)

Global: `window.DesignMotion`. Everything checks `prefers-reduced-motion` and
degrades to instant/static. Script is defensive: without JS, content is visible
unless the author opted into `.reveal`.

| Method | Purpose |
| --- | --- |
| `DesignMotion.init(options?)` | Runs the standard progressive setup (reveal, header, count-up, pointer glow, scroll progress). Call once on `DOMContentLoaded`. |
| `DesignMotion.initReveal(root?)` | `IntersectionObserver` adds `.is-visible` to `.reveal[data-reveal]` once; stagger via `--reveal-delay`. |
| `DesignMotion.initHeader()` | Adds scrolled state to `.site-header` for shadow/background change. |
| `DesignMotion.initPointerGlow(selector?)` | Updates `--pointer-x` / `--pointer-y` for spotlight surfaces; fine pointers only. |
| `DesignMotion.initCountUp(root?)` | Animates `[data-count-to]` numbers when visible and announces the final value as text. |
| `DesignMotion.initScrollProgress(target?)` | Sets a `0–1` CSS variable (`--scroll-progress`) or width on a progress element. |
| `DesignMotion.initLenis(lenisInstance)` | Bridges a Lenis instance to `requestAnimationFrame` and cleans up; Lenis is not bundled. |
| `DesignMotion.prefersReducedMotion()` | Live boolean for querying the media query. |
| `DesignMotion.onMotionChange(cb)` | Subscribe to changes in the reduced-motion preference; returns an unsubscribe function. |

Lenis, GSAP, Motion, Anime.js and others are **not** bundled. Install recipes
live in `references/install-recipes.md`; usage patterns in
`references/motion-cookbook.md` and `references/scroll-patterns.md`.

## Using the specimen

Open `design-system/specimen.html` in a browser (or serve the repo root with
any static server). It shows color roles and swatches, the type scale, buttons,
badges, inputs and error states, cards/bento/browser frame, the pricing + FAQ
blocks, agent primitives, and the dark theme toggle. Use it to:

- sanity-check a token change before touching product pages,
- compare light and dark at 360px, 768px and 1280px+,
- tab through controls to confirm focus is visible.

It is an internal test bench: not the public landing page (that is `index.html`
at the repo root, with its own `landing/landing.css` and `landing/landing.js`)
and not the Library page (that is `components.html`, with
`library/sources.css` and `library/sources.js`; the landing page also loads
`library/library.js` for the shared `DesignLib` helper and theme toggle).

## Conventions when extending

1. **Add a token, not a magic value.** If a value is used more than twice or
   expresses a role, add it to `tokens.css` (both themes) and `tokens.json`.
2. **State, not decoration.** Anything clickable gets hover, focus-visible,
   active, disabled, busy and error states where meaningful.
3. **Accessibility is part of the component.** Labels, roles, `aria-*`, focus
   order, 44px touch targets, reduced-motion fallback, AA contrast in both
   themes.
4. **One accent.** `--color-primary` is the action; `--color-highlight` is the
   single attention accent for "live / new / highlighted". Don't introduce
   competing brand colours inside components.
5. **Verify.** After changes, open `specimen.html` in both themes, check 360px,
   run `scripts/audit.ps1`, and re-read the relevant `references/` guide.
