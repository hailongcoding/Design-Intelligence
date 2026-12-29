# Shader & 3D Backgrounds

When typography, grids and colour cannot carry the idea, a single procedural
background can. The bar: **does it explain the product or set a precise mood?**
If it is interchangeable with any other startup's hero, drop it.

Sources: `research/shaders.md` (Shaders WebGPU effect library, 201 components),
`research/vanta.md` (14 WebGL backgrounds), `research/react-three-fiber.md`
(real 3D scenes), `research/react-bits.md` and `research/aceternity-ui.md`
(prebuilt effect components).

---

## 1. Choose the right layer

| Need | Tool | Cost / notes |
| --- | --- | --- |
| CSS gradient, dot/grid pattern, grain with SVG noise | **CSS/SVG** | Free; works everywhere; try this first |
| Animated aurora, mesh gradient, grain, halftone, glass, cursor ripples, distortion, page transitions | **Shaders** (`shaders/react` / framework wrappers) | WebGPU app/effect library; client-only; graceful fallback needed |
| Quick classic background (waves, fog, net, cells, birds, halo, rings) | **Vanta** | Three.js/p5 dependency, ~120KB min+gzip; 14 effects |
| Real 3D scene (product model, spatial hero, interactive object) | **React Three Fiber** (+ drei) | Highest cost; GLTF, lighting, camera, disposal |
| Prebuilt decorative components (aurora, meteors, sparkles, particles) | **React Bits / Aceternity UI / Cult UI** | Copy-owned; inspect dependencies, adapt palette, reduce motion |
| Anything static | CSS/image | A shader for a static visual is waste |

---

## 2. Art direction first

A shader should express the direction's thesis, not "add tech".

- **Premium/editorial dark:** deep tinted base (#0a0b0d), slow aurora or soft
  grain, restrained luminous accent, sparse geometry. Avoid rainbow neon.
- **Warm/friendly:** cream/terracotta gradient mesh with soft noise or halftone
  dot pattern at low contrast; slow movement.
- **Developer/technical:** mono grid, scanlines, dot matrix, subtle noise,
  cursor-following ripple; accent used as signal, not ambient rainbow.
- **Hardware/product:** real product render (R3F or video) on a clean stage;
  background barely moves, strong rim light and studio reflections.
- **Playful/experimental:** liquid metal, chrome, cursor trails, bold warped
  type; restrict to one hero moment so content stays legible.

Palette: 2–3 neighbouring hues + neutral; large flat areas stay low saturation;
reserve the accent for one element. Content sits **above** the effect, on a
solid/semi-opaque scrim (or the shader stays under 20% luminance behind copy).

---

## 3. Shaders (shaders.com)

The desktop app is for authoring interactive WebGPU effects with coding agents;
MCP is available at `npx shaders mcp` / `https://shaders.com/mcp`. JS imports
come from `shaders/react` (`Shader`, `LinearGradient`, `CursorTrail`, etc.) and
framework wrappers exist for Vue, Svelte, Solid and plain JS (`createShader`).
Docs: <https://shaders.com/docs>, composition:
<https://shaders.com/docs/guide/composing-effects>, performance:
<https://shaders.com/docs/guide/performance>, agent skill:
<https://shaders.com/docs/guide/agent-skill>.

### Component library snapshot (201 components)

| Category | Count | Examples / use |
| --- | ---: | --- |
| Fills | 55 | LinearGradient, MeshGradient, Aurora, solid/image fills, PerlinNoise |
| Stylize | 31 | Halftone, Dither, FilmGrain, Neon, chromatic looks |
| Shape Effects | 24 | Chrome, LiquidMetal, Glass-like treatments on shapes |
| Distortions | 22 | GridDistortion, liquid/smoke warps |
| Interactive | 16 | CursorTrail, CursorRipples, pointer-reactive effects |
| Shapes | 16 | Geometric forms |
| Adjustments | 14 | Color/blur/contrast style post-processing |
| Transitions | 13 | LiquidWipe, LinearWipe, PagePeel-style transitions |
| Blurs | 9 | Frosted/soften layers |
| Utilities | 1 | Helpers |

Exact names/props evolve; consult `llms.txt`/docs before coding. 

### Layer mental model

- Layers are stacked like Figma: **first child = bottom, last child = top**.
- **Generators** create imagery (gradients, noise, shapes); **filters** transform
  layers by reading neighbours (blur, distortion, halftone). Put generators
  below filters; reuse one generator output for multiple filters.
- Use `@property` hooks for controllable interactive inputs; custom WGSL is
  supported when the built-in layer set isn't enough.
- SSR frameworks: render client-only (`"use client"` / dynamic import); on the
  server/markup, show the fallback background.
- Performance: 16.67ms frame budget; offscreen shader rendering effectively
  pauses (~1fps) per docs; still keep one canvas per page and avoid stacking
  whole-page effects. Canvas should be `aria-hidden` and
  `pointer-events: none` unless cursor interaction is essential (and it never
  blocks clicks/scroll).

### Example: hero aurora + film grain on a dark editorial page

```jsx
"use client";
import { Shader, LinearGradient, Aurora, FilmGrain } from "shaders/react";

export function HeroBackdrop() {
  return (
    <div className="hero__backdrop" aria-hidden="true">
      <Shader style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        {/* bottom → top */}
        <LinearGradient colors={["#090b10", "#111a2e", "#090b10"]} angle={160} />
        <Aurora colors={["#1b2a57", "#2b4cff", "#66d9ff"]} intensity={0.55} />
        <FilmGrain amount={0.06} />
      </Shader>
    </div>
  );
}
```

(The component names above illustrate the layer model; confirm exact names and
props in the current Shaders docs/catalogue before shipping.)

CSS fallback behind the canvas:

```css
.hero__backdrop {
  background:
    radial-gradient(60% 80% at 70% 10%, #16264d 0%, transparent 60%),
    linear-gradient(160deg, #090b10, #111a2e 55%, #090b10);
}
```

### Example: interactive cursor ripple on a pricing or CTA panel

```jsx
"use client";
import { Shader, LinearGradient, CursorRipples } from "shaders/react";

<Shader style={{ position: "absolute", inset: 0 }}>
  <LinearGradient colors={["#0b0d12", "#141d35"]} angle={120} />
  <CursorRipples strength={0.4} radius={0.35} />
</Shader>
```

Keep hero copy in normal DOM above the canvas (never inside canvas); add a
gradient scrim if contrast drops. On reduced motion, render a static CSS
gradient / first frame instead.

**Good shader subjects:** hero backdrop (aurora, mesh, smoke), noise/grain for
texture, halftone/dither for editorial art, glass/chrome shapes as one product
metaphor, cursor trails/ripples, image reveal transitions, liquid page wipes.
**Avoid:** static images, full 3D scenes (use R3F), charts, large text rendered
only in canvas, multiple WebGPU canvases, effects behind long body copy.

---

## 4. React Three Fiber (real 3D)

Use when the product *is* the object (hardware, 3D tool, configurator, spatial
story) or a scene adds explanatory depth.

- Setup: `three`, `@react-three/fiber`, optional `@react-three/drei`. v9 pairs
  with React 19; v8 with React 18; v10 alpha adds WebGPU (per docs snapshot).
  Next.js requires `transpilePackages: ['three']`.
- Composition: `<Canvas>` with `camera`, `dpr={[1, 1.75]}`, `gl={{ antialias:
  true, powerPreference: "high-performance" }}`; scene as child components.
- `frameloop="demand"` for static/orbit-only scenes; call `invalidate()` on
  interaction; `always` only for real continuous motion; pause when offscreen
  or tab hidden (R3F pauses on tab visibility; pair with IntersectionObserver to
  unmount/pause offscreen canvases).
- Assets: compressed GLTF/GLB (Draco/Meshopt) with `useGLTF` + preload; avoid
  huge textures; dispose manual materials/geometries/textures on unmount.
- Lighting/environment: `<Environment preset="studio" />` or HDRI; shadows only
  when needed; keep draw calls low (< ~100 for mobile hero).
- Accessibility: canvas is visual only; repeat product info/controls in DOM;
  `@react-three/a11y` can add semantic objects but doesn't replace DOM.
- Fallback: static render/image while loading, on WebGL failure, and for
  reduced motion (freeze or show poster).
- Don't use R3F for gradients, simple parallax cards, or decoration a CSS/SVG
  animation could do better.

See `research/react-three-fiber.md` for ecosystem (drei, postprocessing,
gltfjsx, rapier/cannon, react-spring/maath) and `references/motion-cookbook.md`
for a starter component.

---

## 5. Vanta.js (quick classic backgrounds)

`vanta` ships 14 effects (`birds, cells, clouds, clouds2, dots, fog, globe,
halo, net, rings, ripple, topology, trunk, waves` — one module each in `dist/`).
README reports ~120KB min+gzip including three.js. Use for ambient
hero/section backgrounds where a preset matches the mood:

```js
import * as THREE from "three";
import WAVES from "vanta/dist/vanta.waves.min";

const effect = WAVES({
  el: "#hero-canvas",
  THREE,
  color: 0x0a2a4a,
  waveHeight: 18,
  waveSpeed: 0.7,
  shininess: 35,
  zoom: 0.9,
  mouseControls: true,
  touchControls: true,
  gyroControls: false
});

// on route change/unmount
effect.destroy();
```

Rules: container has explicit dimensions; content overlays above; call
`effect.resize()` on container resize if layout changes (Vanta also listens to
window resize); `destroy()` on unmount to stop the animation loop and remove
listeners; pass your own `THREE`/`p5` for bundled builds; test mobile fill rate
and cap pixel ratio via `scale`/`scaleMobile` options; disable `mouseControls`/
`touchControls` if they conflict with scroll (mouse controls only affect the
canvas); offer CSS gradient fallback when reduced motion/save-data/WebGL fails.
Vanta's look is recognizable — customise colours/params or prefer a bespoke
shader if the site needs a signature.

---

## 6. Prebuilt effect components (React Bits / Aceternity / Cult UI)

- **React Bits** Backgrounds (67 at research time): Aurora, Particles, Waves,
  Grid Motion, Squares, Gradient Blinds, Silk, Light Rays, etc. Many use
  Three.js/OGL/shaders. Copy one with the shadcn registry, then strip unused
  variants and match palette; check `prefers-reduced-motion`; lazy-load.
- **Aceternity UI** Backgrounds & Effects: Aurora, Meteors, Sparkles, Vortex,
  Dotted Glow, Ripple, Raindrop Shader, Liquid Glass, Webcam Pixel Grid, Cloud
  Shader, Background Cubes Grid, Chromatic Image, etc. Demo-first: treat as a
  starting point, keep one effect, add fallback and reduced-motion.
- **Cult UI** ambient backgrounds: grid beam, fractal grid, shader lens blur,
  fluted glass, SVG shapes, bands, distorted glass. Lightweight/experimental;
  fit to your tokens.
- **Vanta/Shaders** remain the choice when you want a coherent effect system
  and agent workflow instead of one-off components.

Never stack three background effects or put one behind a dense pricing table.
One hero effect + static textures elsewhere is enough.

---

## 7. Performance & accessibility budgets

- **One primary WebGL/WebGPU canvas per page**; if multiple sections want
  effects, reuse or unmount offscreen.
- Cap DPR at ~2 (≤1.5 on low-end), test at 390×844 mobile and 4× CPU slowdown.
- Pause/stop when offscreen (`IntersectionObserver`) and when
  `document.hidden`; R3F `frameloop="demand"` for static scenes.
- Lazy-load below-the-fold or after first paint (`requestIdleCallback` /
  dynamic import); never block LCP. Keep critical text in DOM, not canvas.
- Provide fallback: CSS gradient/poster behind canvas; hide canvas when no
  WebGL/WebGPU; keep readable contrast without the effect.
- Reduced motion: freeze/skip shader animation or render static gradient/frame;
  no cursor trails; no auto-moving background behind reading content.
- Pointer/touch: interactive effects only react when pointer is over their
  section; don't capture wheel/touch events; set `pointer-events: none` on
  canvas unless interaction is the point.
- Accessibility: `<canvas aria-hidden="true">` for decorative; for explanatory
  visuals provide adjacent text/table; avoid rapid flicker (>3 flashes/sec) and
  high-contrast full-field motion that can trigger vestibular issues.
- Avoid per-frame React state updates: mutate uniforms/refs inside `useFrame`;
  keep shader uniforms stable. Use `backgroundAlpha: 0`/transparent layers to
  let CSS fallback show through as needed.

---

## 8. Quick recipes

### Subtle grain overlay (no WebGL)
SVG `feTurbulence` data-URI as a fixed/low-opacity pseudo-element (3–8%),
`mix-blend-mode: soft-light` or normal; keep off small text via z-index/opacity.
Prefer static grain; no flickering animation unless very slow (8fps+ steps) and
reduced-motion off.

### Dot grid / hairline grid
`radial-gradient(circle, var(--color-border) 1px, transparent 1px)` with
`background-size: 24px 24px` and a CSS mask fading edges. Costs nothing, gives
the editorial/technical signature without shader overhead.

### Hero mesh fallback → shader upgrade
Build the CSS gradient first (fast, accessible, looks intentional). Layer a
Shader mesh/aurora on top only if WebGPU/WebGL available, not disabled by
reduced motion/save-data, and viewport is wide enough. Test hero text contrast
at both layers.

### Product stage in R3F
`Canvas` with `frameloop="demand"`; `<Environment preset="city" />`; model with
`useGLTF` preloaded; `<ContactShadows>` or simple directional shadow; `Float`
subtle; orbit controls constrained; DOM caption/controls outside canvas.

Related: `references/motion-cookbook.md`, `references/accessibility-performance.md`,
`research/shaders.md`, `research/vanta.md`, `research/react-three-fiber.md`,
`research/react-bits.md`, `research/aceternity-ui.md`, `research/cult-ui.md`.
