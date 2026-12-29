# Style Atlas — 44 Refero Directions as Build Recipes

Source: `https://refero.design/styles` (44 displayed style cards) plus the
1,201-record Refero catalog in `research/refero/refero-styles-catalog.json` and
aggregates in `research/refero/refero-stats.json`. Detailed analysis:
`research/refero.md`. Visual craft rules: `references/visual-foundations.md`.

**How to use this file**

1. Read `references/visual-foundations.md` §1 and pick the **vibe** that fits
   the audience and product truth (not your personal default).
2. Find the recipe below. Copy its **thesis** into your design brief; translate
   the palette and type notes into `design-system/tokens.css` roles (never raw
   hex in product code).
3. Pull 2–3 real records from the catalog that match and read their full
   `typography` and `surfaces` arrays before finalizing scale/elevation.
4. Add **one** layer from a secondary direction (e.g. "Premium dark × Hairline
   grid lines") to make it specific. One dominant idea, one supporting detail.

**Aggregate baseline (1,201 records) — use as a sanity check, not a rule**

- Mode: light ~683, dark ~199, unknown ~319. Light is the default; dark is a
  deliberate choice for developer tools, audio, finance, hardware, portfolios.
- Canvas/palette leaders: `#ffffff` (519), `#000000` (492), `#0a0a0a`,
  `#fafafa`, `#111111`. Neutrals cluster near white/black, not mid-gray.
- Accent hue entries: blue 1,162, neutral 527, green 493, orange 487, yellow
  359, red 344, teal 319, purple 303, pink 219. **Blue is the safe action
  color; lime/yellow, orange, green and coral are differentiators.**
- Type roles present: sans 967, mono 446, display 321, serif 301. Inter is the
  #1 substitute (603), then DM Sans (192), IBM Plex Mono (147), Manrope (72),
  Source Serif 4 (56), Newsreader (55), Bodoni Moda (48), Instrument Serif (40),
  Lora (38), Barlow Condensed (38).
- Display sizes (largest entry per record in the compact catalog, n = 1,201):
  57–72px for 371 records, 73–96px for 269, 41–56px for 223, >120px for 170.
  Negative tracking on 1,096 display/hero/headline entries vs 426 neutral.
  **Big type shrinks its tracking.**

**Quick chooser (taxonomy → recipes)**

| If the brief says… | Start with |
| --- | --- |
| Light, safe, human | 01 Friendly startup · 40 Calm & soft · 33 Minimal & clean |
| Light, editorial, expensive | 41 Swiss grid editorial · 30 Agency · 22 Huge serif headlines · 23 Mobile app landing |
| Warm/indie or craft | 24 Warm indie SaaS · 34 Cream & serif · 08 Playful & colorful · 17 Hand-drawn illustrations |
| Dark, technical, premium | 09 Premium dark · 28 Developer tool · 21 Dark with neon glow · 25 Cinematic dark |
| Loud, memorable | 04 Loud maximalist · 38 White with one accent · 07 Fashion brand · 02 Game studio |
| Detail-driven | 14 Hairline grid lines · 15 Everything rounded · 42 Bento grid · 29 Sharp corners · 43 Film grain & photos |
| Color-forward | 03 Acid lime accent · 32 Black with one accent · 39 Black & white only · 16 Deep forest green |

---

## A. Vibe-led directions

### 01 · Friendly startup
- **Thesis:** A warm, low-friction product that feels safe to try in the first 5 seconds.
- **Palette & type:** Off-white canvas (`#ffffff`/`#fafaf9`), near-black ink, one friendly action color (blue `#0075de`, green, coral) plus soft tinted washes (`#f6f5f4`, `#e6f3fe`, lilac `#eadbfa`). Geometric/neutral sans (Inter, DM Sans, Manrope) at 56–72px, weight 600–700, tracking −0.02 to −0.04em; body 16–18px; optional serif italic for quotes.
- **Layout & motion:** Centered promise over a real product visual; 12–20px radii; soft cards; human copy; 150–300ms fades/rises, small celebratory feedback on success.
- **Start from:** Notion record (paper canvas, blue `#0075de`, soft washes, 96px w600 display); Duolingo palette (navy `#042c60`, `#58cc02`, `#1cb0f6`).
- **Avoid:** Primary-color overload, clip-art, three accents competing.

### 02 · Game studio
- **Thesis:** High-energy entertainment brand where the art is the product.
- **Palette & type:** Near-black or saturated dark canvas with 2–3 electric accents (magenta, cyan, acid yellow); display type can be custom, heavy or condensed, 80–140px, often angled; body stays readable (15–16px).
- **Layout & motion:** Full-bleed key art, trailers, character cards, diagonal cuts/overlap; motion is theatrical (parallax, video, WebGL) but navigation and CTAs remain obvious.
- **Start from:** Dark-canvas records with large display sizes (>96px); inspect `surfaces` for gradient/glow layers.
- **Avoid:** Losing playability/scannability in effects; 24/7 autoplay video; noisy nav.

### 03 · Acid lime accent
- **Thesis:** Restrained base + one high-visibility acid color creates instant recall.
- **Palette & type:** Near-black canvas (`#08090a`, `#0a0a0a`) or clean white, neutral ink, **one** acid accent around `#ccff00`–`#e4f222`; accent only on key numbers, one CTA, highlights or proof cards. Neutral sans w500–600 for display; mono for technical labels.
- **Layout & motion:** Dark instruments/product frames, generous empty space so the acid reads as signal; crisp 8–12px radii or sharp corners; motion minimal, accent may flash once on change.
- **Start from:** Linear (`#08090a`, acid `#e4f222`, instrument panels `#0f1011`/`#101112`, display 64px w510); Robinhood (`#000000`, `#ccff00`).
- **Avoid:** Acid as body text on white (contrast); more than one acid element per viewport; acid buttons everywhere.

### 04 · Loud maximalist
- **Thesis:** Pop energy: color, type and stickers colliding on purpose — with a strict grid underneath.
- **Palette & type:** Warm off-white or bright canvas with 4–6 saturated colors used as flat blocks; heavy display type (sometimes condensed/uppercase) 64–120px; mono or small caps for labels. Think Gumroad (`#f4f4f0`, `#ffc900`, `#ff90e8`, `#f1f333`, `#dc341e`).
- **Layout & motion:** Sticker badges, rotated cards, thick borders, big emoji/icons, product-in-hand photos; playful micro-motion and hover wiggles.
- **Start from:** Gumroad record; Maxima Therapy palette (`#f3efe0`, `#2668fd`, `#fd4401`, `#fdcb40`, `#00b351`).
- **Avoid:** Noise without hierarchy — pick 1 primary CTA and 1 headline even if everything else is loud; accessibility contrast.

### 05 · Retro web
- **Thesis:** Nostalgia for early web/OS eras, used as a deliberate brand layer.
- **Palette & type:** Beige/cream or CRT-dark canvas, primary colors, monospace/pixel or geometric display (pixel fonts like Silkscreen/Doto for accents); dither patterns, 1px borders, window chrome.
- **Layout & motion:** Fake OS windows, browser chrome, marquees or pixel cursors, hard-edged shadows (no blur), stepped animation; keep real HTML semantics underneath.
- **Start from:** Inspect pixel-font records (`GeistPixelSquare`, `Doto`, `LCDDot`) in the catalog; Vercel's pixel proof numerals are a modern minimal version.
- **Avoid:** Making text unreadable; using pixel fonts for body; unlicensed game art.

### 06 · Uppercase type
- **Thesis:** Typographic authority: everything uppercase, tracked out, and confident.
- **Palette & type:** Black/white or dark canvas with one accent; uppercase display/headers (60–120px) tight leading, labels/eyebrows in mono/small caps with +0.08 to +0.16em tracking; body sentence case for readability.
- **Layout & motion:** Big stacked headline words, full-width rules, grid or editorial columns; motion via masked line reveals (once), no bouncy easing.
- **Start from:** Records with `Uppercase type`; Vercel/Raycast mono eyebrow style (`0.12em`).
- **Avoid:** Uppercasing long body paragraphs; losing hierarchy when every line shouts.

### 07 · Fashion brand
- **Thesis:** Editorial restraint: huge imagery, thin type, lots of air, almost no UI.
- **Palette & type:** Black/white/bone monochrome with one seasonal accent or none; high-contrast serif or wide-tracked sans display (often 72–160px, light weight, leading 0.9–1.0); tiny uppercase labels.
- **Layout & motion:** Full-bleed photography/video, asymmetric grids, slow transitions (600–900ms), image wipes/masks, minimal buttons (text + underline). Lookbook and product pages stay fast.
- **Start from:** Slash (`#040406`, `#000000`, gold `#ae9357`, `#fff0cc`, Bodoni-style serif).
- **Avoid:** Heavy gradients, stickers, dense copy; sacrificing performance for giant videos.

### 08 · Playful & colorful
- **Thesis:** Joy as a product feature — rounded shapes, bright flat color and friendly motion.
- **Palette & type:** White or pale canvas, 3–4 bright hues (green, blue, yellow, pink) used in illustrations/cards; rounded sans (Nunito, DM Sans, Manrope) with tight-ish tracking, 56–72px; heavy 700–800 weights for headlines.
- **Layout & motion:** Rounded cards (16–28px), pill buttons, illustrated scenes, mascots; springy hover/press, confetti-like success; illustrated empty/error states.
- **Start from:** Duolingo palette; Maxima Therapy palette; Friendly startup layout with more color.
- **Avoid:** Childish clutter; too many hues in one card; unreadable pastel text.

### 09 · Premium dark
- **Thesis:** A dark instrument panel: near-black canvas, precise light, one accent, product as the hero.
- **Palette & type:** `#08090a`–`#0d0f12` canvas (never pure `#000` alone), layered surfaces (`#0f1011`, `#14161a`), 1px translucent borders, ink `#f7f8f8`/`#e5e5e6`, one accent (brand blue, acid, coral); Inter/Geist/Instrument-like sans at 56–72px w500–600 with tight tracking; mono for labels/stats.
- **Layout & motion:** Centered or left headline over a framed app window/3D object with soft radial light; 10–16px radii; frosted-glass nav/cards; subtle 200–300ms transitions, hover glow, thin scroll-linked highlights.
- **Start from:** Linear (acid `#e4f222` + instrument panels); Raycast (coral `#ff6363`, smoked glass, luminous frame); Mercury (`#171721`, `#5266eb`); Shade (`#000000`, `#131315`, violet `#6c4bc8`).
- **Avoid:** Pure black + neon everywhere; low-contrast gray text; glow behind every card.

### 10 · 3D objects
- **Thesis:** A tangible hero object (product, abstract shape, device) carries the brand; the page is the stage.
- **Palette & type:** Object colors drive accents; canvas light, dark or gradient; UI chrome quiet (neutral ink, minimal accent). Sans display 56–80px, simple body.
- **Layout & motion:** One large 3D object (R3F or Shaders) with orbit/scroll response, soft studio lights; real product screenshots or specs around it; object pauses offscreen and respects reduced motion.
- **Start from:** `references/shader-backgrounds.md` (R3F vs Shaders vs Vanta), `research/react-three-fiber.md`; records with `3D objects` + dark canvas.
- **Avoid:** Multiple WebGL canvases; a heavy scene as the only hero; no fallback image.

### 11 · Bold sans headlines
- **Thesis:** One oversized, tightly tracked sans statement does the work.
- **Palette & type:** Any canvas; palette kept small (ink + 1 accent). Headline 72–120px, weight 600–800, leading 0.92–1.0, tracking −0.03 to −0.06em, often two lines mixing ink and accent words (see Vercel at −0.06em, Linear at −0.022em, Notion at −4.6px on 96px); body 16–18px.
- **Layout & motion:** Headline near the top with the product visual immediately below; word-by-word or line masks on load; generous vertical rhythm.
- **Start from:** Vercel, Linear, Notion display entries; 57–96px bucket (596 records).
- **Avoid:** Long headlines that wrap to 4+ lines on mobile (use clamp + 2-line max); low x-height fonts at light weights.

### 12 · Fintech
- **Thesis:** Trustworthy precision: calm canvas, tabular numbers, one confident brand color.
- **Palette & type:** Light neutral canvas (`#fafafa`) or deep navy/charcoal dark (`#171721`), ink, one trust color — blue, violet, emerald — plus status green/red used strictly for data; sans (Inter, Geist) with tabular numerals, 48–64px display; mono for amounts, tickers, dates. Serif accents occasionally for editorial wealth tone (see Robinhood's serif).
- **Layout & motion:** Dense-but-ordered product screenshots: cards, charts, tables; 8–14px radii, fine borders; low-key motion (number tickers, chart draw-once).
- **Start from:** Mercury (`#171721`, `#272735`, `#5266eb`); Vercel (clarity/restraint); Linear (developer-finance crossover).
- **Avoid:** Playful gradients on financial data; fake urgency; red/green as the only signal.

## B. Color-led directions

### 13 · Black with one accent
- **Thesis:** Maximum contrast, minimal palette: black stage, white type, one saturated accent.
- **Palette & type:** `#000000`/`#0a0a0a` canvas, `#ffffff` ink, accent used <10% of pixels. Display sans 64–96px tight or huge serif; mono labels optional.
- **Layout & motion:** High-contrast sections, one accent CTA/line/number; motion restrained (fades, hover color swaps).
- **Start from:** Robinhood (`#000000` + `#ccff00`); Pryzm (`#000000`, `#171717`, `#e5e5e5`).
- **Avoid:** Accent-colored large surfaces that flip the palette; gray-on-black body text below 4.5:1.

### 14 · Hairline grid lines
- **Thesis:** Blueprint precision: a visible 1px grid/border system makes the layout feel engineered.
- **Palette & type:** Light paper or dark canvas, ink, 1px borders at low-alpha (`rgba(0,0,0,.08)` / `rgba(255,255,255,.12)`), one accent; mono for coordinates/labels, sans or serif for display; grid columns/gutters shown via rules.
- **Layout & motion:** 12-column visible grid, boxed sections, corner ticks, crosshair labels; motion minimal; numbers/counters in mono.
- **Start from:** Vercel proof/engineering grids; Raycast "technical drawing field"; design-system docs direction in `references/component-page-blueprint.md`.
- **Avoid:** Grid lines competing with content; too many border weights.

### 15 · Everything rounded
- **Thesis:** Soft, friendly geometry: pills, squircle cards, generous radii across the whole UI.
- **Palette & type:** Light canvas or soft pastel; friendly sans (DM Sans, Manrope, Inter) 48–72px w600–700; mono sparingly.
- **Layout & motion:** Radii 16–32px on cards, full pills on buttons/chips/inputs, circular icons/avatars; soft shadows; springy but small motion.
- **Start from:** Friendly startup records; `--radius-2xl/3xl` in `design-system/tokens.css`.
- **Avoid:** Rounding dense data tables (use `--radius-card` only for containers); huge radii on small controls that look like blobs.

### 16 · Deep forest green
- **Thesis:** Grounded, sustainable, premium calm built on dark greens.
- **Palette & type:** Canvas `#0f1f17`–`#14261c` or cream with forest ink; accents sage/moss/lime sparingly, warm cream text; serif or humanist sans display; mono for field labels.
- **Layout & motion:** Editorial photography, generous whitespace, quiet cards, thin botanical line work; slow fades.
- **Start from:** Dark-canvas catalog records with green accents (search `accents` for `#1|#2|#3` greens); pair with `Cream & serif` for light variant.
- **Avoid:** Neon green on forest; making all text cream (hierarchy).

### 17 · Hand-drawn illustrations
- **Thesis:** Human imperfection signals approachability and craft.
- **Palette & type:** Paper cream/white canvas, ink line color, 2–3 flat illustration colors; hand-drawn/brush or humanist display; body clean sans.
- **Layout & motion:** Spot illustrations for empty/error/onboarding, squiggly underlines/arrows, annotated diagrams; draw-on SVG strokes once, wiggle on hover.
- **Start from:** Warm indie SaaS + Cream & serif base; illustration styles in catalog `Hand-drawn illustrations` tag.
- **Avoid:** Mixing many illustration styles; decorative doodles that reduce legibility.

### 18 · AI startup
- **Thesis:** A calm, credible AI product: real interface output as proof, not sci-fi clichés.
- **Palette & type:** Often light/neutral canvas with one brand hue (blue, violet or emerald) or dark studio with a single luminosity; Inter/Geist/Söhne-like sans 56–72px w500–600, tight tracking; mono for prompts, model names, tokens, logs.
- **Layout & motion:** Composer + streaming output demos, chat/agent interface fragments, skeletons of real workflows, output cards; subtle streaming caret/shimmer; grids and soft grain rather than purple orbs.
- **Start from:** Notion (AI workspace), Linear, Vercel; for UI patterns see `references/agent-ai-ui-patterns.md`.
- **Avoid:** Purple→blue gradient + robot imagery; fake "magic" sparkles; unlabeled generated content.

### 19 · E-commerce
- **Thesis:** Product-first: imagery sells, the interface disappears.
- **Palette & type:** White or warm neutral canvas, ink, one sale/accent color; display sans or serif depending on category; mono/small caps for prices/specs; strong product photography.
- **Layout & motion:** Large product visuals, tight grid, sticky add-to-cart, filter drawers; hover zoom/swatches; motion functional.
- **Start from:** Records tagged ecommerce; warm editorial base (`Cream & serif`).
- **Avoid:** Auto-rotating carousels that hide products; multiple competing CTAs per product card.

### 20 · Dark with neon glow
- **Thesis:** Night-mode arcade: saturated neon light against deep dark, used with restraint.
- **Palette & type:** `#05060a`–`#0b0d12` canvas, neon cyan/magenta/violet, white ink; bold display sans or techno/mono headings 64–110px.
- **Layout & motion:** Glowing orbs/beams/grids behind glass cards, luminous borders, hover glow, cursor trails; motion can be richer but stays 60fps and pauses offscreen.
- **Start from:** Shaders aurora/grid/neon effects (`research/shaders.md`), React Bits backgrounds (`research/react-bits.md`), Aceternity backgrounds (`research/aceternity-ui.md`); be careful with dark + neon in `research/refero.md` records.
- **Avoid:** Neon text for long copy; 3+ glow colors; glow on every component.

### 21 · Huge serif headlines
- **Thesis:** Editorial confidence: an oversized serif voice makes the brand feel published.
- **Palette & type:** Cream/paper or deep dark canvas; ink or bone text; one restrained accent. Serif display 72–160px, leading 0.9–1.05, tracking −0.02 to −0.04em, often italic for one word; pair with neutral sans body or mono labels. Free substitutes: Instrument Serif, Newsreader, Bodoni Moda, Source Serif 4, Fraunces, Lora.
- **Layout & motion:** Asymmetric editorial grids, big pull quotes, line-mask reveals; slow, elegant easing; refined image treatment.
- **Start from:** Records with serif display (Notion's Lyon Text, Mixpanel's ABC Arizona, Robinhood's Martina Plantijn); `Cream & serif` recipe.
- **Avoid:** Serif at small sizes with low contrast; too many italic words; serif body copy over 3 lines.

### 22 · Mobile app landing
- **Thesis:** The phone is the hero; the page sells one app experience.
- **Palette & type:** App's own palette; clean sans 48–64px; app-store badges and platform cues; short benefit lines.
- **Layout & motion:** Device mockups (iPhone/Android frame), app screens with real content, floating UI snippets, scroll-driven screen transitions; sticky download CTA; QR code for desktop visitors.
- **Start from:** `design-system/components.css` `.browser-frame` adapted with phone shell; Cult UI device mockups (`research/cult-ui.md`).
- **Avoid:** Fake app screenshots with lorem; 10 phone mockups at once; ignoring desktop.

### 23 · Warm indie SaaS
- **Thesis:** Small-team warmth: warm paper, ink, one saturated accent, honest copy.
- **Palette & type:** Warm off-white `#f7f5f2`/`#faf8f5`, warm ink `#1e1919`, brand accent (blue, orange, green, magenta); serif or humanist display mix; mono for metadata. See Dropbox (`#f7f5f2`, `#1e1919`, `#0061fe`, `#cd2f7b`).
- **Layout & motion:** Bento or feature rows, real screenshots, founder voice, hand-written annotations; gentle hover lifts and small replayed demos.
- **Start from:** Dropbox, Notion page fields; satisfy with `--color-bg` warm override + `--color-highlight` accent.
- **Avoid:** "Warm" becoming beige-on-beige low contrast; fake hand-drawn fonts for body.

### 24 · Cinematic dark
- **Thesis:** A film grade for the web: deep near-black, one warm metallic accent, dramatic imagery.
- **Palette & type:** `#040406`/`#000000` canvas, black surfaces, warm gold/bronze accent (`#ae9357`, `#cd8939`, `#fff0cc`), white/gray ink; serif display (Bodoni-style) or condensed sans, 72–140px, tight leading; letterspaced small caps labels.
- **Layout & motion:** Full-bleed video/stills with dark gradients, centered title cards, slow parallax/wipes, 500–900ms easing; sparse navigation.
- **Start from:** Slash record (`#040406`, `#000000`, `#ae9357`, `#fff0cc`, `#cd8939` + serif).
- **Avoid:** Low-contrast dark-on-dark text; videos that block LCP; gold everywhere.

## C. Type & detail-led directions

### 25 · Quiet luxury
- **Thesis:** Expensive calm: lots of space, refined serif/sans, muted natural palette, whisper-quiet motion.
- **Palette & type:** Bone/ivory/cream, charcoal or deep brown, muted gold/sage/clay accent; refined serif display 56–96px light weights, wide tracking on labels; sans/neutral body; mono rarely.
- **Layout & motion:** Asymmetric editorial spacing, large imagery, hairline rules, no gradients; fades/soft image scale (1.03) on scroll; one CTA in the entire view.
- **Start from:** `Cream & serif`, `Huge serif headlines`, Slash without neon; high passage of whitespace.
- **Avoid:** Gold + black cliché without typographic craft; tiny low-contrast labels; carousels.

### 26 · Music & audio
- **Thesis:** Sound made visible: rhythm in the layout and motion.
- **Palette & type:** Dark canvas (or saturated album-art color), electric accents; heavy/expressive display, condensed or expanded widths; mono for timecodes; waveform motifs. Records like Splice, Stable Audio use dark.
- **Layout & motion:** Player bars, waveform visualizers, album/artist grids, marquee text; motion synced to audio or pulse (Web Audio API + Canvas), pausing when hidden.
- **Start from:** R3F/Shaders for visualizers, Fragments/HeroUI Voice components (`research/fragments-ui.md`, `research/heroui.md`); `research/refero.md` dark audio records.
- **Avoid:** Autoplay audio; visualizers that ignore reduced motion; hiding play controls.

### 27 · Developer tool
- **Thesis:** Show the real thing: terminal, code, data, latency, and honest docs.
- **Palette & type:** Dark `#07080a`–`#0d1117` or light docs; mono first-class (Geist Mono, IBM Plex Mono, JetBrains Mono) for code, labels, counters; sans for prose; one accent for actions/links/focus. Display 48–64px w500–600.
- **Layout & motion:** Real code blocks with copy buttons, terminal windows, request/response panels, charts; bento feature grids; subtle cursor/terminal animations; no marketing fluff.
- **Start from:** Linear, Vercel, Raycast; `research/refero.md` top fonts; `design-system/components.css` `.browser-frame`.
- **Avoid:** Illegible code font sizes (<13px); fake terminal output; dark theme without syntax contrast.

### 28 · Architecture studio
- **Thesis:** Portfolio as gallery: projects are the hero, the interface is a frame.
- **Palette & type:** White/bone or concrete gray, black ink, no accent color; large light or condensed grotesque/neo-grotesque display (48–96px), small uppercase labels, detailed captions.
- **Layout & motion:** Grid indexes with project metadata (year, location, typology), full-bleed photography, generous margins, crossfade/slow image transitions; monochrome.
- **Start from:** Minimal & clean + Hairline grid lines + Swiss grid editorial; catalog `architecture` records (rare: ~6 descriptions match).
- **Avoid:** Decorative color, heavy UI chrome, slow image loading without placeholders.

### 29 · Sharp corners
- **Thesis:** Engineered, no-nonsense: 0–4px radii, visible edges, grid discipline.
- **Palette & type:** Any palette, often monochrome + one accent; mono/small caps labels, grotesque display 56–72px; tabular data.
- **Layout & motion:** Hard 1px borders, tables, boxed modules, hairline dividers, tick marks; minimal easing, no bounces.
- **Start from:** Vercel, Linear panels, technical docs; set `--radius-control: 2px`, `--radius-card: 4px`.
- **Avoid:** Sharp corners combined with soft blurry shadows (mixed signals).

### 30 · Editorial magazine
- **Thesis:** The page reads like a beautifully designed publication.
- **Palette & type:** White/cream paper, black ink, one spot color (red/orange/cobalt); high-contrast serif headlines (Newsreader, Bodoni Moda, Source Serif 4), sans captions/mono metadata; multi-column layouts.
- **Layout & motion:** 12-column magazine grid, drop caps, pull quotes, folio numbers, rules; subtle page-turn/line reveals; articles readable at measure 60–75ch.
- **Start from:** Refero's `Editorial magazine` category; Notion's testimonial serif; Robinhood's serif moments.
- **Avoid:** Columns too narrow on mobile; long serif body without line spacing; parallax on text.

### 31 · Agency
- **Thesis:** A showreel of capability: bold type, project work, confident personality.
- **Palette & type:** High contrast (black/white + one electric accent) or full-color collage; huge display type 96–160px, custom/condensed/expanded; kinetic marquees of words.
- **Layout & motion:** Case-study cards with autoplay muted video on hover, horizontal scroll galleries, cursor effects (custom pointer, magnetic buttons), bold section numbering; heavier scroll choreography (Lenis/GSAP).
- **Start from:** `research/showcase/lenis-showcase.md` for mood; Aceternity/Cult UI interactions (`research/aceternity-ui.md`, `research/cult-ui.md`).
- **Avoid:** Fancy cursor effects breaking touch/keyboard; slow-loading videos; mystery-meat navigation.

### 32 · Minimal & clean
- **Thesis:** Remove until only the promise, the product and the next action remain.
- **Palette & type:** White/off-white canvas, near-black ink, gray hierarchy, one accent; Inter/Geist/Söhne-like sans 56–72px, tight tracking, body 16–18px; a single mono label if technical.
- **Layout & motion:** Strong grid, large whitespace, one idea per section, simple buttons, 8–12px radii, border-first cards; reveals once, 200–300ms.
- **Start from:** Vercel, Linear (light variant), Notion; `design-system/tokens.css` defaults are close to this.
- **Avoid:** "Minimal" as an excuse for no hierarchy or generic copy; empty space without rhythm.

### 33 · Cream & serif
- **Thesis:** Warm paper + serif = calm, trustworthy, human, editorial.
- **Palette & type:** Cream `#f7f5f2`/`#f3efe0`/`#faf6ee`, espresso/ink text, muted accent (terracotta, forest, navy); serif display (Instrument Serif, Newsreader, Lora, Source Serif 4) 56–96px with one italic accent word; sans body or mono labels.
- **Layout & motion:** Book-like measure, pull quotes, thin rules, warm product frames; gentle fades, underline reveals.
- **Start from:** `Warm indie SaaS`; Slash/Notion serif roles; Maxima Therapy's `#f3efe0`.
- **Avoid:** Cream + low-contrast tan text; serif everywhere including buttons/tables.

### 34 · Monospace & terminal
- **Thesis:** The product speaks in code; the UI feels like a precise console.
- **Palette & type:** Terminal dark (`#0a0a0a`, `#0d1117`) or paper light; mono (Geist Mono, IBM Plex Mono, JetBrains Mono, Fragment Mono) for headings/labels/commands; sans reserved for long prose. Display 48–72px mono with tight tracking or uppercase.
- **Layout & motion:** Command bars, window frames, ASCII/diagram accents, blinking caret (sparingly), prompt-style CTAs (`$ install …`), status dots; typing animations only for short strings.
- **Start from:** Vercel's Geist Mono signature, Raycast utility labels, Linear's Berkeley Mono → IBM Plex Mono.
- **Avoid:** Mono for paragraphs; fake terminals; blinking elements that ignore reduced motion.

### 35 · Portfolio
- **Thesis:** The work and the person are inseparable; the site itself is proof of craft.
- **Palette & type:** Often dark, black/white or one strong personal color; display type can be expressive; small bio typography; mono for indexes/years.
- **Layout & motion:** Project index with hover previews, case-study pages with before/after and outcomes, about page with photo and voice; scroll reveals, optional Lenis inertia; every project has a result and role.
- **Start from:** `research/showcase/lenis-showcase.md`; `Agency` + `Minimal & clean`.
- **Avoid:** Hover-only project navigation (touch/keyboard); mystery nav; unlabeled experiments without context.

### 36 · Type foundry
- **Thesis:** The typeface specimen is the interface.
- **Palette & type:** Neutral white/black/bright color block canvas; typography at extreme sizes, weights and widths; live specimen inputs, glyph grids, size sliders, waterfall text.
- **Layout & motion:** Interactive testers (type to preview), variable-font axes sliders, comparing weights side by side; animation only to demonstrate type behavior; keyboard editing works.
- **Start from:** Vercel's GeistPixelSquare proof; uppercase type + Swiss grid; type-test components.
- **Avoid:** Heavy images of type instead of live text; sliders without labels/values; tiny preview text.

### 37 · Big product screenshots
- **Thesis:** The product is beautiful; put it on stage at full size.
- **Palette & type:** Quiet neutral canvas (white, `#fafafa`, or dark), ink, one accent; product UI supplies color; display 48–64px, short supporting copy.
- **Layout & motion:** Browser/app frames scaled large with real content, tilted or layered with soft shadows/glow; one screenshot per section with annotations/callouts; subtle parallax/tilt; screenshots must be crisp at 2x and lazy-loaded.
- **Start from:** Notion, Vercel floating windows, Raycast luminous demonstrations; `.browser-frame` in `design-system/components.css`.
- **Avoid:** Illegible tiny text inside screenshots; fake data; 8 screenshots stacked without cropping logic.

### 38 · White with one accent
- **Thesis:** Clean white stage, black ink, and a single saturated accent guiding every action.
- **Palette & type:** `#ffffff` canvas, `#0a0a0a`/`#111` ink, accent (brand blue, orange, lime, emerald) only on CTA/links/highlights; neutral sans display 56–72px, body 16–17px; mono labels optional.
- **Layout & motion:** Generous white space, one CTA per section, simple cards with subtle borders, 8–14px radii; 150–250ms transitions.
- **Start from:** Vercel (`#fafafa`, `#0072f5`, `#e93d82`), Notion (white + `#0075de` + coral).
- **Avoid:** Accent-colored sections that dilute the signal; gray text below AA; too many outlined buttons.

### 39 · Black & white only
- **Thesis:** No color at all — hierarchy comes from type, weight, scale and space.
- **Palette & type:** `#000`/`#fff` plus a grayscale ramp; expressive display type, serif or sans; mono for labels; imagery in B&W or duotone.
- **Layout & motion:** Strong grid, dramatic scale contrasts, inversions between sections; hover inversions; motion reduced to opacity/translate.
- **Start from:** `Editorial magazine` + `Swiss grid editorial`; photography-led fashion/portfolio.
- **Avoid:** Flat all-gray pages with no focal point; relying on color for status (use icons/text).

## D. Layout-led directions

### 40 · Calm & soft
- **Thesis:** Low-arousal, considerate design for focus, sleep, wellness, finance-adjacent calm.
- **Palette & type:** Soft off-white/sage/sand/lavender-tinted neutrals, muted ink (not pure black), gentle accent (sage, dusty blue, terracotta); humanist sans or soft serif 44–60px, light-to-regular weights; generous leading.
- **Layout & motion:** Rounded cards, soft shadows, lots of air, small illustrations, slow fades (300–400ms), no bouncing; consider `prefers-reduced-motion` as a feature.
- **Start from:** `Cream & serif` + `Everything rounded`; muted palettes in catalog records.
- **Avoid:** Low contrast (soft ≠ washed out); pastel everywhere with no primary action.

### 41 · Swiss grid editorial
- **Thesis:** International Typographic Style: strict grid, sans-serif clarity, asymmetric balance.
- **Palette & type:** White/bone paper, black ink, one red/orange/blue accent; neo-grotesque sans (Inter, Helvetica-like, Archivo) at 48–96px, tight leading and tracking; small mono/grotesque captions; flush-left text.
- **Layout & motion:** Visible 12-column grid, large numbers/indices, hairline rules, generous margins, images aligned to columns; transitions are quick and precise (no bounce); use `font-variant-numeric: tabular-nums` for indexes.
- **Start from:** `Hairline grid lines` + `Editorial magazine`; Vercel proof section; design-system docs direction.
- **Avoid:** Centering everything; decorative gradients; too many font weights.

### 42 · Bento grid
- **Thesis:** Modular value: a tight grid of differently-sized cells, each proving one thing.
- **Palette & type:** Neutral canvas, cards in 2–3 surface tones, one accent per grid used sparingly; sans 20–32px card titles, 14–16px text; mono for stats.
- **Layout & motion:** 12-col (desktop) grid with 2×2 hero cell, 1×1 and 2×1 cells, consistent 12–20px radii/gaps; each cell has one idea (metric, mini demo, quote, integration); hover borders; optional spotlight. Collapse to 1 column on mobile.
- **Start from:** `design-system/components.css` `.bento`; Notion/Linear feature sections.
- **Avoid:** Equal-sized cells (that's just a card grid); 12 tiny cells with no hierarchy; empty decorative tiles.

### 43 · Film grain & photos
- **Thesis:** Tactile, analog warmth: grain, photography and muted color grading over digital surfaces.
- **Palette & type:** Warm muted palette over photo; ink/cream UI; accent pulled from photos; editorial serif or grotesque display 56–88px; small caps labels.
- **Layout & motion:** Full-bleed duotone/warm-graded photography, grain overlay (CSS/SVG/WebGL at low opacity), letterboxed image bands, slow parallax/scale; keep grain static or animate cheaply (SVG noise or CSS), never full-resolution animated PNG.
- **Start from:** `Cinematic dark` (dark) or `Warm indie SaaS` (light); Shaders `FilmGrain` (`research/shaders.md`); grain recipe in `references/shader-backgrounds.md`.
- **Avoid:** Grain over body text; heavy grain videos on mobile; muddy low-contrast photos.

### 44 · Hardware product
- **Thesis:** The object is the hero: precision renders, specs and drama in light and shadow.
- **Palette & type:** Black or near-black stage (or pure white studio), metallic/product colors, minimal accent (often none); sleek grotesque or expanded sans 56–80px, tight tracking; mono for specs.
- **Layout & motion:** Macro renders/hero shots, scroll-driven rotations/zooms (R3F or video sequences), pinned spec reveals, exploded diagrams, comparison tables; motion serves product understanding.
- **Start from:** Apple record (`#000000`, `#1d1d1f`, `#0071e3`, `#2997ff`); R3F/Shaders for product renders; `Big product screenshots` base.
- **Avoid:** Fake 3D when a real photo/video is clearer; long pinned intros that trap scroll; low-power fallbacks missing.

---

## Combining directions safely

- **Pick 1 dominant style + 1 detail layer** (e.g. `White with one accent` + `Hairline grid lines`; `Premium dark` + `Monospace & terminal`; `Cream & serif` + `Bento grid`).
- **Keep shared craft rules** from `references/visual-foundations.md`: one accent, one type voice (3 families max), 4px spacing scale, contrast ≥ 4.5:1, visible focus, reduced-motion fallback.
- **Don't mix two loud directions** (Loud maximalist + Dark with neon glow) — they fight for attention and usually signal an undecided brief.
- **Translate to tokens, not hex:** map your palette to `--color-bg`, `--color-surface-*`, `--color-text*`, `--color-border*`, `--color-primary*`, `--color-highlight*` and the status roles in `design-system/tokens.css`. If a direction needs a new role (e.g. acid proof surface), add a semantic token, not a hard-coded color.
- **Steal the reasoning, not the brand:** copy the palette logic, scale relationships, surface hierarchy and motion restraint; never the logo, proprietary font files, copy or images.

## Related files

- `research/refero.md` — full analysis, API, record structure, example records.
- `research/refero/refero-styles-catalog.json` — 1,201 records to search for examples.
- `references/visual-foundations.md` — hierarchy, type, color, spacing, shape, motion diagnostics.
- `references/anti-patterns.md` — what to reject before shipping.
- `references/landing-page-blueprint.md` / `references/component-page-blueprint.md` — how to apply the direction to those pages.
