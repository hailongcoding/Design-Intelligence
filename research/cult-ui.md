# Cult UI — shadcn Registry of Motion + Base UI Components

Tab: `https://cult-ui.com/docs`. Research date: 2026-12-25.

Cult UI is a **copy-owned shadcn registry** of polished React components built
on **Motion** (animation) and **Base UI** (accessible primitives), with a
strong tilt toward product-marketing surfaces (heroes, buttons, cards,
backgrounds), AI prompt primitives, and a signature "Halo" glow family.

## Snapshot

| | |
| --- | --- |
| URL | `https://cult-ui.com/docs` |
| Install | `npx shadcn@latest add @cult-ui/<name>` — source lands in your project |
| Built on | Motion (animations/layout), Base UI (primitives), Tailwind + theme tokens |
| Docs for agents | `/docs/llms`, `/docs/mcp-server` (MCP endpoint), `/docs/theming` |
| License | Free registry components + Pro tier; per-component licensing applies (verify before shipping Pro items) |
| Best for | A design-forward component layer where you own the code; AI prompt UI, ambient backgrounds, buttons and cards with signature motion, landing-page pieces |

## What's in the library

Categories on the docs index (15):

AI · App & Workspace · Form Controls · Feedback & Status · Navigation &
Overlays · Onboarding & Flows · Buttons · Cards · Landing Pages · Illustrations ·
Media & Mockups · Backgrounds & Effects · Typography.

### Notable components by category

- **AI:** Prompt Composer, AI Blob Warp, Halo Dropzone, Prompt Library, AI
  Instructions, Choice Poll + vote tally, Agent Suggest Card Stack, Speech
  Bubble.
- **App & workspace / flows:** Sortable List, Terminal Animation, Dynamic
  Island, Family Drawer, Morph Surface, onboarding / wizard flows.
- **Buttons:** Texture, Metal, Halo, Cosmic, Organic.
- **Cards:** Cutout, Texture, Shift, Folded, Shadow, Organic, Halo, Border Beam.
- **Landing pages:** Dithering hero, Color Panels hero, Heatmap hero, Liquid
  Metal hero, Static Radial Gradient hero, Feature Sticky Section, Logo
  Carousel.
- **Media & mockups:** Browser Window, iPhone 17 Pro Max, Mac Screen, Apple
  Keyboard, 3D Carousel.
- **Backgrounds & effects:** Grid Beam, Fractal Grid, Shader Lens Blur, Fluted
  Glass, SVG Shapes, Bands, Distorted Glass.
- **Typography:** Typewriter, Rolling Number, Pixel Headings, Gradient Heading,
  Squiggle Arrow.
- **The Halo family:** Halo Search, Input, Field, Select, Switch, Segmented,
  Toggle Group, Button, Card, Progress, Toast, Notification, Badge, Tabs.

## Patterns worth stealing

### UI / interaction

1. **A shared "Halo" treatment is a system, not one component.** Applying one
   signature luminous border/glow consistently across 14 primitives creates
   recognisable identity without changing layout. If our pages want a signature
   effect, define it once as a token/utility and apply across a family.
2. **Prompt Composer as a product-grade primitive.** It models the full chat
   input: growing textarea, attachments, tool/model pickers, Send → Stop. This
   is the direct model for `.prompt-composer` in `design-system/components.css`
   and `references/agent-ai-ui-patterns.md` §Composer.
3. **Agent Suggest Card Stack** — proposed next actions shown as a stacked set
   of accept/dismiss cards, not a bullet list in the message. Good pattern for
   agent follow-ups and approvals.
4. **Choice Poll + vote tally** — structured multi-choice questions from the
   agent rendered inline with live results. Useful when an agent needs a
   decision before a costly action (the same job as an approval/ask gate).
5. **Mockup frame components** (browser window, phone, laptop, keyboard) let
   product screenshots look intentional without designing the device chrome
   every time.
6. **Landing heroes named by visual technique** (Dithering, Color Panels,
   Heatmap, Liquid Metal, Static Radial Gradient) — again, naming by idea.
7. **Base UI + Motion combination** — accessible primitives without Radix,
   animated with layout/presence APIs. This is the stack to study if a project
   uses Base UI rather than Radix.

### Docs / agent experience

- **`/docs/llms`** serves the library in an agent-readable format, and
  **`/docs/mcp-server`** exposes an MCP endpoint so an agent can discover and
  add components. Include both when designing a registry for agents.
- **`/docs/theming`** documents token roles up front; registry components then
  consume semantic tokens instead of hard-coded palettes.

## API / commands that matter

```bash
npx shadcn@latest add @cult-ui/<component>
```

- Registry items are **source-owned** — read the source before using, and keep
  the license notice.
- Requires the shadcn setup + Tailwind; Motion and Base UI peers come with the
  component.
- Motion imports come from `motion/react`; primitives follow Base UI's
  accessible composite patterns.
- Further docs: `https://cult-ui.com/docs/llms` and
  `https://cult-ui.com/docs/mcp-server`.

## Use it for / don't use it for

**Use for:** signature button/card/hero treatments, ambient backgrounds,
prompt/agent input UI, mockup frames, onboarding and notification patterns;
also as the reference for building an agent-discoverable registry (llms file +
MCP).

**Don't use it for:** assuming Base UI/Motion are already installed without
checking; copying Pro components without a license; stacking several halo /
beam / glow effects in one section (one signature effect per view).

## Sources

- `https://cult-ui.com/docs`, `https://cult-ui.com/docs/llms`,
  `https://cult-ui.com/docs/mcp-server`, `https://cult-ui.com/docs/theming`
- Cult UI component index as observed on 2026-12-25
