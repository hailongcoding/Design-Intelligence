---
name: design-research-styles
description: Use when choosing a visual direction, palette, typography, mood or redesign concept; when a brief asks for a specific style (editorial, premium dark, friendly AI startup, Swiss grid, bento, quiet luxury, etc.); or when mining Refero and the design research library for references and concrete design recipes. Covers style selection, palette/type translation into tokens, and avoiding generic AI aesthetics.
---

# Design Research & Styles

Use the research library as a **reference shelf**, not a menu to copy. The goal
is a specific, defensible visual direction translated into tokens and layout.

## Evidence base

- `research/refero/style-atlas.md` — 1,201-site Refero study: aggregate color,
  font, type-size and surface data + 44 style recipes.
- `research/refero/refero-styles-catalog.json` — compact, searchable catalog
  (palette, fonts, typography, surfaces, description, original style URL).
- `research/refero/refero-stats.json` — aggregate statistics.
- `research/showcase/lenis-showcase.md` — 276 live showcase sites to study for
  scroll choreography.
- `references/visual-foundations.md` — translating research into hierarchy,
  color, type and layout rules.
- Per-site notes: `research/kokonut-ui-pro.md`, `research/cult-ui.md`,
  `research/heroui.md`, `research/aceternity-ui.md`,
  `research/shaders.md`, etc.

## Selection workflow

1. **Read the brief for the real constraints**: audience, product maturity,
  competitors, emotion, trust level, content density, technical medium.
2. **Pick one primary direction + one restrained modifier** from the 44 style
  recipes. Example: `AI startup` × `Warm indie SaaS` modifier; or
  `Swiss grid editorial` × `Editorial magazine`.
3. **Look up 2–3 real records** in the catalog to ground palette/type choices:
   ```powershell
   $c = Get-Content research\refero\refero-styles-catalog.json -Raw | ConvertFrom-Json
   $c.records | Where-Object { $_.description -match 'AI|agent' } |
     Select-Object -First 8 site, domain, @{n='palette';e={($_.palette.value) -join ' '}}, @{n='font';e={$_.fonts.display.family}} | Format-Table -AutoSize
   ```
   Use the record's `palette`, `typography`, `surfaces` and `url`; cite the site
   and Refero link in your rationale.
4. **Write the thesis** (direction, palette, type, signature) — 4 lines max.
5. **Translate to tokens**:
   - 5–8 color roles: canvas, subtle surface, raised surface, ink, muted ink,
     border, primary action, highlight/status. Only then add accent tints.
   - 1 display family, 1 text family, optional 1 mono/serif accent. Limit to
     weights 400/500/600 (display may use 700).
   - Type scale from `tokens.css`; adjust tracking/line-height per family.
   - Surface language: border-led, shadow-led, or contrast-led. Pick one.
6. **Design the signature**: one layout move (oversized type, split editorial
   grid, bento, framed canvas, asymmetric side rail…) and one motion move.

## Decoding a style into concrete choices

- **Editorial / Swiss grid**: visible grid or rules, tight display leading,
  large serif or neo-grotesk, small caps/mono metadata, few shadows, generous
  white space; motion = restrained reveals and image masks.
- **Premium dark / cinematic**: near-black with hue (not `#000` everywhere),
  one luminous accent, soft rim borders, layered depth, big calm type, slow
  easing; avoid purple-neon-on-black cliché unless the brief earns it.
- **Friendly AI / warm SaaS**: warm off-white or cream canvas, dark ink, one
  saturated accent, rounded geometry (14–24px), expressive display type +
  readable sans, product UI always visible, subtle texture; motion = springy
  micro-interactions, streaming text, purposeful reveals.
- **Quiet luxury / fashion**: generous negative space, high-contrast serif or
  wide-tracked sans, almost no color, hairline rules, understated hover states,
  slow crossfades; no bouncy springs.
- **Developer tool / terminal**: mono metadata + grotesk headings, dark slate
  or paper canvas, dense but aligned code/data surfaces, crisp 1px borders,
  small radii; accent used for state, not decoration.
- **Playful / maximalist**: deliberate clash with controlled palette, oversized
  type, stickers/shapes, springy motion; must remain readable. Never mix with
  quiet luxury cues.
- **Hardware / product-first**: big, clean product imagery/screens, cinematic
  scale shifts, minimal copy, calm controls, restrained chrome.

## Anti-generic checklist

Reject these unless the brief explicitly demands them:

- Default Inter/Roboto headline over a purple-to-blue gradient on white.
- Centered hero + three equal feature cards + generic SaaS gradient blobs.
- Glassmorphism applied to everything; blur without hierarchy.
- Emoji as icon system; mixed icon stroke weights.
- Pure black `#000` on pure white with gray-500 body text (contrast/glare).
- Uppercase tracking on long body copy or too many labels.
- Neon glow, grain and 3D all at once with no single focal point.
- Trendy library component dropped in with demo content and default styles.

## Output expectations

For a direction request, deliver:

- **Thesis** (4 lines) + one-paragraph rationale tied to the brief.
- **Token proposal** (CSS custom properties or table) with hex values and type
  choices, including contrast notes (body ≥ 4.5:1, large ≥ 3:1).
- **Reference board** (3 links/paths and what specifically to borrow).
- **Signature** description + what you deliberately avoid.
- If building: a working specimen or section proving the direction.

For a style adaptation of an existing page: change tokens, type, spacing
rhythm and surface language before touching individual components; then verify
grayscale hierarchy and mobile.

## Using the Refero catalog

Each compact record has: `site`, `domain`, `description`, `palette[]`,
`accents[]`, `neutrals[]`, `fonts.{role}.{family,substitute,use}`,
`typography[]` (display/body specimens with size, lineHeight, tracking),
`surfaces[]` (level, use, background, color) and `url` back to Refero.

Useful queries:

- **Dark premium references**:
  `$c.records | Where-Object { $_.surfaces[0].background -match '^#(0|1|2)' }`
- **Font pairing**:
  `$c.records | Where-Object { $_.fonts.display.family -match 'Serif|Editorial|Display' }`
- **Serif display + minimal palette**: scan `fonts` keys for `display`/`serif`.
- **Style page**: open `https://refero.design/styles` and records' `url` for
  full screenshots and notes.

Be explicit when a claim is an inference from the dataset vs. stated by Refero.
