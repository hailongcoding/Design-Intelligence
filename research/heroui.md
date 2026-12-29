# HeroUI — Accessible Component System (Free Core + Pro)

Tab: `https://heroui.com/en/docs/react/components`. Research date: 2026-12-25.

HeroUI is a **production React component system built on React Aria**, with a
free open-source core and a paid Pro tier. Core and Pro share themes, tokens and
API conventions, so the Pro tier extends rather than forks the system. For this
repo, HeroUI is the **breadth + accessibility benchmark**: a model of a complete
component taxonomy and of how a library separates free primitives from paid
compositions (including an Agent/AI family and a Voice family in Pro).

## Snapshot

| | |
| --- | --- |
| URL | `https://heroui.com/en/docs/react/components` |
| Stack | React, React Aria (accessibility, interactions), Tailwind-based theming |
| Tiers | Free core (open source) + HeroUI Pro (paid) sharing theme tokens and API |
| Docs route pattern | `/en/docs/react/components/<component>` |
| License | Core open source (MIT-style; check repo); Pro requires a Pro license |

## What's in the library

### Core families (free)

Buttons & toggles: Button, ButtonGroup, CloseButton, ToggleButton, ToggleButtonGroup.
Forms & inputs: Form, Fieldset, FieldError, Label, Description, ErrorMessage,
Input, InputGroup, InputOTP, TextArea, TextField, SearchField, NumberField,
Checkbox, CheckboxGroup, RadioGroup, Switch, Slider, TagGroup.
Date & time: Calendar, DateField, DatePicker, DateRangePicker, RangeCalendar,
TimeField.
Navigation: Accordion, Breadcrumbs, Disclosure, DisclosureGroup, Link,
Pagination, Tabs.
Overlays: AlertDialog, Drawer, Modal, Popover, Sheet, Toast, Tooltip.
Collections: Dropdown, ListBox, Autocomplete, ComboBox, Select.
Feedback & status: Alert, Meter, ProgressBar, ProgressCircle, Skeleton, Spinner.
Layout & structure: Card, Separator, Surface, Toolbar.
Media & identity: Avatar, AvatarGroup.
Typography & data: Kbd, Typography, Badge, Chip, Table.
Color: ColorArea, ColorField, ColorPicker, ColorSlider, ColorSwatch,
ColorSwatchPicker.
Utility: ScrollShadow.

### Categories as presented in the docs

Buttons · Forms · Date & Time · Navigation · Overlays · Collections · Controls ·
Feedback · Layout · Media · Pickers · Typography · Data Display · Charts ·
**AI** · Colors · Utilities · **Voice**.

### Pro families

- **General Pro:** Navbar, Sidebar, Command, ContextMenu, Segment, Stepper,
  AppLayout, DropZone, RichTextEditor, NumberStepper, TrendChip, Resizable,
  Carousel, DataGrid, KPI / KPIGroup, Kanban, Timeline, Widget, charts.
- **AI:** AgentProgress, ApprovalCard, ChainOfThought, ChatAttachment,
  ChatConversation, ChatListView, ChatLoader, ChatMessage, ChatMessageActions,
  ChatSource, ChatTool, CodeBlock, Loader, Markdown, ModelSelector, PromptInput,
  PromptSuggestion, Reasoning, TextShimmer.
- **Voice:** AudioPlayer, MicSelector, SpeechInput, VoiceVisualizer, Waveform.

## Patterns worth stealing

### Component-system patterns

1. **State first, styling second.** HeroUI's React Aria foundation means every
   control ships with keyboard, focus, validation and screen-reader behavior —
   the standard our `references/component-taxonomy.md` and
   `references/accessibility-performance.md` hold every component to.
2. **`Description` + `ErrorMessage` + `FieldError` as named pieces.** Validation
   messaging is a component family, not ad-hoc red text.
3. **`Surface` and `Toolbar` as layout primitives.** Elevation and grouping are
   first-class components instead of arbitrary utility combinations.
4. **Color picker as a full family** (Area, Field, Picker, Slider, Swatch,
   SwatchPicker) — a good model for how to decompose a complex widget into
   composable islands.
5. **Free core ↔ Pro compositions share tokens and API.** The paid tier adds
   whole product-shaped blocks (AppLayout, DataGrid, Kanban, KPI) rather than
   paywalling basics — a clean boundary that avoids crippling the free system.

### Agent / AI patterns (Pro)

- **AgentProgress, ChainOfThought, Reasoning, TextShimmer, Loader** — four
  distinct "thinking" affordances. Map them in
  `references/agent-ai-ui-patterns.md`: shimmer = active request, reasoning =
  readable chain, chain-of-thought = structured steps, progress = named phases.
- **ApprovalCard** = the human-in-the-loop gate. Every agent that writes must
  have one; it needs Approve / Reject / Edit and a plain-language summary of
  consequence.
- **Tool + Source + Attachment + MessageActions** = the provenance layer: show
  which tool ran, which sources grounded the answer, and let users copy,
  retry, cite or report.
- **PromptInput + PromptSuggestion + ModelSelector** = the composer triad.

## API / commands that matter

- Browse components at `https://heroui.com/en/docs/react/components`.
- Per-component docs: `https://heroui.com/en/docs/react/components/<name>`
  (installation, anatomy, props, accessibility).
- Theming is token-driven (CSS variables), so our `design-system/tokens.css`
  roles map conceptually onto HeroUI's theme variables.
- Install commands and package names were not re-verified in this pass — follow
  the docs' install tab at build time.

## Use it / don't use it for

**Use it for:** a complete, accessible React foundation for real products;
checklist of which states/parts each control needs; reference for AI/voice
component decomposition; judging whether a component library is production-grade.

**Don't use it for:** bundle-size-critical pages without tree-shaking per
component; teams unwilling to adopt React Aria conventions; treating Pro
components as free.

## Sources

- `https://heroui.com/en/docs/react/components` — core component catalogue
- HeroUI Pro component listings (general, AI, Voice families) as observed on 2026-12-25
