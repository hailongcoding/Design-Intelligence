# Scroll Patterns

Scroll is the default navigation of the web. Use native scrolling; enhance it
only when it makes structure clearer. Sources: GSAP ScrollTrigger docs
(`research/gsap-scrolltrigger.md`), Lenis repo + 276-site showcase
(`research/lenis.md`, `research/showcase/lenis-showcase.md`), and patterns
observed in showcase sites.

---

## 1. Pick the lightest mechanism

| Need | Use | Notes |
| --- | --- | --- |
| Content reveals as it enters viewport | IntersectionObserver + CSS | `design-system/motion.js` `.reveal` / `[data-stagger]`; view-transition timeline CSS as progressive enhancement |
| Reading progress bar | rAF-throttled scroll or Lenis progress | 2–3px, `scaleX`; hide in print/reduced motion if decorative |
| Sticky feature story (copy scrolls, media stays) | CSS `position: sticky` | No JS library; optional IntersectionObserver to switch media |
| Scrollytelling with scrubbed timeline / pinning / snapping | **GSAP ScrollTrigger** | Add only when sticky CSS is insufficient; one pinned scene per page |
| Horizontal gallery driven by vertical scroll | ScrollTrigger pin + `xPercent` | Provide native horizontal fallback; never trap keyboard users |
| Subtle parallax | CSS scroll-driven animation or small JS transform | ≤10–15% travel, decorative media only, disable on reduced motion/touch if jittery |
| Smooth inertia on long editorial/showcase pages | **Lenis** | Optional; must respect reduced motion, keyboard, nested scrollers |
| Scroll-linked WebGL | Shader uniform / Vanta parameters / R3F scroll | Throttle, pause offscreen, keep static fallback |

Most marketing pages need **none** of the heavy tools: CSS sticky + a reveal
observer is enough.

---

## 2. Scroll reveals

- Trigger once at ~10–15% viewport entry; animate opacity + 12–24px translate
  for 500–650ms, `--ease-out`.
- Never gate content visibility on JS. In this repo hidden states only apply
  `.js .reveal`; without JS, unsupported observers, or reduced motion, content
  is visible.
- Stagger direct children only, 50–70ms, cap at ~6–8 items / 500ms total. For
  long grids reveal rows or groups, not 40 cards one by one.
- Do not reveal H1/LCP content or anything in the first viewport.
- Don't combine scroll-reveal opacity with hero CSS animations that also start
  at opacity 0; choose one owner for each element.
- Avoid reveal transforms on interactive elements while focused (jumps) and
  make sure transformed ancestors don't break `position: fixed` children.
- CSS scroll-driven progressive enhancement:
  ```css
  @supports (animation-timeline: view()) {
    @media (prefers-reduced-motion: no-preference) {
      .fade-in { animation: fade-in linear both; animation-timeline: view(); animation-range: entry 0% cover 30%; }
    }
  }
  ```
  `@keyframes` start hidden only inside that `@supports` + media condition.

---

## 3. Sticky storytelling (two-column)

Pattern seen across sections libraries (Kokonut Feature Sticky, Cult Feature
Sticky Section): scrolling copy on one side, a sticky visual on the other that
changes with the active step.

- Structure: a grid of 2 columns (copy left, visual right); each step has
  `min-height: 70–90vh`, the visual wrapper is `position: sticky; top:
  calc(header + gap)`.
- The sticky element must be shorter than the viewport, otherwise its bottom is
  unreachable. Avoid sticky inside `overflow: hidden` ancestors.
- Step activation via IntersectionObserver (`rootMargin: -45% 0px -45% 0px`);
  toggle `aria-current="step"` on the step and `data-active` on the visual.
- Visual changes should be meaningful: crossfade screenshots between states, not
  just decorative cards.
- Mobile/reduced motion: stack normally; don't pin a giant screen that leaves
  200px for reading.
- Accessibility: all copy exists in DOM order; visuals have alt text; the
  scroll container never traps focus; active state not by color alone.

---

## 4. GSAP ScrollTrigger

Verified facts from the docs: config includes `trigger`, `start`, `end`,
`scrub` (boolean or smoothing seconds), `pin`, `pinSpacing`, `snap`,
`toggleActions`, `markers` (dev only), `once`, `fastScrollEnd`,
`preventOverlaps`, `invalidateOnRefresh`, callbacks. `ScrollTrigger.create`,
`ScrollTrigger.batch`, and `gsap.matchMedia()` are standard. Pinning caveat from
docs: **do not animate the pinned element itself** — pin a parent/container and
animate children. All plugins are free as of v3.15 docs; check current terms.

```js
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

const mm = gsap.matchMedia();
mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: ".launch-story",
      start: "top top",
      end: "+=180%",
      scrub: 0.8,
      pin: true,
      pinSpacing: true,
      anticipatePin: 1,
      invalidateOnRefresh: true
    }
  });

  tl.fromTo(".shot--one", { autoAlpha: 1 }, { autoAlpha: 0, scale: 0.97 })
    .fromTo(".shot--two", { autoAlpha: 0, yPercent: 8 }, { autoAlpha: 1, yPercent: 0 }, "<")
    .fromTo(".step--two", { color: "var(--color-text-tertiary)" }, { color: "var(--color-text)" }, "<");
});
```

- **Clean up:** React `useGSAP(() => {...}, { scope })` or `gsap.context()`, then
  `ctx.revert()` on unmount. `mm.revert()` cleans all matchMedia contexts.
- **Refresh** after images/fonts load or dynamic content changes;
  `invalidateOnRefresh: true` recalculates start/end values.
- **Batch reveals** for lists: `ScrollTrigger.batch(".card", { start: "top 88%",
  once: true, onEnter: batch => gsap.from(batch, { y: 24, opacity: 0,
  stagger: 0.07, duration: 0.6, ease: "power2.out" }) })`. Or just use
  IntersectionObserver if no other ScrollTrigger features are needed.
- **Horizontal section:** pin a container, animate a flex track with `xPercent`
  (or `x: () => -(track.scrollWidth - innerWidth)`), set `end: () =>
  "+=" + (track.scrollWidth - innerWidth)`, `scrub: true`, `invalidateOnRefresh:
  true`. Keep panels in DOM order so Tab moves left-to-right; on touch/reduced
  motion use native horizontal scroll-snap and remove the pin. Animate a child
  track, never the pinned wrapper itself.
- **Pitfalls:** conflicting `scroll-behavior: smooth`, Lenis not integrated
  with ScrollTrigger's update, `pin` inside transformed ancestors, missing
  cleanup causing duplicate triggers, creating ScrollTrigger in SSRs, animating
  layout properties (width/top/left), `markers` left in production, pins
  changing height on mobile. Use `ScrollTrigger.config({ ignoreMobileResize:
  true })` only after testing real mobile resize behavior.

---

## 5. Smooth scrolling with Lenis

Use when inertial scrolling genuinely fits a long-form/editorial/showcase site;
default to native scroll for dashboards, forms, docs, and short pages.

```js
import Lenis from "lenis";

const lenis = new Lenis({
  autoRaf: false,
  duration: 1.1,
  anchors: true,
  respectReducedMotion: true,
  prevent: (node) => node.hasAttribute("data-lenis-prevent")
});

// Drive from GSAP's ticker (do not double rAF)
lenis.on("scroll", ScrollTrigger.update);
gsap.ticker.add((time) => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);
```

- Without GSAP, `autoRaf: true` is simplest. In this repo
  `DesignMotion.initLenis(lenis)` starts from `autoRaf: false`, runs its own
  rAF, sets `--scroll-progress`, and stops on `prefers-reduced-motion`.
- Settings: `lerp` (0.1 default) OR `duration` (~1.1–1.2); `smoothWheel` true,
  `syncTouch` false, `anchors` false, `allowNestedScroll` false,
  `overscroll` true. Keep defaults until there is a reason.
- Native nested panes: mark with `data-lenis-prevent` (and variants for wheel /
  touch / keyboard as documented); avoid nested scroll if possible.
- `lenis.scrollTo(target, { offset: -72, duration: 1.2 })` for in-page links,
  with reduced-motion fallback to native `scrollIntoView`; `lenis.stop()` /
  `start()` or `lock()` / `unlock()` for overlays, always paired.
- Do not set CSS `scroll-behavior: smooth` on the same page. Lenis's
  `respectReducedMotion` disables smoothing when reduced motion is active.
- Test keyboard PageUp/Space/End, browser find-in-page, scrollbar dragging,
  mobile touch (native unless syncTouch), and focus on anchors.
- Showcase sites (276) are catalogued in `research/showcase/lenis-showcase.md`
  with names and URLs for studying choreography; do not copy their layouts.

---

## 6. Parallax

- Apply to decorative media/atmosphere only, never body copy or controls.
- Keep travel ≤ 10–15% of the element's height and clamp so images never expose
  empty edges; use `scale(1.06)` overdraw on image layers if needed.
- Prefer CSS scroll-driven (`animation-timeline: view()`) where supported;
  otherwise rAF-throttled transform from scroll progress. Avoid per-frame
  layout reads (cache sizes, refresh on resize).
- Disable with `prefers-reduced-motion`, and on touch devices when it causes
  jitter or fights browser chrome; never hijack scroll velocity.
- Depth stack: 2–3 layers max, subtle speed differences; if everything moves,
  nothing reads as depth.

---

## 7. Micro-scroll details

- **Header state:** `.site-header.is-scrolled` via `DesignMotion.initHeader()`;
  keep header height steady (avoid layout shift) and add a border/backdrop when
  content scrolls underneath.
- **Count-up stats:** trigger once in view, honor reduced motion by showing the
  final value; keep markup sensible without JS.
- **Marquee/logo ticker:** duplicate track, 30–60s linear loop, pause on hover/
  focus and `prefers-reduced-motion: reduce`, mask edges, pause when hidden.
- **Scroll-to-top:** only on long pages; smooth scroll respects reduced motion.
- **Scroll snapping:** only for carousels/single-panel mobile experiences;
  `scroll-snap-type: y proximity` rarely `mandatory` on whole pages.

---

## 8. Performance & accessibility checklist

- [ ] Scroll handlers passive, rAF-throttled; no layout measurements in hot
      scroll paths; IntersectionObserver preferred for reveals.
- [ ] Only `transform`/`opacity` on scroll; no animated `width/height/top/left`.
- [ ] Pin/scrub scenes have mobile + reduced-motion fallback in normal flow and
      are removed on breakpoint changes (`gsap.matchMedia`).
- [ ] Keyboard: Tab order matches visual order even after transforms; focus never
      lands on offscreen hidden content; focused elements are scrolled into view.
- [ ] Lenis: nested scrollers opted out; overlays stop/start correctly; native
      anchor/focus behavior still works; cleanup on route change.
- [ ] `markers` removed; ScrollTrigger/Lenis destroyed on unmount; no double
      init in SPAs.
- [ ] Reduced motion: no smooth scroll, pinning, parallax, marquee, or reveal
      animation; all content visible instantly.
- [ ] 60fps on mid-tier mobile; no long tasks; canvas pauses offscreen.
- [ ] Works with JS disabled for static content (reveals show content).

Related: `references/motion-cookbook.md`, `research/gsap-scrolltrigger.md`,
`research/lenis.md`, `research/showcase/lenis-showcase.md`,
`research/motion.md`.
