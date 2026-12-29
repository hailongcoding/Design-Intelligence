# React Three Fiber — Declarative three.js for React

Tab: `https://r3f.docs.pmnd.rs/getting-started/introduction`. Research date: 2026-12-25.

React Three Fiber (R3F) is a **React renderer for three.js**: you build 3D
scenes with JSX components (`<mesh>`, `<meshStandardMaterial>`, `<Canvas>`),
manage lifecycle with hooks, and keep the whole three.js ecosystem. It is the
right tool when the page needs a *real* 3D scene — a product model, spatial hero
or interactive object — not when a shader background would do.

## Snapshot

| | |
| --- | --- |
| URL | `https://r3f.docs.pmnd.rs/getting-started/introduction` |
| Docs version observed | v9 (docs build `9.8.2-…`); v10 alpha announced with WebGPU and a new frame-loop scheduler |
| Install | `npm install three @types/three @react-three/fiber` |
| Version pairing | React 18 → `@react-three/fiber@8`; React 19 → `@react-three/fiber@9` |
| License | MIT |
| Rendering | WebGL today; WebGPU via v10 alpha / newer three renderers (check status) |

## Minimal scene

```jsx
import { Canvas, useFrame } from '@react-three/fiber'
import { useRef } from 'react'

function Box(props) {
  const ref = useRef()
  useFrame((state, delta) => {
    ref.current.rotation.y += delta
  })
  return (
    <mesh ref={ref} {...props} onClick={() => console.log('clicked')}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="orange" />
    </mesh>
  )
}

export default function Scene() {
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 50 }} dpr={[1, 2]}>
      <ambientLight />
      <pointLight position={[10, 10, 10]} />
      <Box position={[-1.2, 0, 0]} />
      <Box position={[1.2, 0, 0]} />
    </Canvas>
  )
}
```

- **Pointer events**: `onClick`, `onPointerOver`, `onPointerOut` on meshes —
  raycast against real geometry; remember keyboard users need a DOM
  alternative for anything essential.
- **`useFrame`** is the per-frame loop hook; keep work O(1), guard complex
  updates and dispose geometries/materials on unmount.
- **`Canvas`** needs a sized parent (`height: 100dvh` / aspect-ratio wrapper);
  `dpr={[1, 2]}` caps device pixel ratio for performance.
- **Animation** can stay inside `useFrame` or be driven by Motion/GSAP/Anime.js
  adapters; don't run competing loops.
- **Next.js**: add `transpilePackages: ['three']` in `next.config`.
- **Model loading**: `useLoader(GLTFLoader, '/model.glb')` or drei's `useGLTF`;
  compress with Draco/Meshopt, keep under a few MB, show a poster/fallback.
- **React Native**: `@react-three/fiber/native` + `@react-three/drei/native`
  with `expo-gl` (per docs).

## Ecosystem (what the docs point to)

- **drei** — helpers (`OrbitControls`, `Environment`, `useGLTF`, `Text`, `Html`,
  `Float`, `Sparkles`, `View`, `Center`, `Bounds`, `shaderMaterial`, …).
- **gltfjsx** — turn a GLB into a typed React component.
- **@react-three/postprocessing** — bloom, depth-of-field, vignette and effects
  (budget-costly; pause offscreen).
- **physics**: `@react-three/rapier`, `@react-three/cannon`, `@react-three/p2`.
- **@react-three/a11y**, `@react-three/xr`, `@react-three/csg`, `@react-three/flex`,
  `@react-three/test-renderer`, `@react-three/gpu-pathtracer`.
- **state**: `zustand`, `jotai`, `valtio`; animation: `react-spring`,
  `framer-motion-3d`; input: `use-gesture`; layout: `maath`, `leva` (debug),
  `miniplex` (ECS).

## Patterns worth stealing

1. **Two tiers of hero motion.** Shader/CSS backgrounds (Shaders, Vanta,
   React Bits) are cheap and atmospheric; R3F is for scenes where geometry,
   lighting and interaction matter. Our `references/shader-backgrounds.md`
   codifies the chooser: CSS → Shaders → Vanta → R3F.
2. **`Canvas` as an island, not the whole page.** Keep HTML content, navigation
   and footer in the DOM; embed one sized Canvas (<Box> island) so content,
   SEO and accessibility stay intact.
3. **`useFrame` + delta.** Multiply motion by the `delta` argument so speed is
   frame-rate independent.
4. **Hover/click states on meshes** (`onPointerOver` + `onPointerOut`) are
   real interaction states — append cursor changes and a DOM fallback/description.
5. **Lazy-load heavy scenes.** `React.lazy` / dynamic import the Canvas,
   low-power devices get the static image; always render a poster/aria-label.
6. **Pause and dispose.** Use `frameloop="demand"` for static scenes, pause on
   offscreen (`useInView`), and dispose resources; reduced-motion replaces
   continuous motion with a still frame or user-controlled rotation.
7. **Version pairing is the #1 install mistake** — React 19 requires fiber v9,
   React 18 requires v8.

## Use it / don't use it for

**Use for:** product 3D configurators, spatial hero sculptures, interactive
objects, model/glTF viewers, 3D data viz, WebXR scenes.

**Don't use for:** simple aurora/gradient backgrounds (CSS/Shaders), flat
decorative images, charts, text-heavy pages, low-power mobile campaigns without
a static fallback, pages where the 3D does not explain the product.

## Related repo files

- `references/shader-backgrounds.md` — chooser and performance budgets.
- `references/accessibility-performance.md` — canvas fallbacks, reduced motion.
- `references/install-recipes.md` — install snippets.
- `research/shaders.md`, `research/vanta.md`, `research/animejs.md` (Three.js adapter).

## Sources

- `https://r3f.docs.pmnd.rs/getting-started/introduction` — install, Canvas,
  hooks, events, React/version pairing (docs v9 build, v10 alpha note), 2026-12-25
- R3F ecosystem list (drei, gltfjsx, postprocessing, physics, a11y, xr, etc.)
  as listed in the docs
