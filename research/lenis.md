# Lenis — Smooth Scroll with a Clean API

Tabs: `https://github.com/darkroomengineering/lenis/tree/main` and
`https://lenis.dev/showcase`. Research date: 2026-12-25.

Lenis is a **lightweight smooth-scroll library** that normalizes wheel/touch
input into a lerped virtual scroll position. It powers a large share of
award-style editorial and portfolio sites (the official showcase lists **276**
sites, scraped 2026-12-25 into `research/showcase/lenis-showcase.json`). Use it
when scroll inertia is part of the feel of a long editorial page; skip it for
dashboards, forms and short pages.

## Snapshot

| | |
| --- | --- |
| Repo | `https://github.com/darkroomengineering/lenis/tree/main` |
| Docs | `https://lenis.dev` (README is the API source) |
| Package | `lenis` (`new Lenis(options)`) |
| Showcase | `https://lenis.dev/showcase` — **276 sites** (`research/showcase/lenis-showcase.md`) |
| License | MIT |
| Best for | Long editorial/marketing pages, portfolio/agency sites, scroll-story pages paired with GSAP ScrollTrigger |

## Options (documented in the v1 README)

| Option | Default | What it does |
| --- | --- | --- |
| `autoRaf` | `false` | Let Lenis run its own requestAnimationFrame loop |
| `duration` | `1.2` | Scroll duration in seconds |
| `easing` | exponential ease-out function | Custom easing `(t) => value` |
| `lerp` | `0.1` | Linear interpolation factor (when not using `duration`) |
| `smoothWheel` | `true` | Smooth wheel scrolling |
| `syncTouch` | `false` | Enable smooth touch (mobile) scrolling |
| `syncTouchLerp` | `0.075` | Lerp factor for touch sync |
| `gestureOrientation` | `'vertical'` | `'vertical'`, `'horizontal'` or `'both'` |
| `orientation` | — | Scroll axis option |
| `overscroll` | — | Overscroll behavior |
| `infinite` | `false` | Infinite scrolling |
| `anchors` | `false` | Auto-handle anchor links (`#hash`) |
| `allowNestedScroll` | `false` | Allow scrolling inside nested scrollable elements (recommended `true` when you have nested panes) |
| `prevent` | — | Selector/element list of nested scroll containers to ignore |
| `respectReducedMotion` | `true` | Disable smoothing for users who prefer reduced motion |

## Methods, events and attributes

```js
import Lenis from 'lenis'

const lenis = new Lenis({
  autoRaf: true,        // simplest setup: Lenis drives its own loop
  anchors: true,
  autoToggle: true,
  allowNestedScroll: true,
  stopInertiaOnNavigate: true,
})

lenis.on('scroll', (e) => { /* e.scroll, e.limit, ... */ })
lenis.scrollTo('#contact', { duration: 1.2 })
lenis.scrollTo(500, { immediate: true })
lenis.scrollTo(el, { lerp: 0.1, offset: -80 })
```

- **Events**: `scroll`, `virtual-scroll`.
- **`scrollTo(target, opts)`** — target can be a number, CSS selector string
  or element; opts include `lerp`, `duration`, `immediate`, `offset`, etc.
- **No-code script** (from the README):
  ```html
  <script>
    new Lenis({
      autoRaf: true,
      autoToggle: true,
      anchors: true,
      allowNestedScroll: true,
      naiveDimensions: true,
      stopInertiaOnNavigate: true,
    })
  </script>
  ```
- **Nested scrolling**: either `allowNestedScroll: true` or opt nested panes
  out with `data-lenis-prevent` (and its variants: `data-lenis-prevent-wheel`,
  `data-lenis-prevent-touch`, per README).
- **GSAP ScrollTrigger integration**: Lenis must NOT run its own raf loop
  (`autoRaf: false`) and GSAP's ticker drives it — and **do not use both** the
  GSAP ticker loop and Lenis's `autoRaf`:
  ```js
  const lenis = new Lenis({ autoRaf: false })
  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add((time) => lenis.raf(time * 1000))
  gsap.ticker.lagSmoothing(0)
  ```

## Showcase analysis — 276 sites

`research/showcase/lenis-showcase.md` (with JSON at
`research/showcase/lenis-showcase.json`, extracted 2026-12-25T09:23:41Z) lists
every site on `https://lenis.dev/showcase` in the order shown: #1 Sums Lab,
#2 Kocoro Studio, #3 Carnilove, #4 CDG Express, #5 Voyc, #6 Organimo, #7 Monika
Adeishvili, #8 The Fold, #9 Pheratech, #10 PortalGL, and so on to 276. Study
them for pacing, sticky choreography and typography — not for layouts to copy.

## Patterns worth stealing

1. **Scroll feel as a design token.** `duration: 1.2` + exponential easing is
   the default "premium" feel; adjust once for the whole site (pair with
   `respectReducedMotion: true`).
2. **`anchors: true`** handles in-page navigation without custom JS; manual
   `scrollTo` is still the way for offset headers and focus management.
3. **Nested panes must opt out** (`allowNestedScroll` / `data-lenis-prevent*`)
   — modals, code blocks, chat logs and carousels must scroll natively.
4. **One raf loop.** With GSAP, disable `autoRaf` and add Lenis to the GSAP
   ticker; with Motion/Anime, let Lenis `autoRaf: true` and hook into `scroll`.
5. **Accessibility first.** `respectReducedMotion` defaults `true`; never
   hijack focus, never block keyboard PageDown/Space/arrow scrolling, and test
   with JS disabled (content must be reachable).
6. **Do not smooth-scroll dashboards/forms.** Inertia hurts precision tasks;
   use native scrolling or short pages.

## Use it / don't use it for

**Use for:** editorial/marketing sites, portfolio/agency pages, and scroll-story
experiences where a scrubbed timeline benefits from smoothed position.

**Don't use for:** dashboards, forms, chat or data apps; very short pages;
users with reduced motion (auto-disabled); sites without lazy loading for
scroll-triggered media.

## Related repo files

- `research/showcase/lenis-showcase.md` — 276-site showcase list.
- `references/scroll-patterns.md` — scroll smoothing and ScrollTrigger bridge.
- `references/accessibility-performance.md` — reduced motion and scroll traps.
- `research/gsap-scrolltrigger.md` — raf-loop integration.
- `design-system/motion.js` — `initLenis` optional loader for static pages.

## Sources

- `https://github.com/darkroomengineering/lenis/tree/main` — README options,
  methods, events, nested scroll attributes, GSAP integration, license, 2026-12-25
- `https://lenis.dev/showcase` — 276 sites (JSON-LD list), extracted 2026-12-25
- `https://lenis.dev` — docs
