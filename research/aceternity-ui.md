# Aceternity UI — Motion-Heavy Copy-Owned React Components

Tab: `https://ui.aceternity.com/components`. Research date: 2026-12-25.

Aceternity UI is a large library of **React/Next.js + Tailwind + Motion
components** distributed through the shadcn CLI or copied by an AI agent. Its
identity is spectacle: parallax scroll scenes, scroll-linked reveals, glowing
backgrounds, 3D cards and pointer-driven interactions. The free library is
already enormous; a Pro tier adds templates, blocks and pages.

## Snapshot

| | |
| --- | --- |
| URL | `https://ui.aceternity.com/components` |
| Stack | React, Next.js, Tailwind CSS, Motion (`motion/react`) |
| Distribution | shadcn CLI / copy-owned source; components can also be installed by an AI agent |
| Tiers | Free components + Pro (17 templates, 184 blocks, 5 pages as observed) |
| License | Free components are copy-owned under the project's permissive license; Pro content requires a Pro license. Verify per item. |
| Best for | One memorable interaction, hero/scroll scene, loader, background or card treatment |

## What's in the library

Free component groups on the components page:

- **3D / Parallax / Scroll** — Parallax Scroll, Sticky Scroll Reveal, Macbook
  Scroll, Container Scroll Animation, Hero Parallax, Tracing Beam, Timeline.
- **Text Components** — animated headings, reveals, count-ups, typewriters.
- **Buttons**, **Loaders**, **Navigation**, **Inputs**, **Overlays**.
- **Carousels & Sliders**, **Layout**, **Data & Visualization**.
- **Cards** — spotlight, 3D, glowing-border and similar treatments.
- **Cursor & Pointer** — pointer followers and trail effects.
- **Backgrounds & Effects** — Raindrop Shader, Webcam Pixel Grid, Liquid Glass,
  Background Cubes Grid, Cloud Shader, Chromatic Image, Dotted Glow, Ripple,
  Sparkles, Aurora, Meteors, Vortex and more.
- **Interactions** — Imagine Dock, Voice Orb, Preview Slider, Burn Carousel,
  Liquid Carousel, Pixel Prompt Button, Direction Aware Selection, Image Wave,
  Fluid Notch, Matrix Trail, Speed Counter, Gooey Waitlist, Compare Slider,
  Infinite Card Grid, Grid Zoom Image, Gravity Trail, Disintegrating Gallery,
  Image Particles.

## Patterns worth stealing

### Interaction and layout ideas

1. **Scroll scenes as named, reusable recipes.** "Sticky Scroll Reveal",
   "Container Scroll Animation", "Macbook Scroll" and "Tracing Beam" each
   solve one scroll-story beat. Name motion patterns by what they do (our
   `references/scroll-patterns.md` uses the same naming logic) and keep them
   to one focal scene per page.
2. **A "Cursor & Pointer" family.** Pointer effects deserve their own category
   and their own budget rules: never hide the native cursor, never block
   clicks, disable on touch and reduced motion.
3. **Interaction as a product-surface category.** Imagine Dock, Voice Orb and
   Pixel Prompt Button show that inputs can be memorable without breaking
   semantics — build them as enhanced versions of real controls, not
   click-only `<div>`s.
4. **Every component is a demo first.** Preview pages show the effect running
   at full fidelity; copy the "see it, then own it" docs flow (our
   `references/component-page-blueprint.md` preview-then-code layout).
5. **Pro is blocks + pages + templates** rather than paywalled primitives —
   the free library stays genuinely useful.

### Agent experience

- Components can be installed by prompting an AI agent ("install via AI
  agent" is an advertised path), alongside the shadcn CLI. The lesson: make
  the registry entries self-describing so an agent can fetch one item without
  reading the whole site.
- Each component page documents the dependency (`motion`, `tailwind`) and the
  exact file(s) it drops in — the minimal recipe an agent needs.

## API / commands that matter

- Install via shadcn CLI (registry item per component) or copy from the
  component page's code panel.
- Motion is imported from `motion/react` (`motion`, `useScroll`,
  `useTransform`, `AnimatePresence`); see `research/motion.md`.
- Scroll components assume a scrollable document (not a locked container) and
  should be wrapped in reduced-motion checks; skip GSAP/Lenis unless the
  project already uses them.

## Use it / don't use it for

**Use it for:** a single hero or scroll moment that needs to feel premium,
loaders, animated input/button treatments, cursor micro-interactions,
occasion backgrounds.

**Don't use it for:** stacking three or more scroll effects on one page,
accessibility-critical controls without rebuilding semantics, low-end mobile
audiences without a static fallback, copying Pro assets without a license.

## Related repo files

- `references/motion-cookbook.md`, `references/scroll-patterns.md`
- `references/shader-backgrounds.md`, `references/install-recipes.md`
- `research/motion.md`, `research/react-bits.md`, `research/cult-ui.md`

## Sources

- `https://ui.aceternity.com/components` — component catalogue and groups
- `https://ui.aceternity.com` — Pro tiers (templates, blocks, pages) as
  observed 2026-12-25
