# Vanta.js — 14 Drop-In WebGL Backgrounds

Tab: `https://github.com/tengbao/vanta`. Research date: 2026-12-25.

Vanta.js is a small library of **14 prebuilt animated 3D backgrounds** —
waves, fog, net, birds, cells, clouds, halo, rings, dots, globe, ripple,
topology, trunk and clouds2 — each rendered with three.js (WebGL) or p5.js and
dropped onto any element with one call. It is the fastest way to get an
atmospheric, classic "three.js-era" hero background without writing a 3D scene.

## Snapshot

| | |
| --- | --- |
| Repo | `https://github.com/tengbao/vanta` |
| Effect count | **14** effect modules in `dist/` and `src/` (see list below) |
| Runtimes | three.js (WebGL) or p5.js depending on effect |
| CDN pairing observed | `three.js r134` + `vanta.<effect>.min.js` |
| Weight | ~120 KB min+gzip overall, mostly three.js (per README) |
| License | MIT |

## The 14 effects

`birds` · `cells` · `clouds` · `clouds2` · `dots` · `fog` · `globe` · `halo` ·
`net` · `rings` · `ripple` · `topology` · `trunk` · `waves`

(Repo tree fetched 2026-12-25: exactly these 14 `dist/vanta.<name>.min.js` and
`src/` effect files; `dist` also ships `three.r134.min.js` and `p5.min.js`
vendors.)

## Usage

```html
<script src="https://cdn.jsdelivr.net/npm/three@0.134.0/build/three.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/vanta/dist/vanta.waves.min.js"></script>
<div id="hero-bg" style="width:100%;height:100vh"></div>
<script>
  const effect = VANTA.WAVES('#hero-bg')
  // or with options
  VANTA.WAVES({
    el: '#hero-bg',
    color: 0x23153c,
    waveHeight: 20,
    waveSpeed: 1,
    shininess: 30,
    mouseControls: true,
    touchControls: true,
    gyroControls: false,
    minHeight: 200,
    minWidth: 200,
    scale: 1,
    scaleMobile: 1,
  })
</script>
```

```js
// npm — three.js must be provided on window before importing the effect
import * as THREE from 'three'
window.THREE = THREE
import BIRDS from 'vanta/dist/vanta.birds.min'
const effect = BIRDS({ el: '#hero-bg', THREE, mouseControls: true })
effect.setOptions({ color: 0xff88cc })
effect.resize()
effect.destroy() // call on unmount in React/Vue
```

```jsx
// React lifecycle (README pattern)
useEffect(() => {
  const effect = VANTA.WAVES({ el: ref.current, THREE })
  return () => effect.destroy()
}, [])
```

- **Options** (shared): `el`, `mouseControls` (default true), `touchControls`
  (default true), `gyroControls` (default false), `minWidth`/`minHeight`,
  `scale`/`scaleMobile`, plus per-effect parameters (e.g. `color`, `waveHeight`).
- **Methods**: `setOptions()`, `resize()`, `destroy()`.
- **Container** must have explicit dimensions; content sits above the canvas.

## Patterns worth stealing

1. **Effect-as-a-function.** `VANTA.WAVES(el, options)` returns a small
   handle with `setOptions / resize / destroy` — a clean API shape for any
   effect library (our `design-system/motion.js` uses `init…` + cleanup
   conventions).
2. **Explicit lifecycle.** README tells you to call `destroy()` (e.g.
   `componentWillUnmount`) — copy that cleanup contract in every effect
   wrapper.
3. **Label by mood, not technology.** Names like `fog`, `halo`, `rings`,
   `topology` tell the designer what the scene feels like; that's how a
   catalog should be titled (`research/refero/style-atlas.md` naming logic).
4. **Brand-color parameters.** `color`, `backgroundColor`, `waveHeight`, etc.
   let one effect fit different palettes — but the default look stays
   recognisable, so heavy customization or a bespoke shader wins when the brand
   needs a signature.
5. **Performance caution is the lesson.** ~120 KB min+gzip mostly three.js for
   a decorative background is a real budget; on mobile use `scaleMobile`,
   consider `touchControls: false`, measure fill rate, and offer a CSS gradient
   fallback for reduced motion / no-WebGL / save-data.

## Use it / don't use it for

**Use for:** an atmospheric hero/section backdrop in a short campaign or
experimental page; quick prototypes to choose a mood (fog, waves, net, halo);
legacy-friendly pages already loading three.js.

**Don't use for:** brand-defining signatures the effect can't be tinted into;
performance-critical mobile heroes; pages with strict bundle budgets; anywhere
you'd need an accessible interactive 3D scene (use React Three Fiber).

## Related repo files

- `references/shader-backgrounds.md` §Vanta — chooser row, code, rules.
- `references/install-recipes.md` §9 — install and effects list.
- `references/accessibility-performance.md` — fallback and budget rules.
- `research/react-three-fiber.md`, `research/shaders.md` — heavier alternatives.

## Sources

- `https://github.com/tengbao/vanta` — README (CDN script pairing, options,
  methods, React example, npm import, ~120 KB note), LICENSE (MIT), `dist/`
  tree (14 effect modules + `three.r134.min.js` + `p5.min.js`), 2026-12-25
