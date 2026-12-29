# Agent & AI UI Patterns

Agent interfaces are **workbenches with a conversation**, not a chat box with a
product bolted on. The user must be able to see what the agent is doing, steer
it, approve side effects, judge results and recover from failure.

**Evidence base:** Kokonut UI Pro AI groups (AI Chat 12, AI Agents 11, AI Media
6), HeroUI Pro AI components (AgentProgress, ApprovalCard, ChainOfThought,
Chat*, ModelSelector, PromptInput, Reasoning, TextShimmer), Cult UI AI recipes
(Prompt Composer, AI Blob Warp, Prompt Library, AI Instructions, poll/vote
widgets, Agent Suggest Card Stack), Fragments UI AI components (ConversationList,
Message, Prompt, ThinkingIndicator). Source notes: `research/kokonut-ui-pro.md`,
`research/heroui.md`, `research/cult-ui.md`, `research/fragments-ui.md`.

---

## 1. Principles

1. **Make work visible.** Show plan, steps, tool calls and sources at a
   scannable level; details stay collapsed until wanted.
2. **Keep the human in control.** Stop, retry, edit, steer and approve should
   be reachable while work is running — not after.
3. **Reversibility beats confirmation fatigue.** Low-stakes actions can be
   optimistic with Undo; consequential actions get explicit approval *before*
   the side effect.
4. **Be honest about state.** Never fake thinking, progress or citations. Show
   real status, real latency when useful, real sources, real limits.
5. **Calm by default.** Dense agent work needs quiet chrome, clear hierarchy
   and restrained motion. The answer is the hero, not the glow.
6. **Recover gracefully.** Errors preserve the prompt/draft, explain what
   happened, and offer retry or edit.

---

## 2. Lifecycle & state model

```
idle → composing → submitted → planning → running (tools) → awaiting approval
     → streaming answer → complete
                       ↘ error / stopped / timeout / rate-limited
```

| State | User sees | Controls |
| --- | --- | --- |
| Idle / empty | Greeting or task starters, composer focused-ready, capability hint | Suggestions, attachments, model/mode |
| Composing | Growing textarea, token/usage hints, attachments | Send (enabled when valid), attach, model/mode |
| Submitted / queued | User message appended; queue/position if applicable | Cancel before start |
| Planning | Short plan / steps (can be collapsed) | Stop, steer/redirect |
| Running tools | `.run-steps` with active step, collapsed tool calls, elapsed time | Stop, expand details, approve if blocked |
| Awaiting approval | `.approval-card` with consequence + scope + options | Approve, edit/alternate, deny — explicit decision |
| Streaming | Answer tokens appear with `.stream-caret`; sources resolve | Stop, copy, retry, follow-up |
| Complete | Final answer, sources, feedback, next actions | Copy, retry/regenerate, share/export, follow-up |
| Error | Clear message + preserved input + recovery | Retry, edit prompt, reduce scope, contact/support |
| Stopped | Partial output marked "Stopped", restorable prompt | Continue/regenerate, edit |

Design the **empty, loading, error, partial, stopped and rate-limited** states
first — they define whether the product feels trustworthy.

---

## 3. Pattern catalogue

### A. Composer (`.prompt-composer`)
Anatomy: multiline auto-growing textarea (`__input`), toolbar (`__toolbar`) with
attachments/mode/model on the left (`__tools`), primary send/stop button at
bottom-right (`__send`), optional meta row (`__meta`) for shortcut hints,
context chips, usage. Suggestion chips (`.suggestion-chips`) sit above or below
for first-run guidance.

Rules:
- Label the textarea (`<label>` or `aria-label`); placeholder is an example,
  not the label.
- Enter sends, Shift+Enter newline — show the hint; don't make Enter send while
  an IME composition is active.
- Auto-grow to a max (≈8 lines), then scroll; keep toolbar pinned.
- **Send becomes Stop** while streaming (`data-state="streaming"`), with clear
  `aria-label` ("Stop generating").
- Model/mode chips open real menus; show the current selection in text, not
  just an icon.
- Attachments show as removable chips/files with type/size and upload state.
- Preserve draft per thread; warn or save before navigation/discard.
- Disabled send explains why (empty prompt, over limit, no credits) via hint or
  tooltip; don't leave a dead button unexplained.
- Keyboard focus stays obvious; no global single-key shortcuts that fire while
  typing. `/` for commands only when not mid-sentence or use explicit button.

### B. Suggestions & empty state
Start with 2–4 concrete task starters tied to real capabilities (Kokonut Prompt
Template, Prompt Library; Cult Prompt Library / Agent Suggest Card Stack).
Avoid generic "Ask me anything" with no affordances. After completion, offer
relevant next steps, not random upsells.

### C. Conversation & history
- **Thread** (`.chat-thread`, `.message`, `.message--user`): author/avatar,
  role label, body, meta (model/time/sources), actions (copy, retry, feedback)
  on hover/focus but always keyboard reachable.
- **ConversationList** (Fragments pattern): follows new messages only when the
  user is near the bottom; otherwise show a "Jump to latest ↓" pill. Never yank
  the viewport from someone reading earlier content.
- Persist history with clear titles (auto-summarised, editable where possible),
  search, pin/rename/delete, and timestamp grouping.
- Multi-agent or handoff threads need clear speaker labels and visual grouping
  so it's obvious who said what.

### D. Streaming output
- Render Markdown safely (sanitise HTML; links `rel="noopener noreferrer"`).
- `.stream-caret` is decorative (`aria-hidden`), stops when complete.
- Announce coarsely via `aria-live="polite"` on status ("Generating answer…"
  → "Answer complete") — **not** every token; expose final text to AT when done.
- Preserve scroll position; allow selection/copy while streaming where safe.
- Show finish reason (complete, stopped, length limit, tool error) plainly.

### E. Thinking & reasoning
Use `.thinking` for active status and `<details class="tool-call">` or a
reasoning block for extended rationale. Distinguish **status** ("Searching 3
sources", elapsed) from **reasoning summary** from raw chain-of-thought;
summarise and let users expand what is useful. Never stream reasoning into an
assertive live region. Time indicators should reflect real elapsed time or be
omitted.

### F. Run trace / agent progress (`.run-steps`, `.run-step`)
Each step: marker (pending/active/done/error), label, optional concrete note
(tool, target, count), optional real duration. Use `data-state="done|active|
error"`; pair state with icon/text, not color alone. Keep the whole plan
visible so users can see where time is going and where it stopped. Don't
animate fake steps. Kokonut Run Trace / Agent Live View, HeroUI AgentProgress /
ChainOfThought.

### G. Tool calls (`.tool-call`)
Use native `<details>/<summary>` (keyboard/free semantically). Summary line:
icon/state dot, human tool name, short target (`read_file · brief.md`).
Body: formatted key/value or short code/output in mono,
truncated with "Show full output". Mark errors clearly and link to recovery.
Avoid dumping raw JSON walls by default; offer a "Raw" toggle for developers.
Don't expose secrets, tokens or private file paths in logs.

### H. Approval & permissions (`.approval-card`)
Anatomy: risk icon/state, **what will happen** in plain language, scope and
consequence (how many people/files/systems affected), actions.
Rules:
- Shown **before** the side effect, blocking that step only.
- Safe/default-friendly action is not the destructive one; destructive uses
  `.btn--danger` or secondary, never pre-focused.
- Primary CTA names the action ("Approve publish", "Allow send").
- Provide an edit/alternate path ("Edit first") when reasonable; Deny is always
  available.
- Support "always allow for this tool/scope" only with clear scope; show how to
  revoke later. Persist decisions where the user expects.
- Keyboard: focus moves to the card/dialog heading or safest action; state
  announced via `role="alertdialog"` if modal.

### I. Sources & citations (`.source-list`, `.source-pill`)
Every factual claim that relies on retrieval shows a real source: site/domain
+ title, clickable, opens original, `rel="noopener noreferrer"`; group under
the answer or inline chips. Never fabricate citations or show "1, 2, 3" without
a key. Distinguish web sources, uploaded files, workspace records and model
memory ("from model knowledge").

### J. Model / mode selection
Show current model/mode as text in or near the composer; dropdown lists models
with honest capability/cost labels. Changing model mid-conversation should be
clear about whether it applies to the next message only. Don't bury cost or
privacy differences.

### K. Feedback & evaluation
Thumbs up/down with optional reason, report issue, copy, regenerate. Show
whether regeneration replaces or branches the thread. Kokonut Response Footer
/ Feedback; users should see what happens to feedback. For internal tools,
Eval Grid / Enrich Table / Model Arena patterns belong in separate evaluation
surfaces, not the consumer chat.

### L. Usage, limits & billing
Show remaining usage/credits in a quiet meta area, warn before hitting limits,
and explain what happens at the limit (upgrade, wait, fallback model) with a
real next step. Never silently truncate.

### M. Media & artifacts
For generated images/files, show preview with dimensions/type, actions
(download, insert, regenerate, vary), generation status, and safety notes when
relevant. Prompt-based image editors need clear "before/after" and undo.

### N. Human handoff (agent inbox)
When humans take over (support, sales), label who is speaking, agent vs human,
and make handoff state explicit ("Maya from support joined"). Agent Inbox /
Agent Live View patterns should expose queue, assignment and takeover state.

---

## 4. Visual & layout system

- **Layout:** main thread column ~`42–46rem` max; optional right rail for
  artifacts/plan/sources on wide screens; keep composer anchored at bottom of
  viewport within the app shell with safe-area padding.
- **Hierarchy:** user message quiet filled bubble or plainer block; assistant
  message flat/full-width editorial column — avoid two bubble colors fighting.
- **Typography:** body 15–16px/1.6; mono 11–12px for tool names, durations,
  IDs; code blocks scroll horizontally.
- **Color:** neutral canvas; one accent for focus/active/links; status uses
  semantic tokens with icons. No neon glow on every agent element.
- **Motion:** thinking dots/caret ≤ subtle; step transitions fade/check;
  streamed text never animates per-character. Respect reduced motion (dots and
  caret static, stop transitions).
- **Density:** 32–44px rows in lists and toolbars; ≥44px touch targets for
  send/stop/approve on mobile.

---

## 5. Content & microcopy

| Placeholder | Better |
| --- | --- |
| "Ask anything…" | "Ask the agent to research, draft or edit…" |
| "Thinking…" (forever) | "Searching 3 files… (4s)" or "Planning next step" |
| "Something went wrong." | "The search timed out. Your prompt is saved — retry or narrow the scope." |
| "Are you sure?" | "Publish 'Q3 launch outline' to the shared workspace? 12 teammates will see it." |
| "Error 429" | "You've reached today's 50-run limit. Resets in 3h 12m — or switch to the standard model." |
| "AI response" | Role/model label with real timestamp and sources |

Tone: calm, precise, never anthropomorphic about certainty ("I think",
"probably") — state what was done, what is uncertain, what happens next.

---

## 6. Data contract (generic)

```ts
type RunStatus = "idle" | "queued" | "planning" | "running" | "awaiting_approval"
  | "streaming" | "complete" | "stopped" | "error";

interface RunStep {
  id: string;
  label: string;            // "Read project files"
  note?: string;            // "4 files · src/, docs/"
  state: "pending" | "active" | "done" | "error";
  durationMs?: number;      // real elapsed, optional
  toolCallId?: string;
}

interface ToolCall {
  id: string;
  name: string;             // read_file, search_web, send_email
  target: string;
  status: "running" | "done" | "error" | "awaiting_approval";
  summary: string;          // human-readable result / output
  requiresApproval?: boolean;
  risk?: "low" | "medium" | "high";
}

interface Source {
  id: string;
  title: string;
  url?: string;             // omitted for uploaded files
  kind: "web" | "file" | "workspace" | "model";
}

interface Message {
  id: string;
  role: "user" | "assistant" | "system" | "tool";
  content: string;          // markdown for assistant, plain text for user
  status?: "streaming" | "complete" | "error" | "stopped";
  steps?: RunStep[];
  toolCalls?: ToolCall[];
  sources?: Source[];
  createdAt: string;
}
```

Render from explicit state — don't infer status from animation timers.

---

## 7. Accessibility checklist (agent-specific)

- [ ] Composer has a persistent label; draft preserved; shortcuts documented.
- [ ] Send/stop buttons have state-specific accessible names; disabled reason
      available.
- [ ] Streaming status announced coarsely (`role="status"`), final answer
      readable to AT on completion; caret hidden.
- [ ] Thinking indicator conveys text status, not just animated dots; reduced
      motion makes it static.
- [ ] Run steps expose "Step 2 of 4: Drafting — active"; completed steps are
      not re-announced endlessly.
- [ ] Tool calls are real disclosures (`<details>`/`button aria-expanded`).
- [ ] Approval blocks until decided, focus lands sensibly, destructive action
      not default, Escape/Deny works, outcome announced.
- [ ] Citations are real links with visible names; keyboard focus visible.
- [ ] "Jump to latest" is a real button; new messages don't steal focus or
      reading position.
- [ ] Error messages are linked to input where relevant and announced; recovered
      state returns focus logically.
- [ ] Works keyboard-only, at 200% zoom, 360px width, dark theme, reduced motion.

---

## 8. Performance & safety

- Virtualise long histories; render Markdown lazily/chunked; sanitise HTML;
  never `eval` tool output; linkify safely.
- Debounce token re-renders; batch state updates; keep scroll handling passive;
  use `content-visibility` for long offscreen messages where safe.
- Confirm high-risk tools (send email, publish, delete, payments, code
  execution) before running; sandbox code execution; show data retention and
  training controls where relevant.
- Don't show hidden reasoning, system prompts or secrets in tool call payloads.
- For image/voice tools, show recording/upload state and permission prompts;
  allow stop and delete.

---

## 9. Reference patterns quick map

| Pattern | Borrow from | In this repo |
| --- | --- | --- |
| Composer + tools + model selector | Cult Prompt Composer, Kokonut Steer Composer, HeroUI PromptInput | `.prompt-composer` |
| Suggestions / templates | Kokonut Prompt Template, Cult Prompt Library | `.suggestion-chips`, `.chip` |
| Conversation list + jump-to-latest | Fragments ConversationList | chat layout rules above |
| Message with actions/sources | HeroUI ChatMessage / ChatSource, Fragments Message | `.message`, `.source-list` |
| Thinking indicator | Fragments ThinkingIndicator | `.thinking` |
| Reasoning / chain of thought | HeroUI Reasoning / ChainOfThought | `.tool-call` details |
| Tool call details | HeroUI ChatTool, Kokonut Run Trace | `.tool-call` |
| Run steps / live progress | Kokonut Run Trace / Agent Live View, HeroUI AgentProgress | `.run-steps` / `.run-step` |
| Approval card | HeroUI ApprovalCard, Kokonut Tool Permissions / Plan Review | `.approval-card` |
| Sources | HeroUI ChatSource, Kokonut Knowledge Sources | `.source-list` / `.source-pill` |
| Feedback | Kokonut Response Feedback, HeroUI ChatMessageActions | buttons + toast |
| Usage limits | Kokonut Usage Limits | `.prompt-composer__meta` |
| Polls / decisions | Cult Choice Poll, Feature Poll, Poll Widget | build from `.card` + `.btn` |
| Agent inbox / handoff | Kokonut Agent Inbox, Agent Live View | app-shell pattern, not a primitive here |
| Eval / model comparison | Kokonut Eval Grid / Model Arena | separate internal tool surface |

See `design-system/specimen.html#agent` for a rendered baseline and
`references/component-taxonomy.md` for general component states.
