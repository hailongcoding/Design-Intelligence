# Motion — Production Animation Library + AI Kit

Tab: `https://motion.dev/docs`. Research date: 2026-12-25.

Motion (the successor to Framer Motion) is the default animation layer for React
interfaces and is now multi-framework (JS, React, Vue, Svelte, plus Three.js and
`vgpu`). It provides springs, gestures, layout animations, presence
(`AnimatePresence`) and scroll-linked effects through a small declarative API.
Around the library it has built an **AI Kit**: a skill, MCP/context docs, 580+
examples and a "Performance Doctor" that scores animation code.

## Snapshot

| | |
| --- | --- |
| URL | `https://motion.dev/docs` |
| Version observed | **v15.0.1** (verify current version before installing) |
| Platforms | React, vanilla JS, Vue, Svelte, Three.js, `vgpu` |
| Packages | `motion` (vanilla/universal) and `motion/react` (React) |
| AI Kit | Official Motion skill + MCP/context, 580+ examples, Performance Doctor (`MotionScore`), CSS spring generator, transition editor |
| Studio tools | Motion Studio, CSS Studio |
| License | MIT for the open-source library; Motion Plus / paid studio features have separate commercial terms |

## Core API surface (React shown; vanilla equivalents exist)

```jsx
import { motion, AnimatePresence, useScroll, useSpring, useTransform } from "motion/react"

// Gesture + spring
<motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
  transition={{ type: "spring", stiffness: 400, damping: 30 }} />

// Mount/unmount
<AnimatePresence>{isOpen && <motion.div exit={{ opacity: 0 }} />}</AnimatePresence>

// Scroll-linked
const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
const y = useTransform(scrollYProgress, [0, 1], [40, 0])

// Shared layout
<motion.li layoutId="card-3" />

// Orchestration
import { stagger } from "motion/react"
```

Vanilla: `import { animate, scroll, inView, stagger } from "motion"`.

Capabilities to know by name:

- **Springs and tween transitions** — physics-based motion with
  `stiffness`, `damping`, `mass`, `bounce`, `duration`.
- **Layout animations** — `layout` and `layoutId` animate between DOM states
  (including shared-element transitions between views).
- **Presence** — `AnimatePresence` keeps exiting elements alive until their
  exit animation finishes.
- **Gestures** — `whileHover`, `whileTap`, `whileFocus`, `whileInView`,
  `drag`.
- **Scroll** — `useScroll`, `useTransform`, `useSpring`, `useMotionValueEvent`,
  `scroll()`; scroll-linked and scroll-triggered effects without a separate
  library.
- **Orchestration** — `stagger`, `delay`, variants propagated from parent to
  children.
- **Accessibility** — `useReducedMotion()`; Motion respects reduced motion for
  transform/layout animations when configured.

## AI Kit (what to copy for agent workflows)

- **Skill + MCP/context** that feed the agent Motion's own API guidance and
  example library (580+ premium examples) so generated motion is idiomatic
  instead of guessed.
- **Performance Doctor**: analyses code/runtime and produces a `MotionScore`
  with concrete fixes. The idea worth taking: motion needs a measurable
  performance review, not just taste.
- **CSS spring generator / transition editor**: converts a spring
  configuration into CSS `linear()` easing so the same motion works without
  JS.

## Patterns worth stealing

1. **Animate state, not mount.** Use `AnimatePresence` + layout animations for
   filters, modals, tabs and list reorder; the user sees what changed and
   where it came from.
2. **Springs for interactive feedback, tweens for choreography.** Hover/tap
   and drag use springs; entrances and multi-step sequences use tweened
   duration + easing from tokens (`design-system/tokens.css` motion tokens).
3. **Scroll-linked ≠ scroll-jacked.** `useScroll` drives a visual property
   (progress line, parallax offset within bounds) while the page scrolls
   natively. Never bind scroll position to reading progress that hides content.
4. **One `layoutId` can carry a card from grid to detail** — shared-element
   transitions without a router-level view transition API. Keep it for one
   focal element, not every card.
5. **Variants as a design system.** Define motion variants once and pass them
   via parent; children inherit (stagger, fade-up, scale-in). Our
   `DesignMotion` helpers cover the dependency-free subset; reach for Motion
   when layout/presence/gesture physics is needed.

## Use it / don't use it for

**Use for:** any interactive React interface needing layout animations,
presence, drag/gesture feedback, spring physics or scroll-linked effects. Also
use its AI Kit as the reference model for agent-readable animation docs.

**Don't use for:** replacing CSS transitions on trivial hover color changes
(use CSS); animating large lists without virtualization; hours of motion on
content pages where a reveal is enough. Always provide reduced-motion and avoid
`layout` animations on large, frequently changing lists.

## Related repo files

- `references/motion-cookbook.md` — timing tokens, CSS recipes and when to
  choose Motion vs GSAP vs Anime.js.
- `references/scroll-patterns.md`, `references/accessibility-performance.md`.
- `design-system/motion.js` — dependency-free helpers for the static stack.

## Sources

- `https://motion.dev/docs` — platform docs (React, JS, Vue, Svelte, Three.js,
  vgpu) and version (v15.0.1 observed 2026-12-25)
- Motion AI Kit / skill / MCP and Performance Doctor material on motion.dev
