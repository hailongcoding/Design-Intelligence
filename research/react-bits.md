# React Bits — 220+ Copy-Owned Animated React Components

Tabs: `https://reactbits.dev/get-started/installation` and
`https://github.com/DavidHDev/react-bits`. Research date: 2026-12-25.

React Bits is a library of **220+ free animated React components and
backgrounds** distributed as source you own (shadcn/jsrepo/manual copy), with
each component in four flavours (JS/TS × CSS/Tailwind). It has become a de
facto catalogue for "hero-level" web motion: split text, count-ups, shaders,
particle backgrounds, card effects. A Pro tier adds templates, app UI, an MCP
server and an Agent Kit.

## Snapshot

| | |
| --- | --- |
| Count | **220+** free animated components |
| Flavours | JavaScript or TypeScript × CSS or Tailwind (4 variants per component) |
| Install | `npx shadcn@latest add @react-bits/<Name>-<JS\|TS>-<CSS\|TW>` or jsrepo, or copy from the Code tab |
| Registry | `"@react-bits": "https://reactbits.dev/r/{name}.json"` in `components.json` |
| License | **MIT + Commons Clause** — free for personal and commercial use; Commons Clause restricts reselling the components themselves. Review `LICENSE.md`. |
| Pro | Animated components, marketing blocks, app UI, Next.js/Astro templates, MCP server, Agent Kit (paid; annual or lifetime) |
| Ports | Vue (`vue-bits.dev`), Svelte (`sveltebits.xyz`), Solid (`solid-bits.dev`) |

## What's inside — 220+ across 5 categories

| Category | Count | Examples of what you find |
| --- | ---: | --- |
| Text Animations | 33 | Split text, typewriters, rotating words, scroll reveals, text loops, masked headings, particle/split-flap/warp/stroke/depth text, neon/tech text |
| Animations | 39 | Cursor effects, hover interactions, animated borders, image effects |
| Components | 48 | Cards, navigation, carousels and galleries |
| Micro | 34 | Buttons, toggles, indicators and small interface details |
| Backgrounds | 67 | Gradients, particles, grids and shader effects for whole sections (Topography, Fluid Glass, Liquid Chrome, Strands, Gradient ASCII, Ballpit, Metallic Paint, Light Tunnel, Laser Flow…) |

## Creative tools (free, in-browser)

- **Background Studio** — tune every animated background, export code, a
  high-res image or a looping MP4/WebM.
- **Center Stage** — turn screenshots/recordings into product shots on phone,
  laptop and browser frames with 3D tilt, depth of field, shadows and type.
- **Shape Magic** — build logo marks/shapes with 3D materials (chrome, glass,
  neon); export SVG/PNG/favicons/video/React.
- **Texture Lab** — 160 one-click styles and 75+ stackable effects (ASCII,
  halftone, glass, glitch).
- **Sound Lab** — 200 interface/video sounds with effects; install by one
  command or download WAV/MP3/OGG.

## Patterns worth stealing

### Component / UX patterns

1. **Animated text with restraint.** Split-text, rotating words and count-ups
   are excellent for a hero or a KPI — and ruinous when every heading uses
   them. Limit to one text-animation moment per page.
2. **Micro-interactions as a category.** 34 small pieces (buttons, toggles,
   indicators) show that tiny details deserve their own library section — the
   same argument our `design-system/components.css` makes with `:active`,
   hover and state transitions.
3. **Backgrounds as a separate family.** Separating section-scale effects from
   component-level motion keeps budgets clear.
4. **Four flavours of one design.** JS/TS × CSS/Tailwind means the component
   fits any React codebase without restyling; copy-ownership avoids version
   lock-in.

### Docs / agent experience

5. **Registry as MCP-compatible JSON.** Adding `"@react-bits":
   "https://reactbits.dev/r/{name}.json"` to `components.json` lets the shadcn
   MCP server find and install components for Claude Code, Cursor, Codex, VS
   Code and others. This is the lowest-effort agent integration we saw across
   all 21 sources.
6. **"Works with your agent" is a headline feature**, with an Agent Kit of
   design skills, page prompts and recipes on Pro.
7. **Tools that export production assets** (code/image/video/sound) are a
   strong companion to a component library.

## Install snippets

```bash
npx shadcn@latest add @react-bits/SplitText-TS-TW
# or
npx jsrepo@latest add https://reactbits.dev/r/SplitText-TS-TW
```

```json
{
  "registries": {
    "@react-bits": "https://reactbits.dev/r/{name}.json"
  }
}
```

Then `npx shadcn@latest mcp init --client claude` (or your client) to let an
agent search and install components.

## Use it / don't use it for

**Use for:** hero text animation, a memorable section background, cursor
effects, count-up metrics, animated galleries — a quick path to one
"memorable" moment without building the motion from scratch.

**Don't use for:** turning every card/heading into an animated demo; low-power
or reduced-motion users without fallbacks; reusing heavy WebGL/background
components on several sections at once; reselling the components (Commons
Clause); copying Pro components without a license.

## Related repo files

- `references/motion-cookbook.md` — when to use a prebuilt component vs CSS.
- `references/shader-backgrounds.md` — budgets and choosing between React
  Bits, Shaders, Vanta, R3F.
- `references/install-recipes.md` — registry setup and licensing.
- `design-system/motion.js` — the dependency-free equivalent for our static
  stack.

## Sources

- `https://reactbits.dev/get-started/installation`
- `https://github.com/DavidHDev/react-bits` (README, LICENSE.md, category
  counts)
- `https://reactbits.dev/tools`, `https://reactbits.dev/get-started/mcp`
