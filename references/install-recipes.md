# Install Recipes & Library Selection

This repo's own `design-system/` requires **no install** — plain CSS + vanilla JS.
Third-party libraries below are optional accelerators. Choose by project
stack and need; **one motion system per project**.

> **Environment note:** this repo workspace has no Node/npm/bun/git on PATH, so
> these commands are for projects where Node is available (or the user's other
> repos). Do not try to run them here unless the user asks and tooling exists.
> Always check the library's current docs for version-specific commands and
> licenses — pricing/access can change.

---

## 0. Decision tree

1. **Static HTML/CSS/JS, minimal motion** → nothing to install. Use
   `design-system/` (`tokens.css`, `base.css`, `components.css`, `motion.js`).
2. **React design system, accessible primitives** → HeroUI (React Aria) or
   shadcn-style copy-owned registries (Cult UI, React Bits, Aceternity).
3. **React + rich UI motion only** → `motion` (Motion for React).
4. **Complex scroll scenes / agency showcases / React** → `gsap` +
   `@gsap/ScrollTrigger`; optionally `lenis`.
5. **Framework-agnostic lightweight JS animation** → `animejs` v4.
6. **Simple list/layout transitions** → `@formkit/auto-animate`.
7. **3D scene/product** → `three` + `@react-three/fiber` + optionally
   `@react-three/drei`.
8. **Shader gradients/aurora/noise/cursor trails** → Shaders (`shaders/react`)
   or Vanta for quick three.js backgrounds.
9. **Marketing blocks** → Cult UI / Kokonut UI Pro / Aceternity / React Bits
   registries (copy-owned) or build from `design-system/` patterns.

---

## 1. Copy-owned shadcn registries

These copy component source into your repo; you own and adapt the code. Requires
a shadcn-initialized project (React/Next + Tailwind typically).

### Cult UI
```bash
npx shadcn@latest add @cult-ui/<component-name>
```
- Docs: https://cult-ui.com/docs · Registry/names from category pages.
- Built on Motion + Base UI primitives; theme via tokens/CSS variables.
- Strong for: prompt composer, halo interactive surfaces, textured buttons/cards,
  AI poll/vote widgets, ambient shader-like backgrounds, sticky feature sections.
- Caveats: Motion peer dependency; adapt accent/halo tokens to your system; some
  components are demo-heavy — strip unused features.

### React Bits
```bash
# Flavor suffix: JS|TS then CSS|TW
npx shadcn@latest add @react-bits/SplitText-TS-TW
# or via jsrepo
npx jsrepo@latest add https://reactbits.dev/r/SplitText-TS-TW
```
- Registry mapping for MCP/shadcn:
  `{ "registries": { "@react-bits": "https://reactbits.dev/r/{name}.json" } }`
- Docs: https://reactbits.dev/get-started/installation · Catalog:
  https://reactbits.dev/get-started/index
- 220+ free components: Text Animations 33, Animations 39, Components 48,
  Micro 34, Backgrounds 67 (counts from repo README at research time).
- License: MIT + Commons Clause. Pro tier adds blocks/templates/Agent Kit.
- Caveats: many backgrounds use Three.js/OGL/shaders — check bundle weight and
  WebGL fallbacks; pick one hero effect, not five.

### Aceternity UI
- Install via shadcn CLI or have an AI agent add from docs; each component page
  provides code/dependencies. Pro has templates/blocks/pages.
- Docs: https://ui.aceternity.com/components
- Strong for: hero backgrounds (aurora, meteors, sparkles, liquid glass, cloud
  shader), scroll/parallax scenes, cards, animated text, cursor effects.
- Caveats: free components vary in dependencies (Motion + Tailwind); effects
  are demo-first — tune to theme, add reduced-motion/static fallbacks. Pro is
  paid.

### Kokonut UI Pro
- Component/section library: 253 items (137 components, 116 sections) at
  research time; strong AI agents/chat, charts, heroes, pricing.
- Docs: https://kokonutui.pro/docs/components · Agent notes:
  https://kokonutui.pro/docs/agents
- Access/adoption model: follow site docs (free + Pro tiers / templates).
  Check license before shipping Pro components.
- Caveats: design language is polished but recognizable; recolor/reshape to
  your direction; avoid shipping default demo chrome.

### Bklit UI
- Composable React chart components (26 types) for shadcn/ui; docs:
  https://bklit.com/docs/components/<slug>.
- Add per component following each doc page (shadcn-style registry/CLI where
  listed). Recharts/visx-like rendering with Motion/spring animations — check
  current dependencies.
- Caveats: confirm chart is appropriate for the data question; always add
  legend/title/table alternative; limit simultaneous animated charts.

---

## 2. HeroUI
- Full accessible React component library (React Aria based), free core +
  paid Pro; free and Pro share theme/tokens/API.
- Docs: https://heroui.com/en/docs/react/components
- Typical setup (verify version in current install docs):
  ```bash
  npm install @heroui/react framer-motion   # HeroUI v2 style
  ```
  Wrap app in `HeroUIProvider`; configure Tailwind content/plugin per docs.
  Newer major versions may change package name/setup — follow the current
  installation page.
- Strong for: complete accessible core (buttons, fields, overlays, collections,
  date/time, color pickers) + Pro (navbar, sidebar, command palette, data grid,
  kanban, timeline, charts) + AI components.
- Caveats: Pro is paid; use core primitives instead of recreating accessible
  widgets; restyle with theme tokens rather than overriding classes ad hoc.

---

## 3. Motion (Framer Motion)
```bash
npm install motion
```
```tsx
import { motion, AnimatePresence, useScroll, useTransform } from "motion/react"
```
- Docs: https://motion.dev/docs
- Use for React UI: layout animations, gestures, scroll-linked effects,
  `AnimatePresence` exits, springs, staggers. Also vanilla `animate()`/`scroll()`
  and Vue/Svelte adapters.
- AI Kit: official Motion skill/MCP/context, 580+ examples, Performance Doctor
  (analyze MotionScore / unused animations), CSS spring generation.
- Caveats: import only needed APIs; use `LazyMotion`/`m` for bundle size in
  large apps; keep reduced motion (`useReducedMotion`) paths.

---

## 4. GSAP + ScrollTrigger
```bash
npm install gsap
```
```js
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
```
- Docs: https://gsap.com/docs/v3/Installation/ · ScrollTrigger:
  https://gsap.com/docs/v3/Plugins/ScrollTrigger/
- As of docs revision (v3.15) all plugins are free including formerly Club
  plugins; check license terms for your use.
- Use for complex timelines, scrub/pin/snap scroll scenes, SVG, text splitting
  helpers. `ScrollTrigger.batch` for grouped reveals; `gsap.matchMedia()` for
  responsive/reduced-motion variants.
- Caveats: pin a child, not the pinned element; avoid animating layout
  properties; clean up `ScrollTrigger.kill()`/use `useGSAP()` in React; markers
  only in dev.

---

## 5. Anime.js v4
```bash
npm install animejs
```
```js
import { animate, createTimeline, stagger, splitText, createScope } from 'animejs';
```
- Docs: https://animejs.com/documentation
- Current v4 API (not v3!): `animate()`, `createTimeline()`, `stagger()`,
  `splitText()`, `createScope()`, `onScroll`, `createDraggable`, `createSpring`,
  WAAPI build via `animejs/waapi` (≈4.7 KB vs full ≈13.6 KB).
- Use for framework-agnostic JS motion, stagger/timeline work, text splitting,
  SVG line drawing, scroll-synced animations without React.
- Caveats: older examples online use v3 (`anime({...})` / `timeline()`), don't
  mix; splitText requires accessible options for headings; test reduced motion
  manually (`engine.pause`/media check).

---

## 6. Lenis
```bash
npm install lenis
```
```js
import Lenis from 'lenis';
const lenis = new Lenis({ autoRaf: true, duration: 1.1, anchors: true });
```
- Repo: https://github.com/darkroomengineering/lenis · Docs: https://lenis.dev
- Use on long-form/editorial/showcase pages where inertial scrolling fits the
  brand. Respect `prefers-reduced-motion` (default `respectReducedMotion: true`
  disables smoothing); mark nested scroll areas `data-lenis-prevent`.
- GSAP bridge:
  ```js
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
  ```
  With `autoRaf: false` drive via GSAP ticker only (don't double rAF).
- Caveats: don't combine with CSS `scroll-behavior: smooth`; test keyboard
  anchors/focus; never on short forms/dashboards; not a substitute for fixing
  layout.

---

## 7. AutoAnimate
```bash
npm install @formkit/auto-animate
```
```tsx
import { useAutoAnimate } from '@formkit/auto-animate/react';
const [parent] = useAutoAnimate();
return <ul ref={parent}>{items.map(...)}</ul>;
```
```js
import autoAnimate from '@formkit/auto-animate';
autoAnimate(parentElement, options /* duration, easing, plugins */);
```
- Docs: https://auto-animate.formkit.com · Repo:
  https://github.com/formkit/auto-animate
- Zero-config add/remove/reorder transitions for React/Vue/Svelte/Solid/
  Angular/JS. Supports plugins for custom animation behavior (e.g. scale).
- Caveats: use on lists/grids where enter/leave/move transitions help; avoid
  on large virtualized lists; honor reduced motion (set duration 0) or disable.

---

## 8. Shaders (WebGPU)
- Desktop app + agent workflow for authoring interactive WebGPU shader effects.
  MCP server: `npx shaders mcp` or `https://shaders.com/mcp`.
- React import:
  ```jsx
  import { Shader, LinearGradient, CursorTrail } from 'shaders/react';
  ```
  Vue/Svelte/Solid/JS use `createShader`. Layer stack order: first = bottom,
  last = top; generators vs filters; custom WGSL supported. SSR is client-only;
  render a fallback when WebGPU unavailable.
- Docs: https://shaders.com/docs · Agent skill:
  https://shaders.com/docs/guide/agent-skill · Composition:
  https://shaders.com/docs/guide/composing-effects · Performance:
  https://shaders.com/docs/guide/performance
- 201 components: Blurs 9, Shapes 16, Stylize 31, Fills 55, Transitions 13,
  Distortions 22, Interactive 16, Adjustments 14, Shape Effects 24, Utilities 1.
- Use for hero backgrounds (aurora/mesh/grain/dot grid), materials, cursor
  effects, image/video treatments, transitions. Don't use for static images,
  full 3D scenes, charts, or non-WebGPU-critical content. Respect 16.67 ms frame
  budget; offscreen shader pauses ~1 fps automatically.

---

## 9. Vanta.js
```bash
npm install vanta three   # p5 alternative for some effects
```
```js
import * as THREE from 'three';
import BIRDS from 'vanta/dist/vanta.birds.min';
const effect = BIRDS({ el: '#hero-bg', THREE, mouseControls: true });
// later: effect.setOptions({ color: 0xff88cc }); effect.resize(); effect.destroy();
```
- Site: https://www.vantajs.com · Repo: https://github.com/tengbao/vanta
- 14 effects: birds, cells, clouds, clouds2, dots, fog, globe, halo, net, rings,
  ripple, topology, trunk, waves. ~120 KB min+gzip including three.js.
- Caveats: old but simple; limited art direction (better for ambient Net/Wave/
  Fog/Halo backgrounds than bespoke hero art); control color/params; destroy on
  unmount/resize; disable mouse/touch controls if they conflict with scroll;
  provide static fallback and reduced-motion pause.

---

## 10. React Three Fiber
```bash
npm install three @react-three/fiber @react-three/drei
```
```jsx
import { Canvas, useFrame } from '@react-three/fiber';
<Canvas><mesh><boxGeometry /><meshStandardMaterial color="orange" /></mesh></Canvas>
```
- Docs: https://r3f.docs.pmnd.rs/getting-started/introduction · v9 pairs with
  React 19, v8 with React 18; v10 alpha adds WebGPU.
- Ecosystem: drei (helpers), postprocessing, gltfjsx, rapier/cannon physics,
  drei accessibility helpers. Next.js: add `'three'` to `transpilePackages`.
- Use only when real 3D adds value: product configurator, spatial story, hero
  centerpiece with interaction. Load lazy, provide poster/fallback, `Suspense`
  for assets, cap DPR (`dpr={[1, 1.5]}`), pause offscreen (`frameloop="demand"`
  for static), dispose on unmount.

---

## 11. AI/Agent skills & references (install-free)
- `freshclaudedesignskills` (MIT): 22 skills/27 plugins as Claude Code plugin
  marketplace — read/copy relevant `SKILL.md` patterns into OpenCode skills;
  older examples use old Anime.js/GSAP APIs, verify before reuse.
- React Bits / Motion / Shaders / Cult UI docs have agent/MCP integration docs;
  use them to fetch correct, current component source when working in a
  Node-capable project.
- This repo's `.opencode/skills` already bundles the distilled guidance for
  OpenCode — prefer it first; use upstream MCPs only to fetch live component
  code.

---

## 12. License quick notes (verify before commercial use)
| Project | Model |
| --- | --- |
| Refero | Research/reference SaaS; public API used for catalog study; respect ToS |
| Shaders | Desktop app/product; effects/components via site license — verify |
| Kokonut UI Pro | Free + Pro; check component/template licensing |
| Bklit UI | Open-source repo (shadcn pattern) — check repo license |
| HeroUI | MIT core + paid Pro; check Pro terms |
| Cult UI | Open-source registry; check repo/license |
| Motion | Open-source (MIT-style) + optional paid Motion+ features |
| React Bits | MIT + Commons Clause; Pro paid |
| Fragments UI | Open-source package — check repo license |
| Aceternity UI | Free components + paid Pro |
| freshclaudedesignskills | MIT |
| Anime.js | MIT |
| GSAP | Free incl. plugins as of v3.15 docs; check standard "no charge" license |
| React Three Fiber / drei / three.js | MIT |
| Vanta | MIT |
| AutoAnimate | MIT |
| Lenis | MIT |
