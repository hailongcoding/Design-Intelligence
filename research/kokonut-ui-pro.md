# Kokonut UI Pro — Component & Section Catalogue with Agentic Depth

Tab: `https://kokonutui.pro/docs/components`. Research date: 2026-12-25.

Kokonut UI Pro is a large **catalogue of shadcn-compatible React/Tailwind
components and full page sections**, split into a free tier and a Pro tier. Its
standout is breadth in exactly the area the rest of the ecosystem is thin on:
**agentic interface primitives** (composers, reasoning, runs, approvals, eval
views, knowledge sources).

## Snapshot

| | |
| --- | --- |
| Product | Kokonut UI Pro — components + sections + templates |
| Stack | React, Tailwind CSS, shadcn-style source distribution |
| Catalogue size | **253** entries = **137 components** + **116 sections** |
| Templates named | Murmur, Fleet, Marlow, Agenta, Lume, Sonae, Futur |
| Agent docs | `/docs/agents` (+ template `Agenta`) |
| Pricing | Free components + Pro subscription unlocks the remaining catalogue and templates |
| License | Each component carries its own license/pricing; Pro items require a Pro license before production use |

## What's in the library

### Components — 137 across 15 categories

| Category | # | Category | # |
| --- | ---: | --- | ---: |
| Cards | 27 | Animated List | 4 |
| Buttons | 18 | Headline | 4 |
| Inputs | 13 | Action Search Bar | 3 |
| **AI Chat** | 12 | Toolbars | 5 |
| **AI Agents** | 11 | Modals | 8 |
| Forms | 9 | Widgets | 6 |
| **AI Media** | 6 | Banners | 5 |
| Charts & Data | 6 | | |

### Sections — 116 across 21 categories

Heroes 10 · Features 12 · Blocks 11 · App Kit 9 · Pricing 8 · Login 6 · Footers 6 ·
Testimonials 6 · FAQs 5 · Integrations 5 · Navbars 4 · CTA 4 · Blog 4 ·
Changelogs 4 · Waitlist 4 · Logo Clouds 3 · Error Pages 3 · Stats 3 · Contact 3 ·
Team 3 · Comparison 3.

### The agentic set (the reason to study this site)

- **Chat / composer:** Double Composer, Streaming Text, Reasoning, Response
  Feedback, Response Footer, Chat History, Usage Limits, Steer Composer, Reply
  Copilot.
- **Agents / runs:** Model Arena, Docs Search, Semantic Map, Deep Research,
  Agent Live View, Plan Review, Agent Questions, Tool Permissions, Run Trace,
  Agent Inbox, Knowledge Sources.
- **Eval / prompt tooling:** Prompt Template, Eval Grid, Enrich Table.
- **Media agents:** Image Generation Card, Motion Path, Inpaint Brush, Dither
  Voice Orb.
- **Heroes:** Dither Reveal, Globe, Product Stage, Agent Flow, Terminal, Kinetic
  Type.

These names are mapped into pattern guidance in
`references/agent-ai-ui-patterns.md` (composer states, plan review, approvals,
tool permissions, run traces, usage limits).

## Patterns worth stealing

### UI patterns

1. **Agent UI as a first-class family.** Not one "AI chat box" — a taxonomy of
   50+ agent-surface pieces spanning composer → plan → approval → run trace →
   feedback. Use it as a checklist when designing any agent product.
2. **Heroes that show the product working.** "Agent Flow", "Terminal",
   "Product Stage" and "Dither Reveal" all put a real interface or live-looking
   artifact in the first viewport instead of a stock illustration.
3. **Component catalogue chrome that scales.** Top-level split between
   Components and Sections, then category rows with counts — the IA our
   `references/component-page-blueprint.md` recommends for large libraries.
4. **Pro + free side by side.** Free items are open to copy; Pro items are
   marked and demoed with the same preview style. Preview parity, licensing
   clarity.

### Agent-experience patterns

- **`/docs/agents` page.** A dedicated route explains how coding agents should
  discover and install components. Copy this: give agents one URL, not a maze.
- **Named templates** (Murmur, Fleet, Marlow, Agenta, Lume, Sonae, Futur) as
  starting points: a template is a design thesis already assembled, which is
  often a better hand-off to an agent than 20 loose components.

## API / commands that matter

- Browse: `https://kokonutui.pro/docs/components` (components) and the Sections
  group in the same docs shell.
- Agent docs: `https://kokonutui.pro/docs/agents`.
- Components follow the shadcn distribution model (copy source into your
  project, own it). Version-specific CLI syntax was not captured during this
  pass — use the docs' install panel at build time.

## Use it / don't use it for

**Use it for:** ideas and structure for AI chat / agent products, landing
sections (especially hero, pricing, logo cloud, FAQ, footer), community
patterns, and a model of what a large component catalogue's navigation should
feel like.

**Don't use it for:** blind copy-paste (many entries are Pro), assuming a
component's accessibility or behavior without reading its source, or quoting
marketing claims. Verify license and code before shipping.

## Sources

- `https://kokonutui.pro/docs/components` — component catalogue
- `https://kokonutui.pro/docs/agents` — agent documentation
- Kokonut UI Pro Sections listing and template names as observed on 2026-12-25
