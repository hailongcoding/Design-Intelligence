# Landing Page Blueprint

Section-by-section construction guide for marketing pages: product launches,
SaaS homepages, waitlists, portfolios, dev tools. Read `landing-page-craft`
first; pair this with `conversion-and-copy.md` for the words and
`visual-foundations.md` / `research/refero/style-atlas.md` for the look.

The examples use the primitives in `design-system/components.css`
(`.site-header`, `.section-head`, `.hero*`, `.card`, `.bento`, `.pricing-card`,
`.faq`, `.site-footer`, `.btn`) and tokens in `design-system/tokens.css`.

---

## 1. Page shape: one argument, five beats

A landing page is an argument. Every page needs these beats in some order;
sections can be merged, dropped, or reordered but not skipped:

1. **Hook** — what is it, for whom, why should I care? (hero)
2. **Credibility** — why should I believe you? (proof strip, real product UI,
   metrics, logos, quotes)
3. **Mechanism** — how does it work / what exactly do I get? (capabilities,
   how-it-works, bento, interactive demo)
4. **Objection handling** — what stops me? (security, pricing, migration,
   guarantees, FAQ, comparison)
5. **Action** — what do I do now? (CTA band, pricing CTA, footer)

If a section does not serve one of these beats, cut it. Typical length for a
focused SaaS page: **7–11 sections, ~1,200–2,000 words**; developer tools and
editorial pages can be shorter; pricing/comparison pages longer.

### Choose a narrative spine

| Spine | Best for | Sequence |
| --- | --- | --- |
| **Product-led** | clear SaaS product with visible UI | Hero with UI → proof strip → 3–4 capability sections (alternating copy/visual or bento) → how it works → integrations/testimonial → pricing or CTA → FAQ → footer |
| **Outcome / pain-led** | crowded category, strong pain | Hero naming the pain and outcome → "the old way vs new way" → product mechanism → proof (case study/metric) → features/controls → pricing → FAQ → CTA |
| **Editorial / idea-led** | brand, studio, portfolio, opinionated product | Oversized type/essay hero with one image → numbered principles → selected work/proof → founder quote/letter → single CTA → minimal footer |
| **Waitlist / pre-launch** | not yet shipped | Sharp positioning hero + waitlist form → 2–4 concrete "what it will do" moments → who it is for / not for → founder note → referral/proof (only if real) → FAQ. Never fake testimonials, counters, or logos. |
| **Developer tool** | API, SDK, CLI, infra | Hero with install snippet/API example + docs CTA → quickstart steps → code/API feature sections → performance/security facts → integrations → pricing (usage) → FAQ → CTA |
| **Agent / AI product** | agents, copilots, automation | Outcome hero + real interaction (prompt → plan → approval → result) → trust & control (permissions, sources, audit, privacy) → differentiators → integrations → proof → CTA. A vague glowing orb is not a product visual. |
| **Hardware / physical** | device, gadget, premium object | Cinematic product image/video hero → 3–4 detail highlights (bento/spec strip) → specs table → price/availability CTA → shipping/returns/warranty → FAQ |
| **Marketplace / commerce** | two-sided or catalog | Hero with search/category entry → popular/featured grid → how it works → trust/guarantees → seller or buyer story → final CTA |

Write the spine down (section list + one-line job per section) before writing
HTML. Pick sections from the catalog in §3.

---

## 2. Global frame

### Announcement bar (optional)
- **Job:** real news only — launch date, new feature, conference, price change.
- Max one line; dismiss button (`aria-label="Dismiss announcement"`), remembered
  in `localStorage`; the whole bar is not a link — just the message/CTA.
- Example: `v2.0 is out: streaming tool results and run traces → Read the changelog`.
- If there is no real news, skip it. Fake urgency ("Sale ends tonight!") erodes
  trust.

### Header / navigation
- **Anatomy:** brand left, 3–5 top-level links, theme toggle if applicable,
  one primary CTA right. For apps: "Log in" (quiet) + "Start free" (primary).
- **Sticky behavior:** `.site-header` gains `.is-scrolled` (border + backdrop)
  after ~8px; keep height stable to avoid layout shift.
- **Mobile:** brand + menu button opening a real drawer/dialog with focus trap,
  Esc to close, close button, body-scroll lock, links ≥ 44px tall; CTA visible.
- **Labels:** short, concrete — Product, Docs, Pricing, Customers, Changelog,
  Company. Avoid "Solutions" mega-menu unless there are genuinely many
  audiences.
- **Skip link** first focusable element: `Skip to main content`.

### Footer
- 3–5 link columns (Product, Resources, Company, Legal), short brand line,
  status link ("All systems operational" only if real), theme note, copyright.
- Newsletter only if it will actually be sent. Social links: no icon-only
  links without `aria-label`.
- Keep it quiet; the final CTA band above it does the selling.

### Recurring CTAs
- One primary conversion verb across the page. Header CTA, hero CTA, pricing
  CTA and final band CTA all point to the same action (e.g., start free /
  join waitlist / book demo).
- Secondary CTA is always a quiet text/outline link ("Read the docs",
  "See how it works"), never a second filled button.
- Say what happens next: "Free to start · no card required" beats "Submit".

---

## 3. Section catalog (blueprints)

Each blueprint: **job → anatomy → copy slots → design notes**.

### 3.1 Hero
**Job:** pass the five-second test: what is this, who is it for, why better,
what do I do next. **Anatomy:**
1. Optional eyebrow/pill (category or real announcement, not a fake badge).
2. `<h1>` headline — one idea, 5–12 words; concrete noun + verb.
3. Subhead — 1–2 sentences (≤ 25 words): audience + mechanism + differentiator.
4. CTA row — one primary + one quiet secondary; risk reducer underneath.
5. Proof cue — one line: "Trusted by 3,000 teams", "SOC 2 Type II", or a
   compact logo row.
6. Product visual — real UI frame, demo, or one thesis-carrying composition.

**Layout options**

| Layout | Use when | Notes |
| --- | --- | --- |
| **Centered** | category-defining product, strong headline | Product frame below; don't let it start below the fold |
| **Split** | UI-heavy product; user needs to see it to believe it | Copy left (max ~7 columns), visual right; on mobile visual follows CTA |
| **Asymmetric editorial** | design-led, opinionated, premium | Big type, offset visual, visible rule/grid; avoid centered template |
| **Full-bleed product canvas** | interactive demo / product is the pitch | Real working UI or convincing demo; headline overlaid only if contrast holds |
| **Typographic poster** | pre-launch, studio, portfolio | Type is the visual; one image or color move; minimal elements |

**Design notes**
- Headline in real HTML text, visible without JS; never render it in canvas/SVG.
- Hero fits 1280×720 / 1440×900 with headline, subhead, primary CTA visible
  without scrolling. Mobile 390×844: headline + CTA above the fold; visual
  peeks below.
- Exactly one signature move (see skill §4). Keep background quiet enough to
  read; scrim if a shader sits behind text.
- Product frames: realistic content from the actual product domain, crisp
  borders, slight perspective/stack allowed. Avoid generic dashboards with
  placeholder numbers.
- Motion: one entrance sequence, ≤ 900ms total, never hide the LCP headline
  behind an animation. Reveals: see `references/motion-cookbook.md`.

**Copy slots**
- Eyebrow: `Now in public beta` / `For finance teams` / `Design systems`
- H1 pattern: `[Outcome] without [pain]` · `[Product] is the [category] that [differentiator]` · `Ship [thing] in [time/effort]`
- Subhead: `[Product] helps [audience] [outcome] by [mechanism]. [Proof/differentiator].`
- CTA: `Start building` / `Join the waitlist` / `Book a 20-min walkthrough`
- Risk reducer: `Free while in beta` · `No credit card` · `Set up in 4 minutes`

### 3.2 Social proof strip
**Job:** instant credibility from outside the product. **Anatomy:** one small
label ("Trusted by teams shipping on the web" / "Backed by") + 5–7 monochrome
logos at consistent optical size, or 2–3 quantified facts with context.
- Only real customers, investors, or communities. In demos/templates use placeholders
  clearly marked as sample or omit; never imply endorsement by real brands.
- Logos: monochrome ink at ~60% emphasis, height-normalized; no colored logo
  soup. Optional slow marquee for many logos (pause on hover/focus; reduced
  motion shows static row).
- Numbers must be real and labeled: `12,000+ sites built` not `10x better`.

### 3.3 Problem / shift ("why now")
**Job:** make the reader feel understood and create urgency without hype.
**Options:** short 2–3 sentence statement; "before/after" two-column; three
dated shifts ("In 2023… → In 2026…"); a single pull quote from a customer.
- Lead with the reader's world, not your company history.
- Keep to ≤ 120 words unless it is the essay itself. One idea: why the old way
  breaks, why now is the moment your approach works.
- No fear-mongering, no "in today's fast-paced world".

### 3.4 Core capabilities (2–4 sections or bento)
**Job:** show what the product does and back each claim with evidence.
**Pattern A — alternating feature rows:** text column (eyebrow, claim heading,
1–3 sentences, 2–3 checkmarked outcomes or a metric/quote, optional text link)
+ visual column (real UI crop, short animation, before/after). Alternate sides
on desktop; stack text-then-visual on mobile.
**Pattern B — bento grid:** 4–7 cells of different sizes (`.bento`), each
cell = one capability: tiny UI snippet/diagram/stat + label + one sentence.
The largest cell carries the main story with a real product frame; small cells
hold focused details. Do not make every cell an identical icon card.
**Pattern C — sticky story:** left sticky product visual, right scrolling steps
that change the visual (see `references/scroll-patterns.md`).
**Copy rule:** heading = the claim ("Review every change before it ships"),
not the category ("Collaboration"). Each claim needs visual evidence; if the
feature can't be shown, it probably isn't a differentiator.

### 3.5 How it works
**Job:** collapse perceived effort. **Anatomy:** heading + 3 (max 4) numbered
steps, each with a short verb-first title and 1–2 sentences; optional small
visual/UI fragment per step; end with the primary CTA.
- Real sequence only (Connect → Model → Ship). Each step should be something
  the user does, not an internal process.
- Numbers as real `<ol>`; style with mono/tabular figures. No fake progress
  bars; if interactive, it must actually work.

### 3.6 Interactive demo / product tour
**Job:** let visitors experience the core loop without signing up.
- Best formats: a real component embedded (prompt composer with canned
  suggestions, chart with adjustable data, theme crafter, API playground);
  a 20–40s muted looping screen recording with play/pause; a tabbed before/after.
- Always show state changes tied to user action; reset button; keyboard
  operable; fallback image/video poster when JS fails or reduced motion is on.
- Keep it to one interactive surface; do not embed a full app.

### 3.7 Metrics / stats band
**Job:** quantify outcomes. 3–4 big numbers (`.stat__value` tabular) + one-line
label with context and timeframe. Use `[data-count-to]` for count-up only when
the final value is in markup; reduced motion shows final value. Never invent
numbers — if sample data, label it "example". Prefer outcome metrics (time
saved, conversion lift) over vanity metrics (lines of code).

### 3.8 Testimonials / case study
**Job:** let a customer make the claim for you. **Anatomy:** one strong quote
(featured, 2–4 lines, specific outcome, name + role + company + avatar/logo) or
a 2–3 card grid; optional metric callout and "Read case study" link.
- Specific > superlative: "Cut review time from two days to two hours" beats
  "Amazing tool, love it".
- Real names, roles and photos (with permission). For demos use clearly marked
  sample testimonials or an honest "what early users say" format; never use
  real people/companies without permission.
- Quote marks in display type, body-size readable at 16–20px, not light gray.
- 2–3 testimonials max on the landing page; more belongs in a customer page.

### 3.9 Integrations / ecosystem
**Job:** prove fit with the visitor's stack. Logo grid with names + one line
("Works with your existing stack") + link to integrations docs. Optional search
if 20+. Group by category (Design, Dev, Analytics, Comms). Avoid claiming
integrations that are not shipped; "Coming soon" needs a date or roadmap link.

### 3.10 Pricing
**Job:** make the cost/benefit decision easy. **Anatomy:** 2–4 tiers (`.pricing-card`),
one recommended (badge + accent border, not just color: "Recommended"); price
with billing period and unit (per seat / per project / flat); one-line
description + "Best for…"; 4–6 key features (the rest via comparison link);
CTA per card (recommended = primary, others = secondary); billing toggle only
if both monthly and annual are real; below cards: guarantee/refund, FAQ link,
"prices in USD, excluding tax".
- Show what's metered (seats, credits, usage) and what happens at the limit.
- No dark patterns: no fake countdowns, hidden fees, pre-checked add-ons,
  confusing "save 20%" math without showing the actual charged amount.
- If not selling on-page (waitlist, enterprise), replace with an offer summary
  card: what you get, price signal ("free during beta"), and CTA.

### 3.11 Comparison / "why not just…"
**Job:** handle the obvious alternative. Two-column table: "Without [product]"
vs "With [product]" using concrete workflow bullets; or a short "Different
from [category]" section with 3 honest differences. Be fair to alternatives;
no straw men. On mobile, stack or make the table horizontally scrollable.

### 3.12 Trust, security & objection handling
**Job:** remove the reasons not to act. Compact row or 3–4 cards: security
(SOC 2, SSO, encryption at rest), privacy ("we never train on your data"),
migration ("import from X in one click"), support/SLAs, data export/ownership.
Link to the actual policy/docs. Badges must be real; no fake "GDPR" shields.

### 3.13 FAQ
**Job:** answer the 5–8 real sales objections in the buyer's words. Native
`<details>`/`<summary>` (`.faq`), one open by default or all closed; first
question = the biggest objection ("Does it work with X?"). 2–4 sentence
answers, plain language, links to docs/contact. Write questions as visitors
type them ("Can I cancel anytime?"), not marketing labels.

### 3.14 Final CTA band
**Job:** last chance to act. Full-width quiet contrast panel near the footer:
restate the outcome headline (not a new claim), one primary CTA, risk reducer,
optional small visual. High contrast text, generous padding, no animation
needed. Do not add a newsletter form pretending to be a CTA.

### 3.15 Footer
See §2.

---

## 4. Responsive rules (360 / 768 / 1280+)

- **360px:** single column; H1 clamped to ~2–2.6rem (34–42px) with tight but
  readable leading (1.08–1.15); hero visual below CTA; header collapses to menu;
  bento becomes 1 column (maybe one 2-col cell for stats); pricing stacks with
  recommended first; logo rows wrap or marquee; no horizontal overflow anywhere.
- **768px:** 2-column feature rows if text ≥ 45ch readable; bento 2 columns;
  pricing 2 columns or stacked; nav may still collapse.
- **1280px+:** content max width ~1120–1240px (`.container`), hero may go
  wider; avoid full-bleed text lines > ~75ch; sections 72–120px vertical
  rhythm (tokens).
- Touch targets ≥ 44px; `:focus-visible` rings on every control; text in
  desktop-only captures scales down rather than becoming unreadable — hide
  detail below 480px and show a simpler crop.
- Check text over images/shader at both themes; use `clamp()` for display type
  with `min()` caps so ultrawide doesn't explode.

---

## 5. Motion on landing pages

- One signature move (hero visual or headline treatment) + functional motion
  (hover, menu, FAQ, copy, form states).
- Scroll reveals: sections below the first viewport only, fade + 16–24px rise,
  400–600ms, stagger ≤ 70ms for ≤ 6–8 children. Do not reveal H1/hero.
- Product demo animation must show a real change (a prompt typed, a chart
  responding, a panel opening) — not ambient rotating blobs. Pause when
  offscreen; respect reduced motion.
- FAQ: CSS grid-row or `details` animation; accordion state `aria-expanded`.
- Header: border/backdrop change on scroll only.
- Full library guidance: `references/motion-cookbook.md` and
  `references/scroll-patterns.md`. One heavy effect maximum; CSS/SVG before
  WebGL.

---

## 6. Technical baseline

**Markup:** semantic landmarks (`header`, `nav`, `main`, `section
aria-labelledby`, `footer`), one `<h1>`, ordered headings, skip link, real
buttons for actions, real links for navigation, `aria-current="page"` on active
nav. Decorative visuals `alt=""`/`aria-hidden="true"`.

**Forms** (waitlist, contact, newsletter): visible `<label>`, `type` +
`autocomplete` + `inputmode`, inline validation on blur/submit, error tied via
`aria-describedby` + `aria-invalid`, status in `role="status"`/`aria-live`,
disabled/sending/success/error states, honeypot or provider-native spam
protection, privacy line. Never disable the submit button as the only validation.
See `.field`, `.label`, `.input`, `.hint`, `.error` in `components.css`.

**Performance:** LCP element (H1 or hero image) loads immediately — preload
hero image, `fetchpriority="high"`, no lazy-loading above the fold, no
opacity-0 intro on the H1; `font-display: swap`; at most 2–3 font files;
explicit `width`/`height` or `aspect-ratio` on media; defer non-critical JS;
one hero effect max; lazy-load below-the-fold heavy embeds. Target LCP < 2.5s,
CLS < 0.1 on a mid-range mobile profile.

**SEO/social:** unique `<title>` ("Product — outcome"), meta description
written as a pitch, canonical, Open Graph/Twitter image (1200×630 real
composition), favicon, `lang` attribute. Avoid client-only rendering for
headline/copy.

**Links:** every nav/footer/CTA link goes to a real destination or the link is
removed — no `href="#"`, no "coming soon" buttons. External links that open a
new tab need `rel="noopener"` and a cue.

**Static-first:** plain HTML/CSS/vanilla JS is enough for the marketing page;
add only the JS the page needs (mobile nav, FAQ, form, maybe one effect).

---

## 7. Landing page QA

**Five-second test** (show the first viewport for 5 seconds, then ask): What is
it? Who is it for? What do I do next? If answers are vague, rewrite the hero.

**Structure/content**
- [ ] Audience, single job, promise, proof and objection set written down.
- [ ] Section list follows one spine; each section answers one objection or
      proves one claim; no filler section survives "what would I lose?".
- [ ] Headlines are claims with concrete nouns/verbs; no banned AI-slop phrases
      (`conversion-and-copy.md` §7).
- [ ] Every number/logo/quote is real or clearly labeled sample; no fake
      urgency, endorsements, or counters.
- [ ] One primary CTA repeated; secondary actions quiet.
- [ ] Pricing is honest and scannable; FAQ handles real objections; footer
      links resolve.

**Visual**
- [ ] Thesis is visible in the first viewport; one signature move; tokens
      drive type/color/spacing; no default-library look.
- [ ] Hierarchy survives grayscale, 200% zoom, and squint test.
- [ ] Long captions inside images are real HTML text (crisp at 200% zoom).

**Responsive/a11y**
- [ ] 360, 768, 1280, 1920 checked; no horizontal scroll or clipped UI.
- [ ] Keyboard-only pass: skip link → nav → CTAs → all interactive content;
      visible focus throughout; mobile menu traps/returns focus properly.
- [ ] Contrast AA (4.5:1 body, 3:1 large/UI) in every section incl. over
      images/shader; headings/landmarks/alt text sane; forms accessible.
- [ ] Reduced motion verified: reveals show content, shader/marquee/counter
      stop, no smooth scroll; JS-off shows all content and working links.

**Performance/tech**
- [ ] LCP element loads fast; images sized; fonts limited; JS deferred;
      no console errors; no 404s; heavy effects lazy/offscreen-paused.
- [ ] `scripts/audit.ps1` passes.

**Review discipline:** list the top 3 issues first, in priority order, before
tweaking details; at the end remove one decorative thing that does not serve
the thesis.
