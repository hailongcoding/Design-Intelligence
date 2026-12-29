# Fragments UI — 71 Accessible React Components with an AI Kit

Tab: `https://usefragments.com/components`. Research date: 2026-12-25.

Fragments UI (`@usefragments/ui`) is a **Base UI–based React component
library** focused on accessibility and disciplined typography/spacing tokens.
Its AI kit is small (4 components) but unusually rigorous: the chat primitives
model streaming, failure, scrolling and thinking states with explicit rules.

## Snapshot

| | |
| --- | --- |
| URL | `https://usefragments.com/components` |
| Package | `@usefragments/ui` |
| Primitive base | Base UI (accessible headless primitives) |
| Count | **71 components** in 9 categories |
| Distinctive docs | Per-component accessibility notes, type scale, row rhythm tokens |
| Agent plugin | Installable agent plugin for coding assistants |
| Best for | Foundation for accessible AI chat interfaces, rigorous form/input states, a small coherent design system with real type tokens |

## What's inside — 71 components

| Category | # | Category | # |
| --- | ---: | --- | ---: |
| Inputs | 18 | Layout | 12 |
| Actions | 4 | Overlays | 6 |
| Display | 12 | Navigation | 6 |
| Feedback | 6 | **AI** | 4 |
| Utilities | 3 | | |

**The AI kit (4):**

1. **ConversationList** — scroll container that follows new messages while
   preserving the user's scroll position when they have scrolled up.
2. **Message** — covers role (user/assistant) and status (sending, streaming,
   failure) as first-class states.
3. **Prompt** — chat input with attachments and pickers; the primary action
   flips Send → Stop while generating.
4. **ThinkingIndicator** — indicator that can carry progress, elapsed timing
   and the current step instead of a bare spinner.

## Patterns worth stealing

### Typography & layout tokens (measured from the docs)

- **Type ladder: 11 / 12 / 15 / 24 px.** A compact four-size scale used
  consistently rather than an ad-hoc heading ramp. (Our own scale in
  `design-system/tokens.css` is richer; the lesson is to keep the component
  library on very few sizes.)
- **32 px row track.** Interactive rows and list items align to a 32 px
  rhythm, so dense UI still scans cleanly.
- **20 px badge step.** Status/badge size is its own increment, not a shrunken
  button.

### AI chat contracts

- **Auto-follow is conditional.** ConversationList only "sticks" to the bottom
  when the user is already near it; scrolling up must never be interrupted by
  streaming tokens. This is a hard accessibility/usability requirement for any
  chat UI.
- **Message status is explicit.** `sending`, `streaming`, `failure` are named
  states with visible treatment — not inferred from missing text. Failure
  includes a retry affordance. This maps directly to
  `references/agent-ai-ui-patterns.md` §Message states and our
  `.message[data-status]` CSS.
- **Send becomes Stop.** The primary button never disappears mid-generation;
  it changes role with an accessible label.
- **Thinking can show real information** (progress, timing, steps) — prefer an
  honest "step 2 of 4: searching docs" over an endless ellipsis.

### Accessibility approach

- Components sit on Base UI so keyboard/focus/ARIA are inherited.
- Docs carry explicit accessibility sections per component (roles, keyboard,
  announcements) — copy this in our component documentation page blueprint
  (`references/component-page-blueprint.md`).
- For live streaming text, use restrained announcements (`aria-live`) so
  screen readers are not flooded token by token.

## API / commands that matter

- Install: `@usefragments/ui` via npm (per docs). Components import
  individually.
- Peer: Base UI (`@base-ui-components/react`, current package name per docs).
- Actions: primary `Prompt` action acts as Send and Stop; `Message` accepts
  role/status props; `ConversationList` handles stick-to-bottom.
- Agent plugin: install per docs page for the specific client; it teaches the
  agent the library's components and token rules.

## Use it for / don't use it for

**Use for:** building AI chat from accessible primitives, a small production
component set where Base UI is preferred over Radix, and a reference for
typing/spacing discipline and streaming accessibility.

**Don't use for:** comprehensive charts or data grids (not its focus);
teams already standardized on React Aria or Radix without wanting a second
primitive base; large marketing/landing composition sets.

## Related repo files

- `references/agent-ai-ui-patterns.md` — streaming, message status, thinking.
- `references/component-taxonomy.md` — chat primitives and states.
- `references/accessibility-performance.md` — live regions, keyboard rules.
- `research/heroui.md`, `research/kokonut-ui-pro.md`, `research/cult-ui.md` —
  other AI component sets.

## Sources

- `https://usefragments.com/components` — component catalogue and AI category
- Fragments UI docs (type/row tokens, accessibility sections, agent plugin)
  as observed 2026-12-25
