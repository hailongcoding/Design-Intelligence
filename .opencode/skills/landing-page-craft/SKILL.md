---
name: landing-page-craft
description: Use when planning, writing, designing, reviewing or building a landing page, marketing page, product page, waitlist page, launch page, portfolio home or any conversion-focused single page. Covers narrative structure, hero and section blueprints, copy, proof, pricing, CTAs, visual direction and conversion-focused QA.
---

# Landing Page Craft

A landing page is an argument a visitor can feel in five seconds. It is not a
component collage. Decide **who it is for, what they get, why they should
believe it, and what they do next** — then design the shortest convincing path
to that action.

Full section specs: `references/landing-page-blueprint.md`. Copy and
conversion: `references/conversion-and-copy.md`. Visual direction:
`design-research-styles` and `references/visual-foundations.md`.

## 1. Brief before pixels

Write these down (one or two lines each):

- **Audience:** who arrives, what they already know, what they are afraid of.
- **Job:** the single thing the page must make happen (sign up, book demo,
  join waitlist, install, buy). One primary conversion.
- **Promise:** the outcome in the visitor's language (not the product's
  internal features).
- **Proof:** why it is credible — real product UI, metrics, logos, quotes,
  security facts, live demo.
- **Objection set:** the 3–5 real reasons people hesitate; every section should
  answer at least one.
- **Tone:** 3 adjectives grounded in a direction, not "modern and clean".
- **Traffic context:** cold ad traffic needs immediate clarity; warm product
  traffic can lead with craft and specificity.

## 2. Message hierarchy (before layout)

1. **Hero headline** — specific outcome, benefit or category-defining claim.
   One idea; ≤ 10–12 words if possible. No "Unlock the power of…".
2. **Subhead** — who it is for + how it works + key differentiator in 1–2 lines.
3. **Primary CTA** — one action verb + object ("Start building", "Join
   waitlist", "Book a walkthrough"), with a small risk reducer ("Free, no card").
4. **Proof strip** — logos, "backed by", usage numbers, or a product frame.
5. **Body narrative** — problem/why now → product/mechanism → proof → offer →
   objection handling → final CTA.

## 3. Structure patterns

Choose one narrative spine before layout; don't include every section.

- **Product-led:** Hero (promise + product visual) → Social proof → 3–4
  capability sections each with a real UI moment → How it works →
  integrations/ecosystem → testimonial → pricing/CTA → FAQ → footer.
- **Editorial / idea-led:** oversized headline/essay hero → one product image →
  numbered principles → proof/interview quote → call to action. Fewer sections,
  stronger typography, slower rhythm.
- **Waitlist / pre-launch:** sharp positioning hero + waitlist form → what it
  does (2–4 concrete moments) → who it's for → founder/backstory note →
  referral/social proof → FAQ. Avoid fake testimonials and fake counters.
- **Developer tool:** install/command snippet or API demo near the top → docs
  and sandbox links → performance/security facts → code/API feature sections →
  integrations → enterprise/trust → quickstart CTA.
- **Agent/AI product:** outcome hero + live product interaction (composer →
  result) → trust/control section (approvals, privacy, guardrails) → differentiators →
  integrations → proof → CTA. Never show a vague glowing orb as the only product.
- **Hardware / physical:** cinematic product image/video hero → specs and
  details → highlights in bento → price/availability CTA → trust/shipping/returns.

Recommended default section order (prune freely):
1. Announcement bar (dismissible, real news only)
2. Header with nav + one primary CTA
3. Hero — eyebrow, headline, subhead, CTAs, proof cue, product visual
4. Social proof strip — monochrome logos + short credibility line
5. Problem / shift (the "why now") — could be one sentence, not always a section
6. Core capabilities — 2–4, alternating or bento; each shows real product
7. How it works — 3 steps or a live interactive demo
8. Depth section — bento grid for varied features, or metrics row
9. Testimonials / case study — specific quotes with real names/roles
10. Integrations / ecosystem / compatibility
11. Pricing (if sold on page) or offer summary
12. Objection handling — security, privacy, migration, guarantees
13. Final CTA banner — restate the outcome
14. Footer — product, resources, company, legal, status, socials

## 4. Hero specifics

The first viewport must answer: **What is this? Who is it for? Why better?
What do I do next?** It must contain at least one distinctive element (type
composition, product frame, grid, motion moment) that carries the design
thesis.

- **Layout options:** centered (works for clear, category-defining products),
  split (copy left, product right), asymmetric editorial (large type + offset
  visual), full-bleed product canvas, typographic poster with a single CTA,
  interactive demo as the hero. Pick based on the direction, not trend.
- **Product visual:** a real, legible UI frame beats abstract 3D blobs. Crop
  it, frame it, add realistic content, show the core action and result. Use a
  browser/app frame only if it helps context.
- **Signature move:** exactly one — oversized serif with italic accent, split
  editorial grid, kinetic headline, shader grain/aurora behind a clean grid,
  bento product mosaic. Never four at once.
- **CTA:** primary filled + secondary text/ghost ("View docs", "See how it
  works"). Do not use two equally strong buttons.
- **Announcement pill:** optional; must be true and link somewhere. Avoid fake
  "Now with AI" badges.

## 5. Section design rules

- One idea per section. Heading states the claim, not the category ("Ship
  changes without waiting for a design review", not "Features").
- Alternate rhythm: text-heavy sections break up dense product grids; use
  full-bleed breaks only for real visual moments.
- Every marketing claim should be paired with evidence: UI, number, quote,
  code, diagram, or logo.
- Card grids: max 3–4 cards, distinct meaning; avoid six identical icon cards.
  Prefer bento when features vary in weight/format; avoid a bento where every
  cell is the same card with a different icon.
- Logos: only real customers/partners; monochrome; no fabricated endorsement
  names. Never use recognizable real brands to imply endorsement in a demo.
- Metrics: label timeframe/context, tabular numbers, avoid vanity numbers.
- Pricing: 2–4 tiers max, one recommended; show billing cadence, per-seat
  vs flat, included limits; keep feature comparison scannable; no dark
  patterns (fake urgency, hidden fees, pre-checked add-ons).
- FAQ: 5–8 real sales objections, answer in 2–4 sentences, native `<details>`.
- Final CTA: repeat the primary promise and action; no new claims.
- Motion: reveal sections once, stagger ≤ 70ms, animate the product demo
  meaningfully if it exists, keep scrolling native. Respect reduced motion.

## 6. Responsive & accessibility

- Design mobile first or verify at 360px: headline size shoved to mobile must
  still leave room for CTA and visual above the fold.
- Single-column stacking; navigation collapses to a real menu/drawer (with
  focus management); pricing cards reflow; tables/compare grids scroll.
- One `<h1>`, logical `<h2>/<h3>` hierarchy; landmarks (`header`, `main`,
  `section aria-labelledby`, `footer`); skip link.
- Visible focus; 44px+ touch targets; no color-only meaning; contrast 4.5:1
  body / 3:1 large and UI.
- Images have alt; decorative visuals `alt=""` / `aria-hidden`; videos have
  captions/muted and pause controls; reduced-motion respected.
- Forms: labelled fields, clear errors, privacy line, success state; waitlist
  form should feel like part of the product, not a default embed.

## 7. Performance & technical

- LCP is usually the hero headline or hero image: preload the hero image,
  avoid lazy-loading it; use `font-display: swap`; limit font families/weights.
- One hero effect maximum; CSS/SVG before WebGL; lazy-load below-the-fold
  media and heavy libraries; reserve width/height/aspect-ratio for media.
- Static HTML/CSS/vanilla JS is enough unless a framework is required. In this
  repo, start from `design-system/tokens.css` + `base.css` + `components.css`.
- No console errors; verify links resolve; no "coming soon" dead controls.

## 8. QA checklist

- [ ] Five-second test: what it is, for whom, primary action are clear.
- [ ] Hero has a distinctive thesis-aligned visual, not a stock gradient blob.
- [ ] Every section names a claim and offers evidence.
- [ ] One primary CTA repeated consistently; secondary actions stay quiet.
- [ ] Copy uses concrete nouns/verbs; no lorem ipsum, no AI-slop phrasing.
- [ ] Typography/spacing/color come from tokens; visual hierarchy survives grayscale.
- [ ] Mobile 360px, tablet 768px, desktop 1280px+ verified; no horizontal scroll.
- [ ] Keyboard path and focus visible; headings/landmarks sane; contrast AA.
- [ ] Reduced-motion and JS-off/no-observer fallback show all content.
- [ ] Forms/states work; errors/success shown; no dead links.
- [ ] No unsubstantiated claims, fake logos, fake counters, or copied assets.
- [ ] Performance basics done; audit script passes; one decorative thing removed.

## 9. Current repo status

The landing page for this project **is built** at `index.html` in the approved
"studio workbench" palette (warm paper, ink type, cobalt for actions, acid
lime for evidence marks, specimen colours only on swatches and previews) and
the repo's type pairing (Inter Tight + Instrument Serif + JetBrains Mono). It
is one argument in seven numbered folios: a sticky top bar (Evidence, Atlas,
Patterns, Library, Method + CTA), a hero whose promise "Taste, written down."
sits beside a live **proof sheet** (four real pattern specimens in a framed
sheet with an audit stamp), an **evidence ledger** (1,201 sites, 1,542 font
families, 44 recipes, 276 showcase sites, 16 dossiers, 52 patterns, 260
states, 1,193 extracted entries) paired with an inverted **audit panel**
(17 / 17 checks, copyable PowerShell command), a **style atlas** (44-recipe
tablist with roving tabindex, Arrow/Home/End, live detail sheet), a
**52-pattern shelf** (Highlights by default, chips for all 52 and each of the
8 families, zoom-fit previews), a **Library frame replica** (`components.html`
#explore) with figures and four suggested paths, the **method** (four steps +
a copyable kick-off brief), a closing CTA band with a printer's colour strip,
and a footer. A right-hand drawer carries the navigation below 1060px.
Landing-only code lives in `landing/landing.css` and `landing/landing.js`;
`landing/landing.js` also loads the shared `library/library.js` helper, the
generated `library/data/patterns.js`, `landing/catalog-index.js` and
`landing/atlas-recipes.js`.

When changing it, keep the hero promise ("Taste, written down."), the single
primary CTA ("Open the pattern library" → `components.html#explore`) and the
evidence ledger / audit list in sync with `scripts/audit.ps1`. All content is
static HTML (visible without JS); `initReveal` only adds `.reveal` → `.is-in`
motion and is skipped for reduced motion. The atlas tablist is built from
`window.DESIGN_ATLAS_RECIPES`; the pattern shelf filters from
`window.DESIGN_LOCAL_PATTERNS`; `fitStage` keeps previews unclipped at every
width. Footer and section links may point at `components.html#explore`,
`components.html#pattern-<id>` and `components.html#collection/di`; never
restore `sources.html` or `#how` as hand-written links — they only remain as
redirect / alias for old bookmarks. Re-run the audit after edits, and render
the page at 360, 768 and 1280px+ (light and dark) before calling a change
done. The unified Library page is built at `components.html` and lives
alongside it.
