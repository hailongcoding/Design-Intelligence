# Refero — Style Research Engine and 1,201-Site Study

Tab: `https://refero.design/styles` (plus one style detail tab:
`https://refero.design/styles/351495f1-7cdc-4bde-a189-6908bdf6097b`).
Research date: 2026-12-25.

Refero is the **evidence layer** for visual direction in this repo. It catalogues
how real shipped websites look — not as mood boards, but as structured records
of palette, type, surfaces and URL. `research/refero/style-atlas.md` turns the 44
displayed style cards into build recipes; this file records the product UI,
taxonomies, API, data schema and aggregate findings.

---

## 1. The product surface (as observed)

- Dark research workspace: near-black shell (`#13151A`-like) with a left rail:
  `New research`, `Websites`, `Web apps`, `iOS apps`, `Styles`.
- Top: large search field for querying by style/site; a category cloud of
  styles and site kinds below it.
- Results: 3-column preview cards. Each card shows:
  - a type specimen (`Aa`) in the site's display face/family,
  - a row of palette dots (six on the cards),
  - a mini screenshot of the site,
  - site logo + name, domain/description, a short style summary.
- Style page: a list/filter of styles with the same card vocabulary; each style
  link opens `https://refero.design/styles/<uuid>` with the underlying record.

**UI patterns worth reusing in our own catalogue/landing work**

1. **Show the specimen, not an icon.** Every card demonstrates the actual
   visual property it represents (type, palette, texture). For a component
   catalogue this maps to "preview-first cards with real renders".
2. **Two-axis browsing.** Search + category cloud + a persistent left rail; the
   user can move between type of site and type of style without losing context.
3. **Dense but calm cards.** One dark chrome, thin hairline dividers, no card
   gradients; the content (colors, type) supplies all the color.
4. **Metadata is the interface.** Palette dots, font names, sizes and tracks are
   presented as data — this is the tone our docs/foundations pages should use.

---

## 2. Taxonomies displayed

Refero groups its style catalog along five facets. These are useful as a
checklist when defining a direction: pick a Vibe, a Color strategy, 2–3 Type &
Detail traits, then validate against the Kind of Site.

**Vibe** — Minimal & clean · Premium dark · Quiet luxury · Warm indie SaaS ·
Friendly startup · Playful & colorful · Calm & soft · Bold agency site ·
Brutalist · Swiss grid editorial · Cinematic dark · Retro web · Loud maximalist

**Colors** — Black & white only · Black with one accent · White with one accent ·
Cream & serif · Dark with neon glow · Soft pastel gradients · Vibrant gradients ·
Acid lime accent · Bright blue brand · Earthy terracotta · Deep forest green ·
Coral & peach

**Type & Details** — Huge serif headlines · Bold sans headlines · Monospace &
terminal · Uppercase type · Pixel fonts · Sharp corners · Everything rounded ·
Bento grid · Hairline grid lines · Frosted glass · 3D objects · Hand-drawn
illustrations · Big product screenshots · Film grain & photos · Bauhaus geometry

**Kind of Site** — SaaS landing · AI startup · Developer tool · Fintech ·
E-commerce · Luxury brand · Hardware product · Mobile app landing · Agency ·
Creative studio · Portfolio · Editorial magazine · Type foundry · Architecture
studio · Music & audio · Food & drink · Health & wellness · Fashion brand ·
Game studio

**Sections** — Pricing table · Plan comparison · Testimonials · Customer logos ·
FAQ accordion · CTA banner · Footer · Integrations grid · Stats and numbers ·
How it works · Case study cards · Team grid · Announcement bar · Interactive
product demo · App download · Newsletter signup · Waitlist form · Trust badges ·
Before and after · Founder letter · Open roles · Contact form · Blog grid ·
Timeline

**44 displayed style cards**

Friendly startup · Game studio · Acid lime accent · Loud maximalist · Retro
web · Uppercase type · Fashion brand · Playful & colorful · Premium dark · 3D
objects · Bold sans headlines · Fintech · Black with one accent · Hairline grid
lines · Everything rounded · Deep forest green · Hand-drawn illustrations · AI
startup · E-commerce · Dark with neon glow · Huge serif headlines · Mobile app
landing · Warm indie SaaS · Cinematic dark · Quiet luxury · Music & audio ·
Developer tool · Architecture studio · Sharp corners · Editorial magazine ·
Agency · Minimal & clean · Cream & serif · Monospace & terminal · Portfolio ·
Type foundry · Big product screenshots · White with one accent · Black & white
only · Calm & soft · Hardware product · Swiss grid editorial · Bento grid · Film
grain & photos

See `research/refero/style-atlas.md` for a recipe per style.

---

## 3. Data collection and files

### Endpoints and crawl

- `GET https://api.refero.design/v1/styles?page=N` — public JSON feed, 24
  records per page. 51 pages were fetched: **1,201 records** (last page partial).
- `GET https://api.refero.design/v1/styles/{uuid}` — one style record.
- `GET https://api.refero.design/v1/search/styles` — search.
- Deep link: `https://refero.design/styles/{uuid}`.

### Scripts

| Script | Job |
| --- | --- |
| `scripts/import-refero.ps1` | Fetches all pages (default 51) with `Invoke-RestMethod`, pages cached in a temp dir, writes the raw catalog |
| `scripts/compact-refero.ps1` | Reads the raw catalog and writes `research/refero/refero-styles-catalog.json` + `research/refero/refero-stats.json` |
| `scripts/audit.ps1` | Confirms the compact catalog parses and still has 1,201 records |

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\import-refero.ps1
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\compact-refero.ps1
```

### File shapes

`research/refero/refero-styles-catalog.json`:

```
{
  meta: { source, site, fetchedAt, recordCount, note },
  records: [
    { id, url, site, domain, description,
      palette: [{ value, name? }],
      accents: [{ value, name? }],
      neutrals: [{ value, name? }],
      fonts: { <role>: { family, substitute, use } },
      typography: [{ name, font, weight, size, lineHeight, tracking, use }],
      surfaces: [{ name, level, use, background, color? }] } ]
}
```

`research/refero/refero-stats.json`:

```
{ recordCount, uniqueSites, uniqueFontFamilies, modeEstimate,
  topPaletteColors, topAccentColors, topNeutralColors,
  topFonts, topSubstitutes, topDisplaySizes }
```

### Example record — Notion

- URL: `https://refero.design/styles/9ebdf4f5-e978-4e1f-8c60-e5fdbd3b3c4a`
  (`notion.com`), description: "AI workspace for notes, docs, projects and
  custom agents".
- Palette: `#ffffff`, `#000000`, action blue `#0075de`, `#e6f3fe`, `#005bab`,
  `#eadbfa`. Accents include `#f64932` (coral) and `#0075de`.
- Neutrals: `#0d0d0d`, `#1a1a1a`, `#f9f9f8`, `#f6f5f4`, `#757575`, `#e6e6e6`,
  `#f64932`.
- Fonts: NotionInter → Inter; Lyon Text (serif) → Lora; iA Writer Mono → IBM
  Plex Mono.
- Display: sans weight 600 at 96px/100px with `-4.6px` tracking. Heading-lg
  54px/56px 700, heading 42px/48px, card-title 22px/28px, deck 20px/1.4, body
  16px/1.5.
- Surfaces: paper canvas `#ffffff` (level 0), feature backing `#f9f9f8`
  (radius 12), white interface sheet `#ffffff`, closing field `#f6f5f4`,
  portrait legibility gradient, plan wash `#f2f9ff`.

### Other reference records

| Site | Domain | Palette | Fonts | Notable surface/typography |
| --- | --- | --- | --- | --- |
| Linear | linear.app | `#08090a`, `#e5e5e6`, `#e4f222`, `#d1e6ff`, `#ece3ff` | Inter Variable; Berkeley Mono → IBM Plex Mono | Dark canvas `#08090a` w/ text `#f7f8f8`; instrument panel `#0f1011`; display 64px/1 weight 510, tracking -0.022em; acid proof card `#e4f222` |
| Vercel | vercel.com | `#fafafa`, `#171717`, `#52aeff`, `#0072f5` | GeistSans → Inter; Geist Mono; GeistPixelSquare → Silkscreen | Canvas `#fafafa`; floating window `#ffffff`; display 64px/1 weight 400, tracking -0.06em; heading 56px; caption 14px/20px |
| Raycast | raycast.com | `#07080a`, `#2f3031`, `#e6e6e6`, `#ff6363` | Inter; GeistMono; jetBrainsMono | Dark canvas `#07080a` w/ `#ffffff`; smoked glass nav; display 64px/1.1 weight 600; performance wall 24px/1.6 weight 500; coral accent |

More records: load the JSON with PowerShell (see `research/README.md`).

---

## 4. Aggregate findings

From `research/refero/refero-stats.json` plus derived counts computed over the
compact catalog on 2026-12-25.

### Scale

| Metric | Value |
| --- | --- |
| Record count | 1,201 |
| Domains (one record per domain) | 1,201 |
| Distinct site names (case-sensitive) | 1,189 |
| Unique font families detected | 1,542 |
| Typography entries | 9,445 |
| Surface entries | 6,487 |

### Mode (heuristic on canvas color)

| Estimate | Records |
| --- | ---: |
| Light canvas | 683 |
| Dark canvas | 199 |
| Unknown / gradient / no clear canvas | 319 |

Dark is a real but **minority** strategy in the index. Light/neutral canvases
dominate; dark work stands out because there is less of it. (The estimate is a
heuristic, not an official Refero label.)

### Color

Top palette colors: `#ffffff` (519), `#000000` (492), `#0a0a0a` (26),
`#fafafa` (22), `#111111` (21), `#171717` (19), `#1a1a1a` (17), `#121212` (17),
`#f5f5f5` (16), `#141414` (15), `#0d0d0d` (14). The index is overwhelmingly
built from near-black ink and near-white paper with neutral ramps in between.

Top accents: `#000000` (26), `#ffffff` (7), `#0000ff` (7), `#ffaa00` (5),
`#0099ff` (5), `#155dfc` (4), `#3b82f6` (4), `#eff6ff` (4), `#f97316` (4),
`#ff5900` (4), `#2563eb` (4), `#fff5d4` (3), `#ff4500` (3), `#f59e0b` (3),
`#dbeafe` (3), `#0088ff` (3), `#00b2ff` (3), `#ffdb00` (3), `#4ade80` (3),
`#005bff` (3), `#f0f6ff` (3), `#146ef5` (3), `#0a0a0a` (3), `#38bdf8` (3).
Blue is the default trust hue; blue-adjacent light tints (`#eff6ff`,
`#dbeafe`, `#f0f6ff`) appear as soft accents; bright orange/amber and acid
yellow are the common "differentiator" accents.

Accent **hue spread** across every accent entry (derived from the catalog by
HSV hue bucket): blue 1,162 · neutral 527 · green 493 · orange 487 · yellow 359
· red 344 · teal 319 · purple 303 · pink 219. If you need a non-blue accent,
green/lime, orange and yellow have the strongest precedent; purple and pink are
rarer and read more consumer/creative.

Top neutrals: `#ffffff` (1,054), `#000000` (581), `#fafafa` (117), `#f5f5f5`
(95), `#1a1a1a` (80), `#999999` (74), `#111111` (68), `#171717` (67),
`#333333` (66), `#666666` (64), `#f7f7f7` (61), `#f0f0f0` (59), `#e6e6e6` (57),
`#f2f2f2` (57), `#e5e5e5` (56), `#262626` (52).

**Takeaway:** build a neutral ramp first (`#fff`/`#fafafa` → `#f5f5f5` →
`#e6e6e6` → `#999`/`#666` → `#1a1a1a` → `#0a0a0a`), then choose one accent.
Do not start from a colored canvas unless "dark with neon glow", "cinematic
dark" or "playful & colorful" is explicitly the direction.

### Type

Fonts used as primary (top roles): Inter 129 as sans plus 34 as `inter` and 27
as `text`; Geist Mono 59, Geist 43, ui-monospace 41, IBM Plex Mono 34, JetBrains
Mono 21, Fragment Mono 13, Switzer 13, Suisse Intl 12 (×2 spellings), Instrument
Serif 11, saans 11, DM Mono 10, Roboto Mono 10, ui-sans-serif 10, Space Mono 9,
PP Neue Montreal 9. Monospace is a defining texture of the index: 446 records
carry a mono role.

**Font roles present:** `sans` in 967 records, `mono` in 446, `display` in 321,
`serif` in 301. A serif is an accent (editorial pull-quote, chapter opener,
customer quote), not usually the whole system.

**Free substitutes chosen most often** (how Refero maps commercial fonts to
loadable alternatives): Inter 603, DM Sans 192, IBM Plex Mono 147, Manrope 72,
Source Serif 4 56, Newsreader 55, Bodoni Moda 48, Instrument Serif 40, Lora 38,
Barlow Condensed 38, Roboto 28, Cormorant Garamond 25, Fraunces 22, Geist Mono
21, Space Grotesk 21, Inter Tight 19, Archivo 19, Libre Baskerville 18, Libre
Caslon Text 17, Roboto Mono 17.

Practical free stack mirroring the index: **Inter (or Geist) for text,
Inter Tight for display, Instrument Serif or Newsreader for serif accents, Geist
Mono or JetBrains Mono for code/metadata** — exactly the families tokenized in
`design-system/tokens.css`.

**Display sizes** (as recorded, top): 64px 110, 60px 85, 72px 84, 80px 79, 48px
71, 56px 52, 96px 42, 40px 23, 88px 22, 68px 21, 52px 19, 120px 16, 36px 16,
54px 14, 50px 12, 90px 12, 32px 11, 65px 10, 24px 10, 58px 10, 44px 10, 42px
10, 92px 10, 62px 10.

**Largest type size per record** in the compact catalog (n = 1,201; each
record keeps its first 8 typography roles): ≤40px 67 · 41–56px 223 · 57–72px
371 · 73–96px 269 · 97–120px 101 · >120px 170. So **57–96px is the modal hero
range** (640 records), and the long tail above 96px is real (271 records,
~23%).

**Tracking on display/hero/headline entries** (n = 1,576): negative 1,096,
zero/normal 426, positive or em-based 54. Tight negative tracking is the norm
at display sizes — pair large sizes with `letter-spacing: -0.02em` to `-0.06em`.

**Typography role names used most often** across entries: display 936, body 867,
heading 695, action 283, lead 278, card-heading 209, eyebrow 197, heading-lg
172, navigation 167, hero-support 154, statement 139, chapter 127, card-title
126, section-heading 124, caption 111, button 106, feature-heading 104, label
104, quote 84, support 82. This is a ready-made role list for a type scale.

### Category signals (case-insensitive regex over `site + description`)

Records matching: AI/agent 411 (`\bAI\b`, agent, assistant, copilot, LLM,
chatbot; 393 mention "AI" as a word) · fintech 108 · developer 107 · portfolio/
agency 90 · marketing 74 · productivity 64 · video/media 62 · security 46 ·
music/audio 40 · e-commerce 36 · health 36 · design tool 24 · education 21 ·
food 17 · travel 16 · gaming 9 · architecture 6.

**Takeaway:** AI/agent products, fintech and developer tools are the dominant
reference pool — the "AI startup", "Fintech" and "Developer tool" directions
in the atlas are the best-evidenced ones. Counts use word-bounded patterns: a
naive `AI` substring match hits 500 records versus 393 for `\bAI\b` alone
(+27%) and 411 for the combined AI/agent pattern (+22%), so treat them as
directional, not census data.

---

## 5. What to borrow for our own pages

1. **The specimen card.** For component/library pages, every card should show
   the real thing (live mini-preview + the palette/type it uses) instead of an
   icon. See `references/component-page-blueprint.md`.
2. **Palette dots + type specimen in one line.** Use in style/theme selectors
   or foundation pages: current accent, surface family, display face.
3. **The role list as a naming model.** `display / heading / lead / body /
   eyebrow / caption / action / label / quote / mono-annotation` maps directly
   onto `tokens.css` (`--text-*`, `.display`, `.lead`, `.eyebrow`).
4. **Neutral-first color system with one accent.** Matches
   `design-system/tokens.css`; the index provides the numbers.
5. **A data-driven style chooser.** When asked "pick a direction", find 2–3
   real records that match and extract their actual palette/type numbers; cite
   the record URLs. Use `research/refero/style-atlas.md` recipes.

## 6. Caveats

- Records describe **marketing pages** at a point in time. They omit app
  interiors, states, and responsive behaviour.
- Font names are detected from the site and may be branded/custom; always use
  the `substitute` when you need a loadable font.
- Some role keys in `fonts` are one-offs (`accent-serif`, `label-mono`).
- Mode estimate and keyword counts are heuristics; the catalog is the source of
  truth for any specific record.
- Do not copy logo, screenshot or font assets; extract colors, proportions and
  typography roles.

## 7. Sources

- https://refero.design/styles
- https://refero.design/styles/351495f1-7cdc-4bde-a189-6908bdf6097b
- https://api.refero.design/v1/styles?page=1 … `page=51`
- https://api.refero.design/v1/styles/9ebdf4f5-e978-4e1f-8c60-e5fdbd3b3c4a
- Local data: `research/refero/refero-styles-catalog.json`,
  `research/refero/refero-stats.json`
- Recipes: `research/refero/style-atlas.md`
