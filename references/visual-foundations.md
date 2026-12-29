# Visual Foundations

Distilled rules for hierarchy, typography, color, layout, elevation and rhythm,
grounded in the 1,201-site Refero study (`research/refero/refero-stats.json`)
and the component libraries in `research/`. Tokens referenced here live in
`design-system/tokens.css`.

---

## 1. Hierarchy: decide what the eye sees first

Every view has a **ranked order of attention**. If everything is emphasized,
nothing is. Before styling, write the top three things a visitor should notice
in order — typically: (1) the promise/value, (2) the proof/product, (3) the
next action.

Tools for hierarchy (use 2–3, not all 6 at once):

| Tool | Strongest use | Watch out |
| --- | --- | --- |
| **Scale** | display headline vs. body (3×–6× ratio) | huge type must still wrap cleanly at 360px |
| **Weight** | 600–700 display vs. 400 body | too many bold elements flatten hierarchy |
| **Color/value** | muted secondary copy, one saturated accent | low-contrast gray text fails AA |
| **Space** | isolation gives importance | cramped sections blur rank |
| **Surface** | one inverted/contrast section breaks rhythm | overusing dark blocks fragments the page |
| **Position** | top/left and center focal zones | F-pattern for text-heavy; Z-pattern for sparse |

**Squint test:** blur your view (or screenshot + blur). The intended first,
second and third reads should still be distinguishable. If the page turns into
an even gray field, increase contrast between levels, not decoration.

**Grayscale test:** remove color. Hierarchy must survive on value, size and
space alone. Color should reinforce rank, never be its only carrier.

---

## 2. Typography

### 2.1 Roles, not fonts

Limit to three voices, usually two:

1. **Display** — headlines that carry the brand's tone (tight neo-grotesk,
   expressive serif, editorial display, or even a distinctive mono).
2. **Text/UI** — a legible workhorse for body, labels, interfaces.
3. **Accent (optional)** — mono for metadata/code/eyebrows or a serif italic
   for editorial contrast. One accent, not both plus a third display.

### 2.2 Type scale

Use the token scale (fluid `clamp()` for display sizes):

| Role | Token | Size | Line height | Tracking |
| --- | --- | --- | --- | --- |
| Display hero | `--text-5xl`/`6xl` | 52→108px / 64→144px | 0.94–1.0 | −0.055em |
| Section H2 | `--text-4xl` | 44→72px | 0.98–1.05 | −0.04em |
| Card/feature H3 | `--text-2xl`/`3xl` | 28→36 / 36→48px | 1.15–1.25 | −0.02em |
| Lead paragraph | `--text-md` | 18px | 1.65 | 0 |
| Body | `--text-base` | 16px | 1.6–1.7 | 0 |
| UI label | `--text-sm` | 14px | 1.4–1.5 | 0 to −0.01em |
| Caption/eyebrow | `--text-xs`/`2xs` | 11–12px | 1.3–1.5 | 0.04–0.16em (uppercase only) |

- **One h1 per page.** Sections use h2; sub-blocks h3. Never pick heading levels by size — style the semantic level.
- **Body measure** 55–75 characters (`--measure: 65ch`); lead 40–55; never full-width paragraphs on desktop.
- **Display tracking:** tighten as size grows (−0.02em at 32px → −0.055em at 100px+). Loosen tiny uppercase labels (+0.08–0.16em).
- **Balanced headings** via `text-wrap: balance`; paragraphs `text-wrap: pretty`; avoid single orphan words (`&nbsp;` if needed).
- **Line height:** display 0.95–1.1; headings 1.1–1.25; body 1.6–1.7; UI controls 1.2–1.4.
- **Uppercase:** only for short labels (≤ 4 words), never paragraphs or long nav.
- **Italic serif accent:** one word or phrase in a headline; never a whole sentence.

### 2.3 Font pairing patterns seen in the data

Refero's dominant declared families (fonts.declared) include **Inter (129)**,
**Geist Mono (59)**, **Geist (43)**, `ui-monospace` (41), **IBM Plex Mono (34)**,
**JetBrains Mono (21)**, **Fragment Mono (13)**, **Switzer (13)**. Substitute
mapping in the dataset leans on **Inter (603)**, **DM Sans (192)**, **IBM Plex
Mono (147)**, **Manrope (72)**, Source Serif 4, Newsreader, Bodoni Moda,
Instrument Serif, Lora, Barlow Condensed, Space Grotesk, Geist Mono.

| Pattern | Pairing | Feels like | Where it fits |
| --- | --- | --- | --- |
| Neo-grotesk workhorse | Inter/Geist + Geist Mono accents | precise, modern, invisible | SaaS, dev tools, AI products |
| Warm humanist | DM Sans/Manrope + Source Serif 4 or Newsreader | approachable, editorial | indie SaaS, health, education |
| Editorial display | Bodoni Moda / Instrument Serif / Fraunces / Playfair display + Inter/DM Sans body | luxurious, magazine, opinionated | fashion, editorial, creative studio |
| Retro/tech | Space Grotesk + JetBrains/Fragment Mono | developer, hacker, playful-tech | dev tools, AI infrastructure |
| Condensed editorial | Barlow Condensed / Oswald display + grotesk body | sporty, urgent, poster-like | agencies, events, music |
| All-mono | Geist Mono / IBM Plex Mono for metadata + one grotesk text face | terminal, engineering | developer tools, docs |
| All-serif | editorial serif display + readable serif text (Lora/Source Serif) | literary, calm | writing, luxury, architecture |

**Defaults that work:** Inter or Geist for UI; pair with Geist Mono / JetBrains
Mono for metadata and code; use a serif only when the direction wants warmth,
authority or editorial character. **Avoid** using a display font for body copy
or more than 3 families. Load max 2–3 weights per family; subset where possible.

### 2.4 Typography anti-patterns

- All-caps tracked body copy; ultra-thin (100/200) body text on light backgrounds.
- Centered paragraphs longer than 2–3 lines.
- Pure black on pure white for long reading (use `#161513` / `#fbfaf7` roles).
- 6+ font sizes in one viewport with no clear rank.
- Gradient text on long body copy; outline text for critical information.
- Placeholder text as label; text baked into images without alt.

---

## 3. Color

### 3.1 What the data says

From `refero-stats.json` (all 1,201 records):

- **Palette leaders:** `#ffffff` (519), `#000000` (492), `#0a0a0a` (26),
  `#fafafa` (22), `#111111` (21). Neutral palettes dominate; pure black/white
  are anchors, not whole systems.
- **Accent leaders:** `#000000` (26), `#ffffff` (7), `#0000ff` (7),
  `#ffaa00` (5), `#0099ff` (5) — one strong accent, not a rainbow.
- **Neutrals:** `#ffffff` 1054, `#000000` 581, `#fafafa` 117, `#f5f5f5` 95,
  `#1a1a1a` 80, `#999999` 74, `#111111` 68, `#171717` 67, `#333333` 66,
  `#666666` 64.
- **Surface mode estimate** (level-0 background): light 683 (~57%),
  dark 199 (~17%), unknown/other 319 (~27%). Light-first is safer by default;
  dark is a deliberate identity, not a checkbox.
- **Display sizes** most common: 64px (110), 60px (85), 72px (84), 80px (79),
  48px (71), 56px (52), 96px (42). Hero display is typically 48–80px desktop.

### 3.2 A disciplined palette

Every palette needs **roles**:

1. **Canvas** — page background: warm off-white `#fbfaf7` or near-black `#0a0b0d` (not pure extremes unless brand demands).
2. **Surface-raised** — cards, inputs: `#ffffff` on light, `#121417` on dark.
3. **Surface-sunken / subtle** — section bands, hover fills, code bg.
4. **Ink** — primary text: `#161513` (light) / `#f6f5f0` (dark).
5. **Muted ink** — secondary: `#56524a` / `#b0ada5`; tertiary only for non-essential meta.
6. **Border** — hairline `#e4e0d6` / `#24272d`; strong for inputs/emphasis.
7. **Primary** — one action color used for primary buttons/links/selections (`#2845e6` light / `#8da2ff` dark in the base system).
8. **Highlight (optional)** — one secondary attention color, used sparingly (e.g. lime `#c9f24d` for "live"/featured).
9. **Status** — success, warning, danger, info, each with a soft tint; never rely on hue alone.

**60-30-10:** roughly 60% canvas/neutral field, 30% ink/surfaces, 10% accent.
Accents on <10% of the viewport read as intentional.

**Accent strategy options** (from Refero taxonomy): Black & white only ·
Black with one accent · White with one accent · Cream & serif · Dark with neon
glow · Acid lime accent · Deep forest green · Earthy terracotta · Vibrant
gradients · Soft pastel gradients. Pick one strategy and stick to it.

### 3.3 Contrast and accessibility

- Body text ≥ **4.5:1**; large text (≥ 24px regular or ≥ 18.66px bold) ≥ **3:1**; UI boundaries/icons ≥ 3:1.
- Muted text tokens are tuned to pass AA on their intended surfaces; do not lighten further for aesthetics.
- Never use color alone to communicate state (add icon, text, shape, underline).
- Check hover/focus/disabled states against their actual background (including images/gradients).
- Gradient text must keep contrast at the worst point; mostly avoid for body.

### 3.4 Dark mode

- Dark is not inverted light. Surfaces step up in value (bg `#0a0b0d` → surface `#121417` → raised `#181b20`), shadows become deeper and subtler, borders become lighter (8–14% white alpha).
- Desaturate bright accents or shift them lighter to hold contrast on dark; test primary buttons with dark text.
- Avoid pure `#000` backgrounds and pure `#fff` text at large areas (halation); warm near-black/off-white reduces eye strain.
- Images/screenshots may need a subtle ring/border in dark to separate from the background.
- Elevation in dark is communicated more by surface lightness and border than by shadow.

### 3.5 Data color

- Sequential: one hue light→dark (5 steps max for categorical readability).
- Categorical: ≤ 6 hues, color-blind safe ordering; pair with labels or patterns.
- Always label chart axes/units; never encode meaning by color only; provide text/table alternative.

---

## 4. Space & layout

### 4.1 Spacing system

4px base scale (tokens `--space-1`…`--space-64`). Use semantic jumps rather
than arbitrary px:

| Context | Typical spacing |
| --- | --- |
| Icon ↔ label | 6–8px (`--space-1.5`/`2`) |
| Control inner padding | 12–16px horizontal, 8–12px vertical |
| Form field stack | 8px label→input, 12px between fields |
| Card padding | 20–32px (`--card-padding`) |
| Grid gap | 16–24px compact product, 24–32px marketing |
| Heading → body | 12–20px |
| Block → block within section | 32–48px |
| Section rhythm | 72–136px (`--section-space`), mobile ~48–72px |

**Proximity:** items that belong together sit closer than separate groups.
Most "ugly" layouts are a proximity or alignment problem, not a color problem.

### 4.2 Grids

- **Marketing:** 12-column conceptual grid inside `--container-default` (74rem) or `wide` (86rem). Full-bleed only for media/signature sections.
- **Bento:** 12-col grid with 3–5 distinct cell sizes; 1–2 "hero" cells carry visuals; cells at small sizes are simple; never 8 identical cards.
- **Product/dashboard:** CSS grid with named areas or sidebar + fluid main; dense 8px rhythm for tables/cards, 12–16px gaps.
- **Breakpoints:** verify at 360, 480, 768, 1024, 1280, 1440, 1920. Use `min-width` media or container queries; prefer intrinsic layouts (`auto-fit`, `minmax`, `clamp`) to breakpoint whack-a-mole.
- **Alignment:** one left/center axis per section. Mixed alignments only for deliberate asymmetry (editorial).
- **Whitespace is a feature:** generous padding around hero copy and section headings; cramped cards feel cheap.

### 4.3 Vertical rhythm & density

- Marketing: fewer elements per viewport, larger type, more breathing room.
- Product: denser rows (32–44px), 12–14px UI text, tabular numbers, compact controls.
- Agent interfaces: 32–40px row track; message text 14–15px; metadata 11–12px mono; code blocks 12–13px.
- Alternate section treatments (canvas → subtle band → inverse block) to create cadence without heavy dividers.

---

## 5. Shape, borders, elevation

- **Radius families:** pick 2–3 from one family. Base tokens: xs 4, sm 7, md 10, lg 14, xl 20, 2xl 28, 3xl 40, full pill. Controls < cards < modals; keep nested radii consistent (inner ≈ outer − padding, or concentric).
- **Surface language:** choose **border-led** (1px hairlines, no/flat shadows — editorial/product), **shadow-led** (floating layers, soft depth — consumer/friendly), or **contrast-led** (big blocks of value — bold/brutalist). Do not mix all three.
- **Shadows:** 2–3 elevations only (`--shadow-sm/md/lg/xl`); shadows tinted with the ink hue; hover elevation ≤ 2 steps. Dark mode relies on border/surface before shadow.
- **Borders:** hairlines 1px at low contrast for structure; strong borders for inputs and focusable controls. Avoid borders on both outer container and inner card plus dividers unless hierarchy demands.
- **Hairline grid / dotted backgrounds** are a signature texture used by many Refero-style designs; keep under 8–12% contrast and keep text off busy intersections.

---

## 6. Imagery & iconography

- **Product screenshots/UI** are the primary imagery for software. Frame them in a browser/app window, crop intentionally, use real content and consistent theme.
- **One imagery style:** all photography realistic and color-graded consistently, or all illustration, or all UI. Avoid mixing stock photos + 3D + emoji + line icons.
- **Icons:** one family, one stroke width (1.5–2px), sizes 16/20/24, decorative icons `aria-hidden`. No emoji as UI iconography unless the brand is explicitly playful.
- **Avatars:** real faces or consistent initials/abstract gradients; never mismatched illustration styles.
- **Grain/noise:** 3–8% opacity overlay can add tactility; keep it static or very slow, never over text critical areas.

---

## 7. Motion as visual foundation

- Motion values come from tokens (duration/easing) — see `tokens.css` and `references/motion-cookbook.md`.
- Motion follows the same hierarchy: entrance reveals are quiet (16–24px, 500–600ms), one signature moment can be bold, functional feedback is fast (≤ 220ms).
- Easing curve choice signals personality: crisp ease-out = product/precise; gentle in-out = cinematic/luxury; spring = playful/friendly.
- Screen transitions should feel oriented, not animated for its own sake.

---

## 8. Quick diagnostics

| Symptom | Likely cause | Fix |
| --- | --- | --- |
| Page looks "off" but nothing is broken | inconsistent spacing/alignment | snap to 4px scale, align to grid |
| Looks cheap | too many colors/fonts/shadows, low-quality imagery | cut to 1 accent, 2 families, 1 surface language, improve imagery |
| Feels generic | default typography and centered hero + 3 cards | pick a real direction, one signature move, better copy |
| Hard to scan | weak hierarchy, long line lengths, wall of text | ranked hierarchy, ≤ 75ch measure, section chunks |
| Feels cluttered | insufficient spacing between groups | double section/block padding, remove elements |
| Feels empty/flat | not enough contrast between levels, missing focal point | stronger display scale, one visual anchor, subtle background texture |
| Dark mode muddy | pure inversion, heavy shadows | step surfaces, lighter borders, desaturate accents |
| Mobile feels cramped | desktop sizes scaled down | fluid type/spacing, stack, 44px targets, reduce display sizes |
| Accessibility problems | gray-on-gray text, no focus styles, tiny tap targets | use semantic tokens, focus rings, 44px controls |
