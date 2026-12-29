---
name: component-pattern-craft
description: Use when designing or building UI components, forms, navigation, data displays, dashboards, or AI/agent product interfaces (chat, prompt composer, streaming responses, reasoning, tool calls, approvals, sources, agent progress). Covers anatomy, all interaction states, accessibility contracts, component taxonomy and when to use which reference library or registry.
---

# Component Pattern Craft

Components are contracts: **anatomy + states + keyboard/ARIA + data** before
visual treatment. Start with the smallest semantic HTML that works, then style
with tokens, then add behavior.

## Required process for any component

1. **Name the job** — what user outcome does it serve? Where does it sit?
2. **List anatomy** — slots (icon, label, helper, prefix/suffix, actions…).
3. **Enumerate states** — default, hover, focus-visible, active, disabled,
   selected/checked, loading, empty, error, success, read-only, dark theme,
   narrow/zoom. Only skip states that genuinely cannot exist.
4. **Accessibility contract**:
   - Buttons only for actions; links only for navigation.
   - Label every input; associate help/error with `aria-describedby`;
     `aria-invalid` on error.
   - Custom widgets follow the WAI-ARIA APG pattern (tabs, combobox, dialog,
     menu, disclosure). Prefer native `<dialog>`, `<details>`, `<select>` when
     they meet the need.
   - Target ≥ 44×44px on touch; visible `:focus-visible`; no keyboard traps.
   - Status text + icon + color (never color alone). Live regions for streaming
     and toasts, announced politely.
5. **Find the closest existing primitive** in `design-system/components.css`
   (`.btn`, `.card`, `.field`, `.composer`, `.thinking`, `.tool-call`,
   `.approval`, `.tabs`, `.accordion`, `.pricing-card`, `.window`…). Add a
   variant, not a parallel system.
6. **Build and test states** (DOM/JS or at least a static specimen in the
   reference page). Verify keyboard path.

## Pattern map (what to read)

- `references/component-taxonomy.md` — full category map with counts and
  source-library lookup for every common marketing/product/AI component.
- `references/agent-ai-ui-patterns.md` — deep patterns for agent products:
  composers, streaming, reasoning, tools, approvals, provenance, progress,
  history, artifacts, evals, voice.
- `references/visual-foundations.md` — hierarchy, spacing, type, color rules.
- `research/kokonut-ui-pro.md` — 253 components/sections, strongest agentic
  component inventory + 10 hero variants.
- `research/heroui.md` — accessible React Aria-based system, free + Pro
  taxonomy, AI/voice/data components.
- `research/fragments-ui.md` — accessible AI chat primitives + strict type
  ladder / 32px row track.
- `research/cult-ui.md` — shadcn registry with Motion, Base UI, halos, cards,
  buttons, and prompt/AI patterns.
- `research/bklit-ui.md` — 26 chart types for data density.
- `research/aceternity-ui.md` — 17 templates, 184 blocks, 5 pages, free
  animated components and effects.
- `research/react-bits.md`, `research/motion.md`, `research/shaders.md` — for
  animated/visual components; load `motion-scroll-craft` too.

## Core component rules

### Layout & surfaces
- Pick **one surface language**: border-led (editorial/product), contrast-led
  (bold blocks), or shadow-led (floating layers). Mixing all three is noise.
- Cards are containers, not decoration. Do not put cards in cards unless the
  inner card is interactive or represents a distinct object.
- Use a 12-column grid for page composition, CSS grid `auto-fit` for card
  collections, flex for clusters. Avoid arbitrary pixel offsets.
- Radius hierarchy: controls < cards < modals/pills. Nested radii should not
  fight (inner ≤ outer).
- Section labels can be mono/uppercase micro-type; never use uppercase for
  paragraphs.

### Navigation
- Sticky headers need a scrolled state (glass/border) and must not cover
  content or focus targets (`scroll-padding-top`).
- One primary CTA visible on desktop; on mobile collapse links into a real
  dialog/menu with escape + focus trap.
- Tabs switch content in place; use links + `aria-current` for pages.
- Breadcrumbs for hierarchy ≥ 3 levels; keep labels human.

### Forms
- Label above input; placeholder is an example, not a label. Mark optional
  fields when most are required.
- Validate on blur/submit (not each keystroke before first submit); error text
  below field + icon + `aria-invalid`; preserve entered values.
- Inputs 44px+ tall on touch; group related fields; one-column forms outperform
  multi-column. Disable submit only when necessary and explain why.
- Search fields use `type="search"`, clear button with accessible name, and
  `/` or `⌘K` shortcut displayed via `<kbd>`.

### Data display
- Choose chart by question: change over time → line/area; comparison →
  bar/grouped bar; composition → stacked bar/treemap (pie max 3–5 slices);
  distribution → histogram/box/violin; correlation → scatter; flow → Sankey/
  funnel; progress → meter/ring/gauge. Bklit UI covers all 26 chart types.
- Always: title, units, time range, legend when ≥ 2 series, accessible summary
  or data table, color-blind-safe encoding, no chartjunk.
- Empty state teaches the first action; loading uses skeletons matching final
  layout; errors say what failed and how to retry.
- KPIs: value + label + delta context (period) + trend direction; tabular nums.

### Marketing blocks
- Hero: promise, proof/visual, one primary CTA; optional announcement pill.
- Feature sections: alternate text + real UI; bento only when features vary in
  importance/format. Avoid six identical icon cards.
- Logos: monochrome, optional "trusted by" framing; never imply false
  endorsement. Testimonials: real name/role/photo or initials; specific quote.
- Pricing: 2–4 tiers, clear unit/billing cadence, one recommended plan,
  feature comparison for complex products, honest limits.
- FAQ: native `<details>` with real questions; CTA/footer close the narrative.

## AI / agent interface essentials (summary)

Read `references/agent-ai-ui-patterns.md` before building any agent surface.
Non-negotiable details:

- **Composer**: labelled auto-growing input; attachments/context chips; model
  and mode selectors on the left; send becomes stop while generating; Enter
  sends, Shift+Enter newline (document it); disabled send explains itself.
- **Streaming**: render tokens in place; show caret or activity indicator;
  auto-scroll only while the user is at the bottom; provide "jump to latest"
  when they scroll up; announce completion politely.
- **Reasoning**: collapsed by default, labelled "Thinking"/"Reasoning", shows
  step state, never fake chain-of-thought; summarize when done.
- **Tool calls**: show tool name/action + status (running/success/error) +
  concise input/output; expandable details; timestamps optional.
- **Approval & permissions**: any external side effect (send, purchase,
  delete, deploy, publish) stops for explicit approval; show scope + target
  + consequences; approve/deny/review; never pre-check dangerous actions.
- **Citations**: inline markers map to source chips/cards with title + domain
  + link; distinguish retrieved content from model memory.
- **Errors**: inline, recoverable, actionable (retry model, edit prompt, reduce
  attachments); never a blank bubble.
- **Autonomy**: show current plan/progress and what will happen next; provide
  pause/stop; do not impersonate a human.
- **Empty state**: 3–5 real starter prompts grouped by job, not toy examples.
- **Trust**: show model/mode, usage/limits, data handling note near composer.
- **A11y**: live regions, labelled icon buttons, focus order through
  conversation, reduced motion, streaming text not read twice.

## Library selection cheat-sheet

| Need | Start with | Why |
| --- | --- | --- |
| Accessible React primitives + theme | HeroUI | React Aria foundation, huge free + Pro catalog |
| Agent/AI components fast | Kokonut UI Pro | 137 components incl. 29 AI chat/agent + 10 heroes |
| Chat primitives with explicit a11y docs | Fragments UI | ConversationList, Message, Prompt, ThinkingIndicator |
| Motion-rich shadcn registry | Cult UI / React Bits / Aceternity | Owned source, animated buttons/cards/backgrounds |
| Charts (26 types) | Bklit UI | Composable, animated, theme-aware |
| WebGPU hero effects | Shaders | Agent workflow, layer model, 201 components |
| Source ownership, no vendor lock-in | shadcn registries (Cult, React Bits, Aceternity, etc.) | Code copied into repo; adapt tokens |

Install commands and caveats live in `references/install-recipes.md`. Confirm
license and whether a paid tier is required before recommending. Prefer
implementing a pattern with repo primitives over importing a dependency when
the component is simple (buttons, badges, fields, cards, accordions).

## Review checklist

- [ ] Every control reachable and operable by keyboard with visible focus.
- [ ] Loading, empty, error, success, disabled states exist where relevant.
- [ ] Text wraps at 360px; no clipped labels or overflowing tabs/pills.
- [ ] Correct heading hierarchy and landmarks; one `<h1>` per page.
- [ ] No redundant ARIA when native semantics suffice.
- [ ] Icons are consistent (same stroke width/size), decorative icons hidden
      from AT, icon-only buttons carry `aria-label`.
- [ ] Numeric data uses tabular figures; dates/units are unambiguous.
- [ ] Dark theme (if supported) checked for contrast and shadows.
