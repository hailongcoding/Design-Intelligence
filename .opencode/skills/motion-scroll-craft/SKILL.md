---
name: motion-scroll-craft
description: Use when adding or reviewing animation, interaction, scroll behavior, parallax, scroll-driven storytelling, page transitions, animated lists, micro-interactions, 3D scenes, or shader backgrounds. Covers when to animate, which library or native API to use (CSS, Motion, GSAP ScrollTrigger, Anime.js v4, Lenis, AutoAnimate, React Three Fiber, Shaders, Vanta), reduced-motion fallbacks and performance budgets.
---

# Motion, Scroll & Shader Craft

Motion is **communication**, not decoration. Before choosing a library, decide
the job the motion performs. If it has no job, delete it.

## 1. Name the job

| Job | Typical pattern | Default tool |
| --- | --- | --- |
| **Orient** — show where something came from or went | enter/exit, shared element, panel slide, expand from trigger | CSS transitions / Motion / Anime.js |
| **Explain** — show how a process or system works | stepped scroll scene, animated diagram, timeline | GSAP ScrollTrigger or CSS scroll-driven animations |
| **Confirm** — reassure the user something happened | button press, check, toast, copy feedback, success pulse | CSS only |
| **Focus** — direct attention to the next action | subtle highlight, entrance stagger (short), cursor/spotlight | CSS + minimal JS |
| **Delight** — brand moment, signature hero | shader background, kinetic type, 3D object, cursor trail | Shaders / R3F / Vanta, used once |
| **Maintain context** — keep lists/feeds stable | FLIP reordering, add/remove transitions | AutoAnimate or CSS view transitions |

Write the job in one sentence: *"Cards rise 16px and fade as they enter so
users notice each feature without waiting for it."* If you cannot, do not
animate it.

## 2. Start with the free layers

1. **CSS transitions** for buttons, links, cards, inputs, nav states. Use the
   duration and easing tokens in `design-system/tokens.css`; never hard-code
   `0.3s ease`.
2. **CSS keyframes** for loading, carets, pulses, marquees. `design-system/components.css`
   already ships these (`.stream-caret`, `.thinking__dots`, `.status-dot--live`).
3. **IntersectionObserver reveals** — `design-system/motion.js` provides
   `[data-reveal]`, `[data-stagger]`, header state, reading progress, counters,
   copy buttons and tabs with zero dependencies and a reduced-motion path.
4. **CSS scroll-driven animations** (`animation-timeline: view()` /
   `scroll()`) for progressive enhancement only; content must remain visible
   where unsupported or when motion is reduced.
5. **View Transitions API** for same-document state changes (list → grid,
   card → detail) with graceful fallback.

Only then add a library. One motion library per project, chosen by need.

## 3. Choosing a library

Read `references/install-recipes.md` for install snippets and licenses before
adding a dependency. Verify the API against the linked docs — examples in
third-party skill repositories are sometimes for older major versions.

| You need | Use | Notes |
| --- | --- | --- |
| React/JS springs, gestures, layout animations, `AnimatePresence`, scroll hooks | **Motion** (v15.x, `motion/react` / `motion`) | `useScroll`, `useSpring`, `layout`, `whileInView`; official AI kit + Performance Doctor (580+ examples) |
| Timeline sequencing, pinning, scrub, scroll-triggered scenes | **GSAP + ScrollTrigger** (v3.15; all plugins free) | `gsap.registerPlugin(ScrollTrigger)`; never animate the pinned element itself; `matches()` for responsive; clean up on unmount |
| Lightweight modern JS animation engine, staggering, text splitting | **Anime.js v4** (`animejs`) | Named imports: `animate`, `createTimeline`, `stagger`, `splitText`, `onScroll`, `createScope`; v4 API differs from v3 |
| Smooth scrolling, scroll normalization with GSAP/Motion | **Lenis** (`lenis`) | `autoRaf` option; respect reduced motion; do not fight native scroll; `data-lenis-prevent` for nested panes |
| Add/remove/reorder list animation with almost no code | **AutoAnimate** (`@formkit/auto-animate`) | One-line drop-in for React/Vue/Svelte/Solid/Angular/JS; plugins for custom behavior |
| Declarative 3D in React | **React Three Fiber** (`@react-three/fiber`) + `@react-three/drei` | v9 pairs with React 19, v8 with React 18; v10 alpha adds WebGPU |
| Interactive WebGPU shader effects with minimal GLSL | **Shaders** (`shaders/react`, `shaders`) | Layer stack (first = bottom), generators vs filters, cursor/interactive layers, SSR client-only, pause offscreen, transparent fallback |
| Quick classic WebGL background (waves, fog, net, cells…) | **Vanta** (`vanta`) | 14 effects; includes three.js or p5.js (~120 KB min+gzip); React hook must call `effect.destroy()` |
| Copy-owned animated components (buttons, text, backgrounds, micro-interactions) | **React Bits / Aceternity UI / Cult UI** | shadcn-style registries; adapt tokens, states, licenses; avoid stacking multiple conflicting libraries |

Full details: `research/motion.md`, `research/gsap-scrolltrigger.md`,
`research/animejs.md`, `research/lenis.md`, `research/auto-animate.md`,
`research/react-three-fiber.md`, `research/shaders.md`, `research/vanta.md`,
`research/react-bits.md`, `research/aceternity-ui.md`, `research/cult-ui.md`.

## 4. Timing and easing

Use tokens — do not invent per-component timings.

| Token | Value | Use for |
| --- | --- | --- |
| `--duration-instant` | 80ms | press/release, checkbox tick |
| `--duration-fast` | 140ms | hover, focus ring, small color changes |
| `--duration-base` | 220ms | card lift, dropdown, popover |
| `--duration-slow` | 360ms | larger panels, drawers, tabs |
| `--duration-slower` | 600ms | scroll reveals (single element) |
| `--duration-scene` | 900ms | hero sequence, signature moment (max) |

- **Easing:** interactions use `--ease-out`; elements that leave use `--ease-in`
  or `--ease-in-out`; playful micro-feedback may use `--ease-spring` sparingly;
  large hero transformations use calm ease-in-out, not bounce.
- **Stagger:** 40–80ms per item (`--stagger-step` 70ms), cap total ≤ 500ms, max
  ~8 items. Never stagger long lists item-by-item.
- **Distance:** small (0.75–1.5rem for reveals). Huge fly-ins feel slow and
  break at 200% zoom.
- **Durations by object:** small elements move faster than large scenes; same
  duration for everything feels mechanical.
- **Continuous/decorative animation** should be slow (≥6–20s cycles), low
  contrast, and pausable.

## 5. Motion choreography

- **Enter:** fade + short translate, one clear direction (up for content below,
  down for menus, from trigger for popovers). Never spin/slide everything.
- **Exit:** faster than enter (≈70%), no stagger. Users are done with it.
- **Shared element / layout:** animate position/size with transforms or
  FLIP; keep border radius and content aligned during the move.
- **Reduced motion is a designed state, not a kill switch:** replace travel with
  instant state changes or short fades (≤100ms), keep loading indicators visible
  (use a static spinner or text), never leave content hidden.
- **Scroll-linked** effects must be driven by progress with a `fromTo` or
  scoped mapping; behavior at top/bottom must be intentional; never block
  scrolling or lock scroll position for decoration.

## 6. Scroll craft (summary — full guide in `references/scroll-patterns.md`)

- **Scroll reveals:** IntersectionObserver once, 16–32px translation, 400–600ms,
  no duration scaling with scroll speed. Use `data-reveal` / `.reveal`.
- **Sticky storytelling:** two-column sticky media + scrolling steps, or pinned
  section with scrubbed timeline. One pinned moment per page is usually enough.
- **Parallax:** subtle (≤15% offset), use for depth in hero/media only; disable
  on touch if it causes jitter; always respect reduced motion.
- **Horizontal scroll sections:** transform `xPercent` inside a pinned container
  (GSAP); provide keyboard/native scroll equivalent; never trap users without
  visible progress.
- **Progress indicators:** reading bar, section dots, numbered index. Do not
  animate a fake progress bar that does not reflect real progress.
- **Avoid:** scroll-jacking, massive Lenis duration coupled with scroll-trigger
  scenes that break, revealing content only after JS, scroll listeners that
  force layout, scroll-dependent content with no fallback.
- **Lenis + GSAP recipe:** `lenis.on('scroll', ScrollTrigger.update)`;
  drive `lenis.raf(time * 1000)` from `gsap.ticker` with `autoRaf: false`;
  do not also pass `autoRaf: true`. `DesignMotion.initLenis(lenis)` in
  `design-system/motion.js` is a rAF/progress bridge for pages without GSAP —
  it does not register ScrollTrigger.
- **Scroll-driven CSS** example:
  ```css
  @supports (animation-timeline: view()) {
    @media (prefers-reduced-motion: no-preference) {
      .fade-in { animation: fade-in linear both; animation-timeline: view(); animation-range: entry 10% cover 30%; }
    }
  }
  ```
  Content must be visible without the animation.

## 7. Shader, 3D and background effects

Before writing one, ask: does the concept need it, or would type, grid, and
color do better? Backgrounds are **one layer under content**: never let an
effect reduce text contrast or compete with the message.

- **Shaders.com** is the fastest route to a bespoke WebGPU hero (aurora, mesh
  gradient, grain, halftone, liquid metal, cursor trails, distortion). Layer
  order in `shaders/react`: first layer bottom, last top. Use offscreen pause,
  a 16.67ms/frame budget mindset, transparent/filter fallbacks, and client-only
  rendering. Effects catalogue and recipes: `references/shader-backgrounds.md`.
- **Vanta** suits classic stylized backgrounds (waves, fog, clouds, net,
  birds, halo) with brand-color parameters. Load three.js/p5.js explicitly;
  destroy on unmount; watch mobile fill-rate.
- **React Three Fiber** is for real 3D scenes (product model, interactive
  object, spatial hero). Load lazily, use `Suspense`, `useFrame` sparingly,
  `frameloop="demand"` for static scenes, dispose geometries/materials, and
  preload/optimize GLTF. Do not use it for flat decoration.
- **Canvas/WebGL budgets:** one persistent WebGL canvas max on a page; pause
  when offscreen or tab hidden; cap DPR (≤ 2); no post-processing stacks on
  low-end devices; honor `prefers-reduced-motion` by freezing/removing motion
  while keeping a static poster. Always provide a `background-color` or CSS
  gradient poster so users without WebGPU/WebGL still get the design.

## 8. Verification checklist

- [ ] Each animation names its job; nothing decorative outranks content.
- [ ] Timing/easing comes from tokens; consistent hierarchy (fast UI, slower scene).
- [ ] Content is visible if JS fails or observers never fire; no `opacity:0` trap.
- [ ] Reduced-motion mode checked (OS setting) and verified in browser.
- [ ] No layout shift (CLS) from fonts, images, or reveal transforms (use transform/opacity only).
- [ ] Scroll interactions don't hijack, don't trap keyboard users, and still work with fast wheel/keyboard scrolling.
- [ ] `transform`/`opacity` preferred; no animating `width`, `height`, `top`, `left`, `margin` in loops.
- [ ] Continuous animations pause offscreen/hidden; event listeners and RAF loops cleaned up on unmount.
- [ ] No console errors; mobile + 200% zoom checked; touch scrolling works.
- [ ] Only one motion approach per interaction; libraries loaded lazily and justified.
- [ ] Caption no motion-dependent text; aria-live only where content changes meaningfully.
