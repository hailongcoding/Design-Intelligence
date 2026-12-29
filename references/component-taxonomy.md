# Component Taxonomy & Selection Guide

Use this when deciding **what to build, which primitive to start from, and which
states are non-negotiable**. Sources: HeroUI (accessible React core), Fragments
UI (71 components on Base UI), Kokonut UI Pro (253 components/sections), Cult UI,
Aceternity UI, React Bits, Bklit UI.

Detailed source notes live in `research/heroui.md`, `research/fragments-ui.md`,
`research/kokonut-ui-pro.md`, `research/cult-ui.md`, `research/aceternity-ui.md`,
`research/react-bits.md`, `research/bklit-ui.md`, `research/shaders.md`.

---

## 1. Choose by job, not by trend

| User job | First choice | Avoid when |
| --- | --- | --- |
| Trigger a single action | Button (`.btn`) or link (`.link-arrow`) | Action is really navigation → use a link |
| Choose one of few options | Segmented control / tabs / radio group | More than ~7 options or long labels |
| Choose many of many | Checkbox list + search, or combobox | Use multi-select dropdown only if space is tight |
| Enter short text / long text | Input / textarea with label, hint, error | Placeholder-only fields |
| Pick a date or number | Native date/time/number inputs; composed picker for ranges | Fully custom calendar from scratch |
| Show transient confirmation | Inline status, toast, or button success state | Modal for low-stakes feedback |
| Ask for a decision with side effects | Confirmation dialog / `.approval-card` | Auto-committing and offering Undo only |
| Show a list of records | Semantic table or cards; virtualise > ~100 rows | Card grid for dense numeric comparison |
| Navigate hierarchy | Tabs (same context), sidebar (many sections), breadcrumbs (depth) | Carousels / dropdowns for primary IA |
| Reveal secondary detail | `<details>`, disclosure, accordion | Tooltip for essential instructions |
| Show progress | Progress bar/circle, `.run-steps`, skeleton | Indeterminate spinner for long, step-based work |
| Show status | Badge + text/icon, `.status-dot` | Color-only dots without label |
| Show a chart | Accessible chart with title, legend, summary/table | Animated chart as decoration |
| Prompt an AI agent | `.prompt-composer` + conversation + run trace | A bare `<input>` styled like a chat bubble |

If the job is a one-off composition (hero diagram, product stage, interactive
demo), build a bespoke component from tokens — do not force a generic card.

---

## 2. Taxonomy

### A. Actions
- **Buttons** — primary, secondary, ghost, highlight, inverse, danger (`.btn--*`),
  sizes sm/lg, pill, block, loading (`aria-busy="true"`), disabled, icon button
  (`.icon-btn`, required `aria-label`).
- **Links** — inline links for navigation; `.link-arrow` for "Learn more →".
- **Menus / command palettes** — actions in context. HeroUI Pro `Command`,
  `Dropdown`, `ContextMenu`; items need roles, typeahead where appropriate.
- **Toggles** — switch (immediate setting), checkbox (form/consent), toggle
  button (formatting, filter). Never use a switch for an action that requires
  "Save".

### B. Inputs & forms
- Fields: text, email, password, search, number, textarea, select/combobox,
  checkbox, radio, switch, slider, OTP, date/time, color, file dropzone.
- Compose fields as: **label + control + hint/help + error**, wrapped in
  `.field`; use `.hint`, `.error`, `.checkbox-row`.
- Use a **form pattern**: single column, grouped fieldsets, visible required
  markers, inline validation after blur/submit, error summary for long forms.
- Search: visible field with clear button + `/` shortcut; results announced
  (`aria-live="polite"`); empty state offers recovery.

### C. Data display
- **Cards** (`.card`, `.card--interactive`, `.card--inset`, `.card--inverse`) —
  distinct comparable objects or entry points; not every paragraph.
- **Bento** (`.bento`) — features of differing weight/shape; one hero cell,
  varied content types (UI, metric, quote, code).
- **Tables** — dense comparable data; sticky header, right-aligned numerics,
  `.tabular`, row actions in a menu, responsive horizontal scroll.
- **Charts** (Bklit UI patterns) — title + insight in words, legend, hover/focus
  tooltips, summary/table alternative; animate data change gently; cap
  simultaneous animated charts.
- **Stats** (`.stat`), **avatars/avatar groups**, **badges**, **kbd**, **quotes**
  (`.quote`), **logo rows** (`.logo-row`), **timelines**, **kanban**, **KPI**.

### D. Feedback & status
- Inline validation (`.error`), banners, toasts, progress, skeleton, empty
  states, status badges, `.status-dot`, loading buttons.
- Every async surface: idle → loading → success/error/empty, plus retry and
  cancel where meaningful.
- Skeletons should match final dimensions; avoid layout shift. Use `aria-busy`
  on the region and a polite live region for completion.
- Toasts: `role="status"` (or alert for errors), ≥5s for text, pause on
  hover/focus, actionable ones stay until dismissed; never the only home for
  critical info.

### E. Overlays
- **Dialog / modal** — high-stakes decision or focused task. Native `<dialog>`
  or HeroUI `Modal`/`AlertDialog` pattern: labelled title, focus trap/return,
  Escape closes (unless destructive confirm), background inert.
- **Drawer / sheet** — navigation or detail from edge on mobile; same focus
  rules as dialog.
- **Popover / tooltip** — supplementary info anchored to a trigger; hoverable/
  dismissible; Escape closes; never hover-only for essential content.
- **Approval card** inline for agent actions (see `agent-ai-ui-patterns.md`).
- Use the platform's top layer where possible; one overlay at a time unless a
  nested confirm is truly required.

### F. Navigation
- Header (`.site-header`) with brand, ≤5 primary links, one primary CTA.
- Tabs (`.tablist`, `.tab`) for same-context views; ARIA tab pattern with
  arrow-key roving focus; panels labelled by tabs.
- Sidebar for docs / large collections; collapses into top filter rail or
  drawer on mobile.
- Breadcrumbs, pagination, stepper/wizard (HeroUI Pro `Stepper`), footer
  (`.site-footer`).
- Announce active state with `aria-current="page"` / `aria-selected`.

### G. Layout
- Container (`.container`, `.container-narrow`, `.container-wide`), section
  rhythm (`.section`, `.section-sm`), stack/cluster/split/auto-grid utilities.
- Grid primitives live in `design-system/base.css`; avoid ad-hoc magic margins.
- Accordion/FAQ (`.faq`), tabs, split view, resizable panels, toolbar.

### H. Media & content
- Browser/app frame (`.browser-frame`) for product proof; real media with
  explicit aspect ratio, alt text, captions for video; logo row; code block;
  prose/typography (`base.css`).
- Typography components: headings, lead, body, eyebrow, quote, stat, label.
- Mockup components from Cult UI (browser window, device shells) can inspire
  frames; adapt styling and keep them clearly decorative.

### I. AI / agent
See `agent-ai-ui-patterns.md` for the full pattern library. In this repo:
`.prompt-composer*`, `.suggestion-chips`, `.chip`, `.chat-thread`, `.message`,
`.stream-caret`, `.thinking*`, `.tool-call*`, `.approval-card*`,
`.source-list/**`, `.run-steps`/`.run-step`.
Source coverage: Kokonut AI Chat 12 / AI Agents 11 / AI Media 6; HeroUI Pro AI
set; Cult UI AI recipes; Fragments UI AI 4.

### J. Utilities
- `.sr-only`/`.visually-hidden`, `.skip-link`, `.eyebrow`, `.mono`, `.tabular`,
  `.measure`, `.text-balance`, `.muted`, `.faint`, `.glass`, grid/noise helpers.
- `.reveal` hooks + `design-system/motion.js` (see `references/motion-cookbook.md`).

---

## 3. Library responsibilities (what to borrow, what to build)

| Library | Strongest area | Borrow | Don't copy wholesale |
| --- | --- | --- | --- |
| **HeroUI** | Accessible primitives (React Aria), full core + Pro data/AI/voice | Field anatomy, overlay/collection keyboard models, component naming, theme consistency | Default visual skin, Pro-only components without license |
| **Fragments UI** | 71 Base UI components, strict accessibility, AI conversation parts | Conversation/message/thinking semantics, type & row rhythm, a11y docs format | Their brand/theme |
| **Kokonut UI Pro** | 137 components + 116 sections; AI agent workflows, heroes, pricing | Agent pattern inventory, section composition, demo quality bar | Demo chrome / recognizable house style |
| **Cult UI** | Motion + Base UI recipes: prompt composer, halo surfaces, polls, textured cards, backgrounds | Prompt composer anatomy, interactive polls, textured surface ideas | Heavy demos, unused dependencies |
| **Aceternity UI** | Visual effects: backgrounds, cards, scroll/parallax, cursor effects | Hero/background ideas, parallax patterns (one per page) | Stacking multiple effects, Pro assets without license |
| **React Bits** | Text animations, micro-interactions, background effects | Specific effect code via registry, adapted to tokens | Multiple WebGL backgrounds / default neon palette |
| **Bklit UI** | 26 composable chart types with spring motion | Chart state, hover/tooltip patterns, data-change animation | Chart chrome that ignores your tokens |
| **Shaders** | WebGPU effect composition (201 components) | Reusable shader layers, noise/grain/distortion/fills | Using a shader where CSS/SVG is enough |
| **design-system/** (this repo) | Tokens, layout, buttons, forms, cards, nav, pricing/FAQ, agent primitives | Always start here | Adding parallel one-off systems |

---

## 4. State contract (every interactive component)

For each component, specify in this order:

1. **Default** — resting visual and content.
2. **Hover** — pointer affordance (subtle lift/border/bg change; 140ms).
3. **Focus-visible** — `:focus-visible` outline/ring via `--color-focus`,
   offset 2px, never removed; survives dark mode.
4. **Active/pressed** — restrained scale/translate or bg change.
5. **Disabled** — visual + reason (tooltip/help text); use `aria-disabled` if
   it must stay focusable/discoverable.
6. **Loading/busy** — preserve layout, show progress or button spinner, set
   `aria-busy="true"`, block duplicate submission.
7. **Empty** — explain why empty + next step.
8. **Error** — what failed, why, recovery action; `aria-invalid`, linked
   message, live announcement; keep user input.
9. **Success** — confirmation tied to the action; focus stays logical.
10. **Dark theme** — semantic roles cover it automatically; check contrast.
11. **Reduced motion** — no transform animation, keep state visible/readable.
12. **Responsive** — 360px stack, 768px reflow, 1280px+ comfortable measure.

If a state doesn't apply, write why; don't silently skip thinking about it.
Full accessibility and performance checklist: `references/accessibility-performance.md`.

---

## 5. Keyboard & ARIA quick reference

| Pattern | Keys | ARIA notes |
| --- | --- | --- |
| Button / link | Enter / Space (button), Enter (link) | Real `<button>`/`<a href>`; don't make divs clickable |
| Tabs | ←/→/Home/End move, Enter/Space select or automatic activation | `role="tablist/tab/tabpanel"`, `aria-selected`, `aria-controls`, roving tabindex |
| Accordion / disclosure | Enter/Space toggle | Prefer native `<details>/<summary>`; `aria-expanded` if custom |
| Menu / dropdown | Enter/Space/↓ open, ↑/↓ move, Home/End, Esc, typeahead | `aria-haspopup`, `aria-expanded`, `role="menu/menuitem"` |
| Dialog | Tab cycles inside, Esc closes, focus returns to trigger | `role="dialog" aria-modal="true"` or native `<dialog>` |
| Combobox / select | Type filters, ↑/↓, Enter selects, Esc closes | `role="combobox"`, `aria-expanded`, `aria-activedescendant` or focused options |
| Switch / checkbox | Space toggles | Native inputs or `role="switch" aria-checked` |
| Slider | Arrow ±step, Home/End, PgUp/PgDn | `aria-valuenow/min/max/valuetext` |
| Tooltip | Esc dismiss, focus/hover trigger | `aria-describedby`; never the only path to important data |
| Toast / live status | — (announced) | `role="status"`/`aria-live="polite"`; `alert` only for urgent errors |
| Composer | Enter sends, Shift+Enter newline (documented), Esc may cancel edit | `<textarea>` with label; send button labelled; stop control while streaming |

Touch targets ≥ 44×44 CSS px (WCAG 2.2 minimum 24×24 with spacing); contrast
body ≥ 4.5:1, large/UI ≥ 3:1. Focus must not be obscured by sticky bars.

---

## 6. Composition rules

- **One primary action per region.** Secondary quiet, tertiary in menus/links.
- **Don't nest cards** more than one level; use spacing/typography instead.
- **Use real content** (labels, realistic values, edge cases) while designing
  component states; placeholder data hides layout bugs.
- **Prefer native semantics**; add JS behavior only when native cannot do it,
  and follow WAI-ARIA APG if you do.
- **Consistent iconography**: one family, 1.5–2px stroke, sizes 16/20/24,
  decorative icons `aria-hidden="true"`, icon-only buttons labelled.
- **Motion is state feedback**, not entrance decoration on every element
  (see `references/motion-cookbook.md`).
- **Adapt third-party registry items**: change tokens/radii/motion, remove
  unused packages and bloated demo code, add reduced-motion and focus states,
  keep licence/attribution requirements.

---

## 7. Component quality checklist

- [ ] Job clear; the simplest correct pattern was chosen.
- [ ] Anatomy defined (slots/wrapper/content/actions/empty/loading).
- [ ] All applicable states designed and implemented (Section 4).
- [ ] Keyboard model implemented and verified by tabbing/keys only.
- [ ] Screen-reader names, roles, states, live regions correct.
- [ ] Contrast, focus visibility, touch targets, 200% zoom / 360px pass.
- [ ] Light + dark + reduced-motion verified.
- [ ] Tokens used for color/space/type/radius/motion (no stray hex or px).
- [ ] Real content + realistic edge cases; no dead controls.
- [ ] No console errors; no layout shift on load/state change.
- [ ] Third-party source adapted and licence noted.
