# Anti-Patterns — what to reject or fix first

A field guide to the failure modes this research library was built to prevent.
Use it in reviews: name the pattern, cite the violated rule, propose the fix.

---

## 1. Generic AI-generated aesthetics ("AI slop")

| Smell | Why it fails | Fix |
| --- | --- | --- |
| Inter headline + purple→blue gradient + white background + three icon cards | Zero point of view; could be any SaaS | Pick a Refero direction and a signature; change type voice, palette temperature, composition, and proof |
| Centered hero, floating blobs/orbs, "Trusted by" with no real logos | Decoration replacing proof | Real product UI/live demo or a typography/composition-led hero |
| Glassmorphism on every card | Blur flattens hierarchy and hurts contrast | Border-led surfaces; reserve blur for sticky header/overlay |
| Emoji as icon system | Inconsistent rendering, unserious tone | One icon set, consistent stroke; emoji only if brand voice is genuinely casual |
| Buzzword lorem: "Unlock the power of AI", "Elevate your workflow", "Seamlessly integrate" | Says nothing, lowers trust | Outcome + mechanism + audience in plain words; concrete numbers and verbs |
| Endless fade-up on every element | Motion stops signifying; long delays | Reveal at section level; stagger ≤6 items; many elements just appear |
| 3D + shaders + grain + neon glow + custom cursor all on one page | No focal point; performance death | One signature effect; remove the rest |
| 5 accent colors across buttons/badges/charts | Visual noise, unclear priority | 1 accent + semantic status colors only |

## 2. Layout & structure

- **Everything centered.** Center only short hero/CTA/quote blocks; left-align
  most other content, especially feature explanations and forms.
- **Card soup.** Every piece of text inside an identical bordered card with an
  icon. Use cards only for distinct, comparable items or interactive objects.
- **Equal-weight grids of 6–9 identical feature cards.** Bento or editorial rows
  when features differ; fewer, stronger sections when they don't.
- **Card-in-card-in-card.** Pick one container layer; use spacing/typography
  for inner grouping.
- **Fake rhythm.** Different section paddings (57px, 88px, 120px) with no
  system. Use `--section-space` / scale values.
- **Content wider than its line length** — full-bleed paragraphs on desktop.
- **Sticky header covering anchors/focus.** Add `scroll-padding-top` and offset.
- **Hidden mobile CTA** — hamburger menu contains the only "Sign up" with no
  visible top-bar CTA. Keep primary CTA visible or in a sticky bottom bar.
- **Horizontal scroll on mobile** caused by fixed widths, 100vw + margin,
  overflowing tabs, or long unbreakable strings; test 360px.
- **Carousels for core content** with no pause, no indication, auto-advancing.
- **Orphaned section with no job** — "About us" filler, giant logo wall,
  random stats without context.

## 3. Typography

- More than 3 font families or 5+ weights/sizes in one view.
- Display font for body copy, or 12px body text to "look minimal".
- Low-contrast gray body text (`#999` on `#fff` = fail) or `#fff` on bright
  accent buttons without checking contrast.
- Uppercase paragraphs, letter-spaced lowercase body, or tight tracking on
  small text.
- Full-width long lines; headings breaking awkwardly single-word lines; widows.
- Fake italics/bold; placeholder font flash; 6 font files loaded before render.
- Using all caps mono eyebrows on every single element until it reads as noise.

## 4. Color & surface

- Pure `#000` on `#fff` at small sizes, or huge pure-white text blocks in dark
  mode (glare).
- Accent color used for every link, badge, icon, card border and chart line;
  accent stops distinguishing actions.
- Low contrast ghost buttons, placeholder-as-label, disabled states with no
  explanation.
- Gradients as a substitute for hierarchy; multiple unrelated gradients mixing
  purple, teal and pink on one page.
- Heavy drop shadows on every card; harsh black shadows; shadows in dark mode
  with no border separation.
- Hover-only information (tooltips on touch, hidden captions revealed by hover).
- Dark theme made by simply inverting, leaving accents too dark and shadows
  invisible.

## 5. Content & conversion

- Hero that never says what the product is or who it's for.
- Three competing primary CTAs ("Start free", "Book demo", "Try now" all solid).
- Fake urgency/scarcity, invented counters, fake testimonials/logos, "10x your
  X" with no basis.
- Feature copy describing what the builder made ("Built with Next.js") instead
  of user outcomes.
- Pricing hidden behind "Contact sales" for every tier; no unit/cadence; feature
  lists inconsistent between plans.
- FAQ answering fluff instead of objections (security, migration, cost, limits).
- Dead links, "coming soon" buttons, non-functional newsletter forms.
- Lorem ipsum, "Feature 1 / Feature 2", placeholder avatars in shipped pages.

## 6. Motion & interaction

- Preloader that hides content to fake a loading sequence.
- Scroll-jacking / custom virtual scroll on short or ordinary pages; Lenis
  plus conflicting `scroll-behavior: smooth` and anchor jumps.
- Parallax on text blocks, heavy blur being animated, animating layout
  properties on scroll (width/height/top/left).
- `transition: all` everywhere — causes unexpected movement and jank.
- Animations longer than ~600ms for UI feedback; exits slower than 300ms.
- Animating elements offscreen or behind `display:none` with JS resources.
- Reduced motion ignored: parallax, auto-marquees, smooth scroll and shaders
  all still run.
- Infinite distracting loops near reading text (fast marquee, flickering orb,
  constant layout-causing glow).
- Multiple WebGL canvases, uncapped DPR, heavy three.js scene on first paint on
  mobile.

## 7. Components & states

- Hover/focus styles missing; clicking a div-button with no keyboard support.
- Only the happy path is designed: no empty, loading, error, streaming, partial,
  offline or permission-denied state.
- Loading spinners where skeletons or optimistic UI fit better; spinners that
  shift layout when content arrives.
- Error messages "Something went wrong" with no recovery action; validation on
  every keystroke before first submit.
- Placeholder text used as field label; no `aria-describedby` for hints/errors.
- Icon-only buttons without accessible labels; decorative icons announced.
- Tabs/accordions without ARIA/roving tabindex, or custom widgets replacing
  native controls without reason.
- Modal focus not trapped/returned; Escape doesn't close; background scrolls.
- Toasts with no live region; color-only success/error indicators.

## 8. AI / agent interface-specific

- Blank chat bubble or raw spinner as failure mode; errors that lose the
  prompt.
- Fake "thinking" that is just a timer; hidden cost/permissions; tool calls
  shown as raw JSON wall.
- Auto-scrolling while the user reads earlier messages (no "jump to latest").
- Composer: Enter submits when Shift+Enter for newline is expected? Pick a clear
  convention, document it, allow both if possible; no stop control while
  streaming; no disabled-send explanation.
- Approval asks after the side effect, or pre-selects the dangerous option;
  "Approve" identical for safe vs destructive actions.
- Citations that are just numbers with no source/domain/verifiable link; model
  memory presented as retrieved fact.
- Agent implying it is human; no model/mode indicator; no progress/plan.
- Thinking text streamed into `aria-live` causing constant screen-reader
  chatter; streaming caret read aloud.

## 9. Performance & craft

- Render-blocking font/CSS/JS from third parties; unused libraries (entire
  component library for one button).
- Unoptimized hero image/video; WebGL on low-end mobile; 3D scene for a
  decorative background.
- Layout shift from missing image dimensions, injected banners or late fonts.
- Copying a library's branded demo assets, logos or dark theme wholesale.
- No favicon, page title, meta description, OG image.
- Shipping "under construction" or dead nav links.
- `z-index: 999999`; relying on DOM order luck; `overflow: hidden` masking
  layout bugs.

## 10. Review triage

When reviewing, list issues in this priority order:
1. **Blockers:** inaccessible, broken, deceptive, unreadable, crashing.
2. **Hierarchy & content:** unclear promise/CTA, weak proof, wrong structure.
3. **System:** inconsistent tokens/spacing/type/surfaces.
4. **Craft:** state details, alignment, micro-interactions.
5. **Polish:** optional flourishes — usually skip unless time remains.

Fix the top 3 highest-leverage issues; do not rewrite the whole page in a
review response unless asked.
