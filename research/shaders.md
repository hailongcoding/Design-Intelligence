# Shaders — Agent-Authored WebGPU Effects

Tab: `https://shaders.com`. Research date: 2026-12-25.

Shaders (by Shader Effects Inc.) is a **desktop app plus runtime library for
layered, interactive WebGPU effects**. The canvas is built from stacked
components — generators and filters — the same way a designer stacks layers in
Figma, and the layer tree is a plain JSON shape that both the visual editor and
coding agents (via skill and MCP) read and write. This is the most
"agent-native" of the 20 tabs: the docs literally ship a `/docs/guide/agent-skill`
for agents.

## Snapshot

| | |
| --- | --- |
| Product | Shaders desktop app + `shaders` npm runtime |
| Frameworks | React (`shaders/react`), Vue (`shaders/vue`), Svelte (`shaders/svelte`), Solid (`shaders/solid`), vanilla JS (`shaders/js`) |
| Rendering | WebGPU (with a transparent fallback where WebGPU is unavailable) |
| Agent surface | Agent skill (`/docs/guide/agent-skill`), MCP server (`npx shaders mcp`, `https://shaders.com/mcp`) |
| Full component index | `https://shaders.com/llms-full.txt` — "complete component reference" (201 components) |
| License | Commercial product; Shaders.com runtime is cited elsewhere as MIT (React Bits credits "Shaders.com by Shader Effects Inc. (MIT)"). Confirm current terms before redistribution. |

## What's in the library — 201 components

Categories as listed in the `llms-full` component reference:

| Category | Count | Role |
| --- | ---: | --- |
| Blurs | 9 | Layer blurs (angular, bokeh, channel, diffuse, zoom, tilt-shift, progressive…) |
| Shapes | 16 | SDF shapes (arc, circle, ring, polygon, star, heart, flower, line…) |
| Stylize | 31 | ASCII, chalkboard, chromatic aberration, CRT, dither, film grain, glitch, halftone, lens flare, VHS, vignette, watercolor… |
| Fills | 55 | Generators: aurora, mesh gradient, perlin noise, dot grid, chrome, liquid metal, neon, smoke… |
| Transitions | 13 | Liquid wipe, linear wipe, page peel, etc. |
| Distortions | 22 | Grid distortion, ripples, displacement |
| Interactive | 16 | Cursor trail, cursor ripples, pointer-reactive layers |
| Adjustments | 14 | Color/contrast/exposure style passes |
| Shape Effects | 24 | Bevel, extrude, reflections over shapes |
| Utilities | 1 | Helper layer |

Components come in two roles: **generators** (draw pixels) and **filters**
(read their neighbours and modify them). Layers are composited bottom-to-top in
array order — the first child is drawn first, the last sits on top.

## Patterns worth stealing

### UI / composition ideas

1. **Layers as data.** A shader is one `<Shader>` element (one `<canvas>`) with
   components as children. The JSON shape `{ type, id, props, children }` is the
   interchange format between editor, MCP tools and runtime — treat the visual
   document as structured data, never as an opaque project file.
2. **Generators vs filters.** A small taxonomy makes an effect library
   composable: you fill with a generator, then stack filters like a designer
   stacks adjustment layers. Our `references/shader-backgrounds.md` adopts this
   mental model for any WebGL/CSS background work.
3. **Dynamic props.** Many props accept a dynamic value (mouse position,
   auto-animated value, value map) instead of a static number — interactivity is
   a prop type, not a separate component.
4. **Transforms as first-class props.** `transform` (offset, rotation, scale,
   anchor 0–1, edges) applies uniformly to layers, the way CSS transforms do.
5. **Transparent fallback.** When WebGPU is unavailable, the effect renders a
   configured transparent fallback instead of breaking the section — graceful
   degradation is designed in, not bolted on.

### Docs / agent experience ideas

- **`llms-full.txt` as the full reference.** The component index is served as
  one machine-readable markdown document that lists every component, its key
  props, defaults and ranges — exactly the "agent-readable docs" convention we
  documented in `research/site-matrix.md`.
- **Agent skill + MCP.** The same layer JSON is authored by the skill/MCP, so
  the agent and the GUI write the same document. Copy the pattern: one data
  schema, many authoring surfaces.
- **Guide pages by concern:** `dynamic-props`, `composing-effects`,
  `blending-masking`, `custom-shaders` (custom WGSL), `performance`, `ssr`.

## API / commands that matter (as documented)

```jsx
// React — same component names/props in shaders/vue, /svelte, /solid
import { Shader, LinearGradient, Blur } from 'shaders/react'

<Shader className="w-full h-64">
  <Blur intensity={40}>
    <LinearGradient colorA="#0f172a" colorB="#7c3aed" angle={45} />
  </Blur>
</Shader>
```

```js
// Plain JS — each layer is an object; children nests layers (an effect
// applies to the layers nested inside it)
import { createShader } from 'shaders/js'

const shader = await createShader(document.querySelector('canvas'), {
  components: [
    {
      type: 'Blur',
      id: 'blur',
      props: { intensity: 40 },
      children: [
        { type: 'LinearGradient', id: 'gradient',
          props: { colorA: '#0f172a', colorB: '#7c3aed', angle: 45 } },
      ],
    },
  ],
})

shader.update('blur', { intensity: 80 }) // change props at runtime by layer id
```

- The canvas needs a size from CSS. Use **one `<Shader>` per area** of the page;
  compose layers inside it rather than nesting two `<Shader>` elements.
- Generators draw their own pixels (`requiresChild: false`); effects
  transform the layers nested inside them, or every sibling before them when
  they have no children (`requiresChild: true`). Blur/distortion effects render
  the layers below to a texture first, so each costs an extra pass — one or two
  per shader is fine.
- Props accept colours as `#rrggbb` or `transparent`; many also accept dynamic
  values (mouse, time, maps) — see the dynamic-props guide.
- MCP: `npx shaders mcp` or connect `https://shaders.com/mcp`.
- Custom layers can be written in WGSL (`/docs/guide/custom-shaders`).

### Performance rules stated in the docs

- 60 fps frame budget is **16.67 ms**; budget per effect and measure on the
  weakest target device.
- Pause rendering when offscreen (roughly 1 fps idle polling) — our
  `references/shader-backgrounds.md` and `references/accessibility-performance.md`
  repeat this rule for any shader work.
- Prefer fewer full-resolution blur/distortion passes.
- SSR: the shader is client-only; guard for server rendering
  (`/docs/guide/ssr`).

## Use it / don't use it for

**Use it for:** hero backgrounds and gradients, cursor trails and pointer
ripples, liquid/metal/glass/grain materials over images or video, section
transitions (wipe, peel), film-grain and print finishes over flat art.

**Don't use it for:** static illustrations that CSS or SVG can do, data charts,
full 3D scenes (use React Three Fiber), or pages where WebGPU is business-critical
without a transparent/CSS fallback. Every Shader is a `<canvas>`; keep it to
one primary effect per view and pause offscreen.

## Sources

- `https://shaders.com` — product home
- `https://shaders.com/llms-full.txt` — complete 201-component reference (fetched 2026-12-25)
- `https://shaders.com/docs/guide/agent-skill`, `/composing-effects`,
  `/dynamic-props`, `/performance`, `/ssr`, `/custom-shaders`
- `https://shaders.com/mcp` — MCP endpoint
