# GSAP + ScrollTrigger — Timelines and Scroll-Driven Scenes

Tab: `https://gsap.com/docs/v3/Installation/`. Research date: 2026-12-25.

GSAP is the industry-standard JavaScript animation platform; **ScrollTrigger**
is its plugin for tying timelines to scroll position — pinning, scrubbing,
snapping and triggering. Since v3.13+ the whole plugin suite is free to use
(the docs observed at v3.15 state all plugins, including formerly Club-only
ones, are free). Where CSS and Motion cover micro-interaction and state
motion, GSAP + ScrollTrigger is the reference tool for **choreographed
scroll stories and complex timelines**.

## Snapshot

| | |
| --- | --- |
| URL | `https://gsap.com/docs/v3/Installation/` |
| Version observed | GSAP **v3.15** docs; all plugins free |
| Core | `gsap.to()`, `gsap.from()`, `gsap.fromTo()`, `gsap.timeline()` |
| Scroll plugin | ScrollTrigger (scroll-linked timelines, pin, scrub, snap, batch) |
| Framework-agnostic | Works with DOM, SVG, Canvas, WebGL/Three.js, React (via `gsap.context()` / `useGSAP`) |
| License | Free to use (standard "no charge" license); check terms for your use |

## Core API that matters

```js
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)

// Tween: to / from / fromTo
gsap.to('.box', { x: 200, rotation: 360, duration: 1, ease: 'power2.inOut' })
gsap.from('.hero > *', { y: 24, opacity: 0, duration: 0.8, stagger: 0.08 })

// Timeline with labels and the position parameter
const tl = gsap.timeline({ defaults: { duration: 1, ease: 'power2.out' } })
tl.addLabel('start')
  .to('.hero', { opacity: 1 }, 'start')
  .to('.content', { y: 0 }, 'reveal')        // at label
  .to('.cta', { scale: 1 }, 'reveal+=0.5')    // offset from label
  .to('.badge', { rotate: 12 }, '-=0.4')      // overlap with previous tween
  .to('.foot', { y: 0 }, 2.5)                 // absolute time in seconds
```

### ScrollTrigger configuration

| Option | Meaning |
| --- | --- |
| `trigger` | Element whose position drives the animation (defaults to the tween target) |
| `start` / `end` | Scroll positions, e.g. `'top 80%'`, `'bottom center'`, `() => ...` |
| `scrub` | `true` ties progress 1:1 to scroll; a number (seconds) smooths catch-up |
| `pin` | Pins the trigger for the duration of the scroll (adds spacer by default) |
| `pinSpacing` | Whether pinning adds spacer height (disable when composing manual layouts) |
| `snap` | Snap to progress increments or labels |
| `toggleActions` | `onEnter onLeave onEnterBack onLeaveBack`, e.g. `'play none none reverse'` |
| `once` | Fire once then stop listening |
| `fastScrollEnd` | Resolve quickly when the user flings past the trigger |
| `preventOverlaps` | Avoid overlapping scrubbed animations on the same property |
| `invalidateOnRefresh` | Recalculate start/end values on resize/refresh |
| `markers` | **Development only** visual markers; remove in production |
| Callbacks | `onEnter`, `onLeave`, `onEnterBack`, `onLeaveBack`, `onUpdate`, `onToggle` |

```js
gsap.to('.panel', {
  xPercent: -100,
  ease: 'none',
  scrollTrigger: {
    trigger: '.panels',
    start: 'top top',
    end: '+=2000',
    pin: true,
    scrub: 1,
    snap: 1 / 3,
  },
})

// Standalone trigger for non-tween work
ScrollTrigger.create({
  trigger: '.section',
  start: 'top center',
  onEnter: () => {},
  onToggle: (self) => self.isActive,
})

// Grouped reveals
ScrollTrigger.batch('.card', {
  onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, stagger: 0.08 }),
})
```

## Patterns worth stealing

### Scroll-story rules

1. **Never animate the pinned element itself.** Pin a wrapper and animate its
   children; animating the pinned element fights the pin transform.
2. **`scrub: true` for direct manipulation feel, `scrub: 1` for smoothing** —
   the number is a catch-up duration in seconds, not an easing.
3. **One pinned scene per page is usually enough.** A scroll story with three
   consecutive pins exhausts attention and introduces accessibility problems.
   Pair each pin with a native scroll fallback (content must be readable
   without JS and in the source order).
4. **Horizontal sections:** translate an inner track with `xPercent` inside a
   pinned wrapper (`xPercent: -100 * (panels - 1)`), keep card width
   `100vw / n`, and always test keyboard/touch scrolling at 360 px.
5. **Labels + position parameter = a readable beat sheet.** Use `'reveal+=0.5'`
   and `'-=0.4'` so timing edits don't cascade numerically.
6. **`ScrollTrigger.batch` for repeated cards.** Batch groups elements
   entering in the same frame; use it instead of hundreds of individual
   triggers on a long page.
7. **Refresh on real layout change.** Images/fonts loading shifts positions:
   call `ScrollTrigger.refresh()` after they settle; with React use
   `gsap.context()`/`useGSAP` cleanup so triggers are reverted on unmount.
8. **Reduced motion is a hard off-switch.** Wrap setup in
   `gsap.matchMedia()` and build only the
   `prefers-reduced-motion: no-preference` branch; the default state must be
   fully visible without animation.

### Docs / agent experience

- Each plugin has its own docs page with a copy-paste config block and a
  "show markers only while developing" note. Our
  `references/scroll-patterns.md` distils these into page-level recipes.

## Use it / don't use it for

**Use it for:** long-form scroll stories, pinning + scrub scenes, horizontal
gallery sections, SVG draw/line animation, complex sequenced timelines
(marketing intros, product explainers), Three.js camera moves synced to
scroll, batch reveals on long lists.

**Don't use it for:** simple hover/focus feedback (CSS), list add/remove
transitions (AutoAnimate/CSS), React stateful layout animations (Motion),
scroll-jacking that hides content, or smooth scrolling (use Lenis or native
scroll — Lenis integrates with ScrollTrigger via `lenis.on('scroll',
ScrollTrigger.update)`).

## Related repo files

- `references/scroll-patterns.md` — scroll story patterns, Lenis bridge,
  reduced-motion rules.
- `references/motion-cookbook.md` — chooser across CSS / Motion / GSAP /
  Anime.js.
- `research/lenis.md`, `research/animejs.md`, `research/motion.md`
- `design-system/motion.js` — lightweight reveals when a 30 KB+ library is
  overkill.

## Sources

- `https://gsap.com/docs/v3/Installation/` — installation, free plugin note
- `https://gsap.com/docs/v3/Plugins/ScrollTrigger/` — ScrollTrigger options
  and patterns (docs observed v3.15, 2026-12-25)
