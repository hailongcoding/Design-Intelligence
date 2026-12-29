# Motion Cookbook

Practical motion recipes using the repo's tokens/helpers first, then optional
libraries. Scroll-specific patterns are in `references/scroll-patterns.md`,
shaders/3D in `references/shader-backgrounds.md`. Source notes:
`research/motion.md`, `research/animejs.md`, `research/gsap-scrolltrigger.md`,
`research/lenis.md`, `research/auto-animate.md`, `research/react-three-fiber.md`.

**Rule:** motion must answer *what changed, where from, or what happens next*.
If it does none of those, delete it. One memorable motion moment per page beats
six small ones.

---

## 1. Timing & easing defaults

Use the tokens, not new numbers:

| Token | Value | Use |
| --- | --- | --- |
| `--duration-instant` | 80ms | press, check, toggle tick |
| `--duration-fast` | 140ms | hover, focus, colour/border change |
| `--duration-base` | 220ms | dropdown, popover, card lift |
| `--duration-slow` | 360ms | drawer, larger panel, tab indicator |
| `--duration-slower` | 600ms | single-element scroll reveal |
| `--duration-scene` | 900ms | hero sequence max; scroll-linked scenes run longer by progress |
| `--ease-out` | entrances / most UI | default |
| `--ease-in` | exits | leave faster than enter (~70% duration) |
| `--ease-in-out` | movement between two states | |
| `--ease-spring` | playful micro-feedback only | never on large panels |
| `--stagger-step` | 70ms | max ~8 items / ≤500ms total |

Exit ≈ 70% of enter duration, no stagger. Hover effects under 200ms. Anything
over 1s must be scroll-linked, interruptible and skippable.

---

## 2. Native CSS first

### Hover/press feedback
```css
.btn { transition: transform var(--duration-fast) var(--ease-out), background-color var(--duration-fast) var(--ease-out); }
.btn:hover { transform: translateY(-1px); }
.btn:active { transform: translateY(0) scale(.985); }
```
Never animate `box-shadow` on large elements continuously; a static shadow plus
transform is cheaper.

### Reveal on scroll (progressive enhancement)
Markup in `design-system/motion.js`:
```html
<section class="reveal" data-reveal="up" style="--reveal-delay: 80ms">…</section>
<div data-stagger="70"> <article class="reveal">…</article> … </div>
```
CSS (already in `components.css` §9):
```css
.js .reveal { opacity: 0; transform: translate3d(0, var(--reveal-y, 1.5rem), 0);
  transition: opacity var(--duration-slower) var(--ease-out), transform var(--duration-slower) var(--ease-out);
  transition-delay: var(--reveal-delay, 0ms); }
.js .reveal.is-revealed { opacity: 1; transform: none; }
@media (prefers-reduced-motion: reduce) { .js .reveal { opacity: 1; transform: none; transition: none; } }
```
Because hidden state is scoped to `.js`, content stays visible without JS.
Variants: `data-reveal="fade|scale|left|right"`. In `motion.js`, IntersectionObserver
adds `.is-revealed` once; if the API is missing, everything is shown.

### Scroll-driven CSS (progressive)
```css
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .fade-rise { animation: rise linear both; animation-timeline: view(); animation-range: entry 10% cover 32%; }
  }
}
@keyframes rise { from { opacity: 0; transform: translateY(1.25rem); } to { opacity: 1; transform: none; } }
```
The element is visible by default when unsupported/reduced.

### Disclosure (grid-row transition)
```css
.disclosure__panel { display: grid; grid-template-rows: 0fr; transition: grid-template-rows var(--duration-slow) var(--ease-out); }
[open] .disclosure__panel, [aria-expanded="true"] + .disclosure__panel { grid-template-rows: 1fr; }
.disclosure__inner { overflow: hidden; }
```
Prefer native `<details>` for simple FAQ; animate inner content only, not a
large section height.

### Dialog / popover with `@starting-style`
```css
dialog { opacity: 0; transform: translateY(.5rem) scale(.98);
  transition: opacity var(--duration-base) var(--ease-out), transform var(--duration-base) var(--ease-out),
              overlay var(--duration-base) allow-discrete, display var(--duration-base) allow-discrete; }
dialog[open] { opacity: 1; transform: none; }
@starting-style { dialog[open] { opacity: 0; transform: translateY(.5rem) scale(.98); } }
```

### Toast
```css
.toast { transition: opacity var(--duration-base) var(--ease-out), transform var(--duration-base) var(--ease-out); }
@starting-style { .toast[popover]:popover-open { opacity: 0; transform: translateY(.75rem); } }
```
Enter 180–220ms, exit 120–140ms. Auto-dismiss after ≥5s for text; pause on
hover/focus.

### View transitions (same document)
```css
@media (prefers-reduced-motion: no-preference) {
  ::view-transition-old(hero), ::view-transition-new(hero) { animation-duration: var(--duration-slow); }
}
```
```js
const update = () => { /* DOM update */ };
if (document.startViewTransition && !DesignMotion.prefersReducedMotion()) document.startViewTransition(update);
else update();
```
Give shared images/cards `view-transition-name`; keep transitions ≤ 400ms.

### Loading / streaming / status
Already in `components.css`: `.btn[aria-busy="true"]::before` spinner,
`.stream-caret` blink, `.thinking__dots i` bounce, `.status-dot--live` pulse.
All are stopped under reduced motion — keep text status alongside them so state
is never motion-only.

---

## 3. The repo helper: `design-system/motion.js`

Dependency-free, ~10KB, loaded with `defer`:
```html
<script src="design-system/motion.js" defer></script>
<script>document.addEventListener("DOMContentLoaded", () => DesignMotion.init());</script>
```
`DesignMotion.init()` wires:
- `initReveal` — `.reveal` / `[data-reveal]`, parent `[data-stagger="70"]`
  (direct children get incremental delay; `data-stagger-max` defaults 8).
- `initHeader` — `.site-header` gets `.is-scrolled` after 8px (rAF-throttled).
- `initPointerGlow` — `[data-glow]` updates `--glow-x` / `--glow-y`; skipped
  for touch/reduced motion.
- `initCountUp` — `[data-count-to]` with `data-decimals`, `data-prefix`,
  `data-suffix`, `data-duration` (default 900ms), runs once at 50% visibility;
  reduced motion leaves the markup's final value.
- `initScrollProgress` — sets `--page-progress` (`0..1`) on `<html>`, rAF-throttled.

Extra APIs: `initLenis(lenis)` (see below), `prefersReducedMotion()`,
`onMotionChange(cb)` (returns unsubscribe), and every initializer returns
`{ destroy() }`. Call `destroy()` when a SPA unmounts or a page swaps sections.

`initLenis`: pass a Lenis instance with `autoRaf: false`; it drives
`lenis.raf`, exposes `--scroll-progress` on `<html>`, adds `.has-lenis`, and
stops when reduced motion is enabled. It returns `{ instance, destroy }`.
It does **not** register ScrollTrigger — wire that separately (below).

---

## 4. Library recipes

### 4.1 Motion (`motion/react`) — React UI motion
Read `research/motion.md`; v15.x.
```jsx
import { motion, AnimatePresence, useReducedMotion } from "motion/react";

export function Cards({ open, items }) {
  const reduce = useReducedMotion();
  return (
    <AnimatePresence>
      {open && (
        <motion.ul
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 6 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        >
          {items.map((i) => (
            <motion.li key={i.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              transition={{ duration: 0.22, ease: "easeOut" }}>{i.label}</motion.li>
          ))}
        </motion.ul>
      )}
    </AnimatePresence>
  );
}
```
- `whileInView` + `viewport={{ once: true, margin: "0px 0px -10% 0px" }}`.
- Scroll progress: `useScroll()` → `scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 30 })`.
- `layout` uses FLIP transforms; `LayoutGroup` coordinates shared elements.
- Drag: `drag="x" dragConstraints={ref} dragElastic={0.1}`.
- Wrap apps in `<MotionConfig reducedMotion="user">`.
- Tree-shake: import from `motion/react`; avoid loading all of Motion for one
  hover.

### 4.2 Anime.js v4 (`animejs`)
Read `research/animejs.md`. v4 API, not v3.
```js
import { animate, createTimeline, stagger, splitText } from "animejs";

// Staggered entrance
animate(".feature-card", { y: [18, 0], opacity: [0, 1], duration: 600, delay: stagger(70), ease: "outCubic" });

// Timeline with labels and defaults
const tl = createTimeline({ defaults: { duration: 700, ease: "outExpo" } })
  .label("start")
  .add(".hero-title", { y: ["100%", "0%"], opacity: [0, 1] }, "start")
  .add(".hero-cta", { opacity: [0, 1], y: [12, 0] }, "start+=120");

// Text splitting with accessible options
const { chars } = splitText("h1 .animated", { chars: true, words: true, accessible: true });
animate(chars, { y: ["100%", "0%"], opacity: [0, 1], delay: stagger(18), duration: 650, ease: "outExpo" });
```
Also: `createDrawable` (SVG line draw), `createDraggable`, `createAnimatable`,
`createScope`, `onScroll`, `createMotionPath`, `scrambleText`, `utils`, `eases`.
`engine.pauseOnDocumentHidden` exists. For smaller bundles use the WAAPI build
(~4.7KB vs ~13.6KB full). Guard with reduced-motion media query; `scope.revert()`
for cleanup.

### 4.3 GSAP ScrollTrigger
Read `research/gsap-scrolltrigger.md` and `references/scroll-patterns.md` for
pinned/horizontal recipes. Basic reveal:
```js
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

const mm = gsap.matchMedia();
mm.add("(prefers-reduced-motion: no-preference)", () => {
  gsap.from(".card", {
    y: 24, autoAlpha: 0, duration: 0.6, stagger: 0.07, ease: "power3.out",
    scrollTrigger: { trigger: ".cards", start: "top 80%", once: true }
  });
  return () => {}; // matchMedia reverts its own context
});
```
Call `mm.revert()` on teardown if you create the context outside a component
lifecycle. `markers: true` is dev-only. Don't animate pinned elements themselves.

### 4.4 Lenis smooth scrolling
Read `research/lenis.md` / `references/scroll-patterns.md`. Only for long
editorial/showcase pages. Minimal:
```js
import Lenis from "lenis";
const lenis = new Lenis({ autoRaf: true, duration: 1.1, anchors: true }); // respectReducedMotion true by default
```
With GSAP: use `autoRaf: false` and a single ticker:
```js
const lenis = new Lenis({ autoRaf: false });
lenis.on("scroll", ScrollTrigger.update);
gsap.ticker.add((time) => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);
```
With this repo's helper: `const bridge = DesignMotion.initLenis(lenis)` (drives
rAF; don't also use `autoRaf`). Add `data-lenis-prevent` to internal scroll areas
(chat thread, code blocks, drawers). Use `stop()`/`start()` for modals; destroy
on unmount.

### 4.5 AutoAnimate
```jsx
import { useAutoAnimate } from "@formkit/auto-animate/react";
const [parent] = useAutoAnimate({ duration: 220, easing: "ease-out" });
return <ul ref={parent}>{items.map((i) => <li key={i.id}>{i.label}</li>)}</ul>;
```
One line animates add/remove/reorder. Don't use it on large/virtualized lists or
when reduced motion is active (duration `0` or skip). For shared-element
continuity use Motion `layout` or View Transitions instead.

### 4.6 R3F / Vanta / Shaders
See `references/shader-backgrounds.md` for full setup, performance and fallback
patterns. Quick rules: one WebGL canvas per page; lazy-load; pause offscreen;
cap DPR at 2; reduced motion = static frame; always render a CSS/SVG/static
poster fallback.

---

## 5. Pattern recipes

### 5.1 Hero entrance
Order: headline (visible by default; animate transform only or short opacity),
then subhead, then CTA, then product frame (scale 0.98 → 1, 600–800ms). Total
≤ 1s; never animate LCP text from `opacity: 0` if it delays LCP. Keep exits off
the hero.

### 5.2 Staggered grid
Parent `[data-stagger="60"]`; direct children `.reveal`; both translate and
fade 16–24px over 500–600ms. Stagger only the first 6–8; never delay content
until the user scrolls into view unnecessarily.

### 5.3 Count-up
```html
<strong data-count-to="128" data-decimals="0" data-prefix="" data-suffix="%">128%</strong>
```
Final value stays in markup so no-JS/screen readers see it. Use tabular numbers
(`.tabular`) to avoid width jump. Skip if the number is not a real metric.

### 5.4 Pointer glow card
`[data-glow]` on `.card--interactive`; CSS uses `--glow-x/--glow-y` for a
radial highlight. Disabled on touch/reduced motion. Keep glow subtle (≤ 10–14%
opacity) and never on dense text cards.

### 5.5 Marquee / logo loop
Duplicate content, animate `translateX(-50%)` linearly 24–40s; mask edges;
pause on hover/focus; under reduced motion show a static wrapped row. Never
auto-scroll critical content.

### 5.6 Toast & copy feedback
Copy button: swap to "Copied" + check for ~1.4s, announce via polite live region,
restore focus unchanged. Toast: enter/exit transforms, auto-dismiss 5s (pause on
hover/focus), max 3 stacked, errors persist until dismissed.

### 5.7 Page transitions
- Same document: View Transitions API (above).
- SPA routes: `AnimatePresence mode="wait"`, enter 220–320ms, exit ≤ 180ms, never
  delay navigation or scroll restoration. Respect reduced motion.
- Keep persistent shell (header/sidebar) outside the transition.

### 5.8 Streaming agent response
Caret blink + thinking dots + step spinners use existing CSS animations; stop
them under reduced motion. Stream content updates the DOM, not per-token
animations. Status text in `role="status"` communicates state to AT.

---

## 6. Reduced motion (non-negotiable)

CSS: `tokens.css` contains a global `@media (prefers-reduced-motion: reduce)`
rule collapsing durations/iterations; component-specific stops exist in
`components.css`. JS: check `DesignMotion.prefersReducedMotion()` or
`matchMedia`; `DesignMotion.init*` already handles this for built-ins.

Replace movement with immediate state change or a ≤ 100ms fade. Stop: parallax,
scroll-driven scenes, Lenis smoothing, auto-playing carousels/marquees,
counting animations, shader motion. Keep: visible loading state (static
spinner or text), focus indication, streaming status. Content must never remain
hidden because an animation was skipped.

---

## 7. Performance budget

- Animate `transform`, `opacity`; `filter`/`clip-path` only when measured. Never
  animate `width`, `height`, `top`, `left`, `margin` during scroll.
- `will-change` only while about to animate; remove/avoid on many elements.
- One rAF loop per page where possible; batch DOM reads before writes; passive
  scroll/resize listeners; IntersectionObserver instead of scroll math.
- Lazy-import libraries per feature (`import()` / React.lazy); a landing page
  rarely needs GSAP + Motion + Three + Lenis together.
- Pause offscreen/hidden animations (rAF loops, GIF/video, R3F `frameloop`,
  shaders). Respect `prefers-reduced-motion` and `navigator.connection?.saveData`
  for heavy effects.
- Measure in Chrome DevTools Performance (mid-tier mobile CPU 4× throttle),
  Lighthouse INP/CLS/LCP. Target 60fps, no long tasks > 50ms during scroll.

---

## 8. Library cheat sheet

| Library | Best for | Avoid when | Install | Source |
| --- | --- | --- | --- | --- |
| CSS + `motion.js` | reveals, feedback, counters, header | complex choreography | none | `design-system/motion.js` |
| **Motion** | React springs, gestures, layout, presence | tiny static pages | `npm i motion` | `research/motion.md` |
| **GSAP ScrollTrigger** | pins, scrubbed timelines, horizontal scroll | simple reveals (use IO) | `npm i gsap` | `research/gsap-scrolltrigger.md` |
| **Anime.js v4** | JS stagger, SVG, text, WAAPI-size builds | React layout/exit (use Motion) | `npm i animejs` | `research/animejs.md` |
| **Lenis** | inertial scroll on long showcase pages | dashboards/forms/short pages | `npm i lenis` | `research/lenis.md` |
| **AutoAnimate** | list add/remove/reorder | shared-element transitions | `npm i @formkit/auto-animate` | `research/auto-animate.md` |
| **R3F** | real 3D scenes/products | flat decoration | `npm i three @react-three/fiber` | `research/react-three-fiber.md` |
| **Vanta** | fast classic WebGL backgrounds | art-directed hero scenes | `npm i vanta three` | `research/vanta.md` |
| **Shaders** | WebGPU aurora, grain, halftone, liquid | where CSS/SVG suffices | `shaders/react` + app | `research/shaders.md` |

Install details: `references/install-recipes.md`.
