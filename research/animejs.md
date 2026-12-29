# Anime.js v4 — Lightweight JS Animation Engine

Tab: `https://animejs.com/documentation`. Research date: 2026-12-25.

Anime.js is a **small, framework-agnostic JavaScript animation engine** for
DOM, CSS, SVG and plain objects. Version 4 rebuilt the API on the Web
Animations API with named exports and modular subpaths. It is the right tool
when you want a small dependency for staggered entrances, SVG line drawing,
text splitting or an object/array animation — and the wrong tool when you need
scroll pinning (GSAP ScrollTrigger) or React layout/presence animation
(Motion).

## Snapshot

| | |
| --- | --- |
| URL | `https://animejs.com/documentation` |
| Version | v4 (`animejs`), modular subpath exports |
| Bundle size | **4.7 KB** WAAPI-only build; **13.6 KB** full build (as documented) |
| License | MIT |
| Best for | Staggered sequences, timelines, SVG path drawing, text splitting/scrambling, Three.js object animation, scroll-synced animations |

## What's in the library

- **`animate(targets, params)`** — animate CSS properties/transforms, SVG
  attributes, object keys; keyframes via arrays (`y: [0, -20, 0]`), per-value
  params (`y: { to: 100, duration: 400 }`).
- **Function-based values** — `(target, index, length) => value` for
  data-driven motion.
- **`stagger(value, { start, from, grid, direction, ease })`** — delay or
  value staggering across a list or grid.
- **`createTimeline({ defaults, loop, … })`** — `.label()`, `.add()`,
  `.set()`, `.call()`, position parameters.
- **`setDashoffset` / SVG utilities** — draw SVG strokes.
- **`text` utilities** — `splitText()` (with accessibility options),
  `scrambleText()`.
- **Scroll** — `onScroll` with sync modes for scroll-linked animation.
- **Adapters** — Three.js adapter, WAAPI-based engine.
- **Easing** — built-in eases (`inOutCirc`, `outExpo`, spring-like options),
  custom `cubic-bezier` / `steps`.
- **Controls** — `play`, `pause`, `restart`, `reverse`, `seek`, `cancel`;
  `pauseOnDocumentHidden` for tabs in the background.

## API / commands that matter (v4 syntax)

```js
import { animate, createTimeline, stagger, splitText } from 'animejs'

// Staggered entrance
animate('.card', {
  y: [24, 0],
  opacity: [0, 1],
  delay: stagger(50),
  duration: 500,
  ease: 'out(3)',
})

// Timeline
const tl = createTimeline({ defaults: { duration: 750, ease: 'inOutCirc' } })
  .label('start')
  .add('.hero-title', { opacity: [0, 1], y: [16, 0] }, 'start')
  .add('.hero-art', { scale: [0.96, 1] }, 'start+=120')

// Text splitting with accessibility-aware options
const { chars } = splitText('h1', { chars: true })
animate(chars, { y: ['100%', '0%'], delay: stagger(20) })
```

- Prefer importing from subpaths (e.g. the WAAPI-only entry) to stay near the
  4.7 KB build; the full build is ~13.6 KB.
- Call `anime.pauseOnDocumentHidden`-style control (or the documented option)
  so background tabs are not animating.
- Scroll-linked animations use `onScroll`; for pinned/scrubbed scenes use
  GSAP + ScrollTrigger instead.

## Patterns worth stealing

### Motion ideas

1. **Array syntax for state travel.** `y: [24, 0]` + `opacity: [0, 1]`
   expresses "from → to" in one line; use it for reveals that must be
   reversible.
2. **Stagger with `from` and `grid`.** Staggering from `'center'`,
   `'last'` or `'random'` and on a `grid` creates a composed entrance from a
   single utility instead of hand-written delays.
3. **Small WAAPI-first engine.** Because v4 drives the Web Animations API,
   animations are compositor-friendly (transform/opacity) and inspectable in
   DevTools. Budget: animate transform/opacity, never layout properties.
4. **Text splitting built in, with accessible options.** If a split-text
   effect hides text from screen readers or breaks copy, it fails. Keep the
   source string accessible (aria-label or `aria: 'auto'`-style options) and
   avoid animating every heading.
5. **Timelines as choreography.** One `createTimeline` with labels is easier
   to reason about than N delayed calls; labels (`'start+=120'`) document the
   beat sheet.

### Agent experience

- The documentation is organized per module with a single import path per
  feature — simple for an agent to look up.
- The **v3 → v4 API break** is the classic migration trap (the third-party
  claudedesignskills skill still shows v3 `anime({...})`). Always verify the
  installed version before generating code: `npm ls animejs`.

## Use it / don't use it for

**Use it for:** vanilla-JS/any-framework projects that need stagger,
timelines, SVG line drawing or text animation at a tiny footprint; Three.js
object tweens.

**Don't use it for:** scroll *pinning/scrubbing* (GSAP ScrollTrigger), React
layout animations and presence (Motion), complex gesture physics, or
continuous scroll smoothing (Lenis).

## Related repo files

- `references/motion-cookbook.md` — library chooser, timing tokens, CSS
  recipes.
- `research/gsap-scrolltrigger.md`, `research/motion.md`
- `design-system/motion.js` — zero-dependency helpers for static pages.

## Sources

- `https://animejs.com/documentation` — v4 docs (animate, timelines, stagger,
  text, scroll, adapters; bundle sizes and `pauseOnDocumentHidden` as
  documented 2026-12-25)
