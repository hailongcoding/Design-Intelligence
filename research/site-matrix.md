# Site Matrix — 21 Sources at a Glance

Every tab studied on monitor 2 plus the Refero Styles page. Use this to pick
the right source before opening a full dossier. Dossiers live in `research/`;
the distilled craft guides live in `references/`.

## Quick comparison

| Source | URL | What it is | Best for | Read next |
| --- | --- | --- | --- | --- |
| **Refero** | `https://refero.design/styles` | Curated library of real website styles, 1,201 indexed sites with palettes, type systems and surfaces | Choosing palette/type direction; grounding decisions in shipped work | `research/refero.md`, `research/refero/style-atlas.md` |
| **Shaders** | `https://shaders.com` | Desktop app + React/Vue/Svelte/JS library for interactive WebGPU effects; 201 components; built for coding agents (skill + MCP) | Hero backgrounds, cursor effects, liquid/metal/grain materials via layered generators and filters | `research/shaders.md`, `references/shader-backgrounds.md` |
| **Kokonut UI Pro** | `https://kokonutui.pro/docs/components` | 253 components and sections (137 components + 116 sections) with an unusually deep agentic UI category | AI chat/agent patterns, hero sections, pricing, navbars, agent-readable docs | `research/kokonut-ui-pro.md`, `references/agent-ai-ui-patterns.md` |
| **Bklit UI** | `https://bklit.com/docs/components` | 26 composable animated chart components built for shadcn/ui | Dashboards, analytics, live data, KPI visuals | `research/bklit-ui.md` |
| **HeroUI** | `https://heroui.com/en/docs/react/components` | Full accessible React component system (free core + Pro), React Aria based | Complete production component sets; accessible primitives; Agent/AI Pro primitives | `research/heroui.md`, `references/component-taxonomy.md` |
| **Cult UI** | `https://cult-ui.com/docs` | shadcn registry of copy-owned components built on Motion + Base UI; strong landing, feedback and AI primitives | Prompt composers, buttons, cards, heroes, notifications, AI polling | `research/cult-ui.md` |
| **Motion** | `https://motion.dev/docs` | The production animation library (formerly Framer Motion): JS, React, Vue, Svelte, Three.js/vgpu; AI Kit | UI transitions, layout/presence, springs, gestures, scroll-linked animation | `research/motion.md`, `references/motion-cookbook.md` |
| **React Bits** | `https://reactbits.dev/get-started/installation` | 220+ free copy-owned animated components (text animations, backgrounds, micro-interactions) | Ready-made animated text, backgrounds and micro-interactions at low cost | `research/react-bits.md` |
| **Fragments UI** | `https://usefragments.com/components` | 71 accessible React components on Base UI, with a 4-component AI kit and strict type/row tokens | AI chat primitives with rigorous accessibility; clean data-display patterns | `research/fragments-ui.md` |
| **Aceternity UI** | `https://ui.aceternity.com/components` | Large catalogue of flashy React/Tailwind components and effects (free + Pro with templates/blocks) | High-impact hero effects, scroll/parallax scenes, card interactions, backgrounds | `research/aceternity-ui.md` |
| **freshclaudedesignskills** | `https://github.com/freshtechbro/claudedesignskills` | 22 agent skills for 3D/motion/scroll libraries (three.js, GSAP, R3F, Anime.js, PixiJS, Lottie, Blender, Spline, Rive…) | Knowing which tool to use for a 3D/motion job; skill packaging conventions | `research/claudedesignskills.md` |
| **Anime.js** | `https://animejs.com/documentation` | Lightweight JS animation engine v4 with a unified API for DOM, SVG, WAAPI, stagger, timelines, text splitting | Choreographed sequences, SVG, text reveals, stagger, small footprint | `research/animejs.md`, `references/motion-cookbook.md` |
| **GSAP** | `https://gsap.com/docs/v3/Installation/` | Industry-standard animation platform; ScrollTrigger is the reference scroll tool | Complex scroll-driven timelines, pinning, horizontal scroll, scrubbing | `research/gsap-scrolltrigger.md`, `references/scroll-patterns.md` |
| **React Three Fiber** | `https://r3f.docs.pmnd.rs/getting-started/introduction` | React renderer for three.js; declarative 3D scenes | Product 3D, interactive objects, real 3D scenes | `research/react-three-fiber.md`, `references/shader-backgrounds.md` |
| **Vanta** | `https://github.com/tengbao/vanta` | 14 drop-in WebGL backgrounds (waves, fog, net, halo, birds…) | Quick atmospheric hero background without designing a 3D scene | `research/vanta.md`, `references/shader-backgrounds.md` |
| **AutoAnimate** | `https://auto-animate.formkit.com` | Zero-config one-line transition helper for React/Vue/Svelte/Solid/Angular/JS | List add/remove/reorder transitions with no animation code | `research/auto-animate.md`, `references/motion-cookbook.md` |
| **Lenis** | `https://github.com/darkroomengineering/lenis/tree/main` | Smooth-scroll library powering many award-site portfolios | Long editorial pages where inertia adds feel | `research/lenis.md`, `references/scroll-patterns.md` |
| **Lenis showcase** | `https://lenis.dev/showcase` | 276 sites built with Lenis | Live examples to study pacing and scroll storytelling | `research/showcase/lenis-showcase.md` |

## Grouped by the job you are doing

### "I need a visual direction"
Refero (`research/refero.md`, `research/refero/style-atlas.md`) →
`references/visual-foundations.md`. Start with the 44 style recipes, pick one
and adapt, then pull 2–3 example records for evidence.

### "I need to pick and build components"
HeroUI (breadth, accessibility, React Aria) for complete production
components; Fragments UI for rigorous AI chat primitives; Kokonut UI Pro for
agentic and landing sections; Cult UI for Motion-based registry components;
Aceternity and React Bits for visual effects; Bklit for charts; Shaders for
backgrounds. Then `references/component-taxonomy.md` and
`references/agent-ai-ui-patterns.md`.

### "I need charts / data-rich dashboards"
Bklit UI (`research/bklit-ui.md`) for 26 chart types; HeroUI Pro / Kokonut
sections for shells. Read `references/component-taxonomy.md` §Data display
and `references/visual-foundations.md` §Color for data-color rules.

### "I need motion / scroll / 3D"
- UI state, layout, presence, gestures → Motion (`research/motion.md`)
- Scroll-scrubbed timelines, pinning, horizontal sections → GSAP ScrollTrigger
  (`research/gsap-scrolltrigger.md`, `references/scroll-patterns.md`)
- Lightweight JS/SVG sequences / stagger / text → Anime.js v4
  (`research/animejs.md`)
- Inertial scrolling on long editorial pages → Lenis (`research/lenis.md`,
  `research/showcase/lenis-showcase.md`); respect reduced motion
- List add/remove/reorder → AutoAnimate (`research/auto-animate.md`)
- Shader backgrounds and effects → Shaders (`research/shaders.md`); quick
  classic WebGL → Vanta (`research/vanta.md`); real 3D → React Three Fiber
  (`research/react-three-fiber.md`); prebuilt React effects → React Bits,
  Aceternity, Cult UI
- Which package for which job, with install snippets →
  `references/install-recipes.md`

### "I need an agent/AI interface"
Kokonut UI Pro (deepest: ~60 agent patterns), HeroUI's AI + Voice families,
Cult UI (Prompt Composer, Halo family, Choice Poll, agent stacks), Fragments
UI (`ConversationList`, `Message`, `Prompt`, `ThinkingIndicator`) →
`references/agent-ai-ui-patterns.md` + `.prompt-composer` etc. in
`design-system/components.css`.

### "I need to package design guidance for agents"
freshclaudedesignskills (`research/claudedesignskills.md`) is the reference
implementation of skill bundles; Shaders' `/docs/guide/agent-skill` and MCP
endpoint, Motion's AI Kit, Cult UI's `/docs/llms` and `/docs/mcp-server`,
Kokonut's `/docs/agents`, HeroUI's MCP docs show the emerging convention:
agent-readable docs, installable skills, MCP servers.

## What each source is *not* good for

| Source | Don't use it for |
| --- | --- |
| Refero | Copying brand identities; exact pixel specs; current pricing/plan details |
| Shaders | Static illustrations, data charts, full 3D scenes; pages where WebGPU support is critical without fallback |
| Kokonut UI Pro | Blind copy-paste (many components are Pro); marketing claims without verifying |
| Bklit UI | Simple static tables or one-off sparklines where CSS/SVG is enough |
| HeroUI | Bundle-size-critical pages (import per component), or teams that can't adopt React Aria conventions |
| Cult UI | Assuming Base UI/Motion peers are already present; reusing Pro components without license |
| Motion | Replacing CSS transitions for trivial hovers; sites without JS budget for large trees |
| React Bits | Turning every card into an animated demo; copying Pro components without license |
| Fragments UI | Comprehensive data grid / chart needs (not its focus) |
| Aceternity UI | Restrained editorial/luxury directions; Pro templates without license; heavy scenes on low-power devices |
| freshclaudedesignskills | Treating skill text as current API docs — verify library versions (Anime.js v4, etc.) |
| Anime.js | Complex React layout/exit animations (Motion is better); scroll pinning (use GSAP ScrollTrigger) |
| GSAP | Simple reveals (IntersectionObserver/CSS is lighter); ignoring reduced-motion and cleanup |
| React Three Fiber | Flat 2D decoration or where a CSS/SVG canvas suffices; mobile-heavy hero without perf budget |
| Vanta | Brand-specific art direction (effects look generic unless heavily styled); dark-only assumptions |
| AutoAnimate | Shared-element transitions, scroll choreography, precise timeline control |
| Lenis | Dashboards, forms, or short pages where native scrolling is better; sites without reduced-motion handling |
| Lenis showcase | Copying layouts or brands; treating every site as best practice |

## Source-type counts (as observed 2026-12-25)

| Category | Sources |
| --- | --- |
| Style research | Refero (+ 1,201-record catalog) |
| Component systems & registries | HeroUI, Fragments UI, Cult UI, Kokonut UI Pro, Aceternity UI, React Bits, Bklit UI |
| Effect/background libraries | Shaders, Vanta, React Three Fiber (3D engine) |
| Motion & scroll libraries | Motion, GSAP ScrollTrigger, Anime.js, AutoAnimate, Lenis |
| Agent skill packaging | freshclaudedesignskills, Shaders agent skill/MCP, Motion AI Kit, Cult/Kokonut/HeroUI agent docs |
| Showcase directories | Lenis showcase (276 sites) |
