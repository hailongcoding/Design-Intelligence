# Conversion & Copy

Copy is the interface before the interface. This guide covers message
hierarchy, headline/subhead/CTA formulas, proof, objections, pricing/FAQ
language, microcopy states, and the clichés to delete. Use with
`landing-page-blueprint.md` (sections) and `research/refero/style-atlas.md`
(tone by visual direction).

> Principle: **specific beats clever, concrete beats clever, true beats
> impressive.** If a sentence could be pasted onto a competitor's site, it is
> not copy — it is wallpaper.

---

## 1. Message hierarchy (the visitor's question ladder)

Visitors ask five questions in order; the page must answer them in order:

| Stage | Visitor question | Where it is answered | Success test |
| --- | --- | --- | --- |
| **1. Relevancy** | "Is this for me?" | Eyebrow, H1, subhead, hero visual | A target visitor nods in 3 seconds |
| **2. Comprehension** | "What does it actually do?" | Subhead + product visual / demo | They can explain it to a colleague in one sentence |
| **3. Credibility** | "Is this real?" | Proof strip, metrics, quotes, product clarity | Evidence within first two scrolls |
| **4. Desire / value** | "What changes for me?" | Capability sections, how it works, outcomes | They can picture using it Monday morning |
| **5. Action** | "What do I do now?" | CTA, pricing, risk reducer, FAQ | They know the exact next step and its cost/risk |

Write the one-sentence positioning first:

> **For** [specific audience] **who** [situation/pain], **[Product]** is a
> [category] **that** [key outcome/differentiator]. **Unlike** [alternative],
> we [specific mechanism].

This sentence is not the headline. It is the source from which the headline,
subhead, and section claims are cut. Every section heading must trace back to
it.

### Voice and tone

- **Voice** stays constant: plain, confident, specific, on the side of the
  reader. **Tone** shifts with the direction:
  - premium/editorial: spare, rhythmic, understated; fewer exclamation marks;
  - warm/friendly SaaS: conversational, contractions, "you" early and often;
  - developer tool: technical, literal, zero marketing adjectives; show the
    command and the output;
  - playful: wit in headlines and empty states, clarity everywhere else.
- Person: "you" for the reader, "we" for the product only when owning a
  promise. Avoid "our platform enables businesses to…".
- Grade reading level ~7–9 for general SaaS; technical docs can be denser.
- One idea per sentence. If a sentence has two "and"s and a dash, split it.

---

## 2. Headline formulas

Headline job: make the right visitor stop and understand. Aim ≤ 12 words, with
the primary keyword/outcome in the first 4–6 words.

| Formula | Pattern | Example shape |
| --- | --- | --- |
| **Outcome without pain** | `[Desired result] without [costly pain]` | "Ship accessible UI without a design review bottleneck" |
| **Category reframe** | `The [category] for [audience]` + differentiator in subhead | "The component registry for teams that hate docs" |
| **Speed / removal** | `[Do hard thing] in [unit of time/effort]` | "Launch a docs site in an afternoon" |
| **Direct address** | `[Product] helps [audience] [outcome]` | "How fintech teams close books five days faster" |
| **New way / contrast** | `[Old way] is broken. [New way].` | "Dashboards report. Agents resolve." |
| **Proof-led** | `[Real metric] [outcome] for [audience]` | "Cut onboarding emails by 60% with guided setup" |
| **Plain descriptive** | `[Product]: [what it is] for [who]` | "Refero: a design reference library for product teams" |
| **Provocative editorial** | Short opinion/claim with a point of view | "Great interfaces are argued into existence." |

Rules:
- **Put the differentiator in the headline or subhead**, not only in the
  feature list. If your claim could describe three competitors, sharpen it.
- Use numerals for numbers (`14 days`, not `fourteen`).
- Sentence case unless the direction calls for all-caps display (then only
  display type, never body).
- Subheads do the explaining: **audience + mechanism + proof**. 15–30 words
  max, no restating the headline.
- Eyebrows/eyebrow labels: category or real announcement only. Avoid
  `AI-powered · Cloud-native · Enterprise-ready` badge chains.

### Headline swaps (weak → strong)

| Weak | Why | Stronger |
| --- | --- | --- |
| "Unlock the power of AI" | vague, hype | "Draft release notes from merged PRs" |
| "Modern workflow platform" | says nothing | "Review designs in the browser, not in screenshots" |
| "The future of documentation" | unprovable | "Docs that compile your component props for you" |
| "Empower your team to do more" | generic | "Turn customer calls into a prioritized roadmap" |
| "Beautifully crafted experiences" | self-praise | "A design system in one CSS file" |

---

## 3. CTA writing

- **One primary action per page.** Use the same verb+object everywhere:
  `Start free`, `Join the waitlist`, `Book a walkthrough`, `Install the CLI`.
  Changing verbs ("Get started" / "Sign up" / "Try now") splits the decision.
- **Action + object** ("Start free trial", "Create workspace") beats generic
  "Submit" or "Learn more" as the primary button. Secondary buttons can say
  `See how it works`, `Read the docs`, `Browse components`.
- **Risk reducers** directly beneath or inside CTA context: "Free 14 days",
  "No credit card", "Cancel anytime", "Open source (MIT)". Only if true.
- **Specificity:** "Join 2,300 builders on the list" beats "Join now" only if
  the number is real and current; otherwise keep it simple.
- **Post-click naming:** the next screen's title should repeat the CTA promise
  ("Create your workspace"), so the transition feels like progress.
- **Length:** 1–3 words is ideal; never a full sentence in a button. Pair a
  one-line value nudge near forms, not inside buttons.

### CTA microcopy table

| Context | Good | Avoid |
| --- | --- | --- |
| Hero primary | Start free · Join waitlist · Install CLI | Get started for free now! |
| Hero secondary | See how it works · Read the docs | Click here · Learn more |
| Pricing | Start with Plus · Talk to sales | Buy now · Subscribe |
| Waitlist submit | Join the waitlist | Submit |
| Newsletter | Send me the issue · Subscribe | Sign me up!! |
| Form helper | Free while in beta. No card required. | Best value in the industry |
| Success | You're on the list. We'll email you when beta opens. | Thank you! |
| Disabled/busy | Sending… · Joining… | Please wait… |

---

## 4. Proof and evidence

**Evidence strength ladder** (strongest first):
1. Specific usage proof from a named customer ("Cut review time from 2 days to 2 hours").
2. Named customer logo / case study / testimonial with role and photo.
3. Real live product/demo that works.
4. Real metrics with context ("12,000 sites built with the kit").
5. Compliance/security facts (SOC 2 Type II, SSO, data residency).
6. Founder/team credibility, open source repo, press.

Rules:
- **Place proof next to the claim it supports**, not only in one testimonial
  carousel at the bottom. A capability section about speed should show the
  time-to-result, a quote, or the actual UI.
- **Logos:** only real customers/partners/users; when building a demo or
  template, label sample data clearly or omit logos — never imply endorsement
  by real brands.
- **Testimonials:** quote a specific outcome + name + role + company + (real)
  photo or company mark. Trim long quotes to 2–4 sentences; don't polish them
  into ad copy.
- **Metrics:** include unit and timeframe ("Median time to first deploy, new
  workspaces, Q3 2026"). Round conservatively; update or remove stale numbers.
  Label illustrative data in demos as "Example data".
- **Certifications/badges:** real ones only, linked to documentation.
- **Comparison:** honest feature table; acknowledge what alternatives do
  better; link sources if claims are factual.

---

## 5. Objection handling

List the 5 real reasons a ready buyer hesitates, then map each to a section or
FAQ answer. Typical set for software:

| Objection | Where it gets answered |
| --- | --- |
| "Will it work with my stack / use case?" | Integrations, compatibility row, schema/API examples |
| "How hard is it to set up / migrate?" | How it works (3 steps), migration note, setup time |
| "Is it safe with our data?" | Trust/security section, permissions model, links to policies |
| "What does it cost if we grow?" | Pricing units, usage limits, what overage costs, FAQ |
| "What if it doesn't work for us?" | Free tier/trial, refund/guarantee, export/ownership, cancel anytime |
| "Can I trust this company?" | Founder/team, customers, changelog, status, open source |

Write FAQ answers in the reader's voice, 2–4 sentences, with links to docs for
detail. If an objection is strong and the answer is "we don't do that yet",
say so and offer the workaround/roadmap — honesty converts better than evasion.

---

## 6. Section copy patterns

**Feature row**
- Eyebrow (2–4 words, mono/uppercase small): `Review gates`
- Heading: **the claim** — "Every change is reviewed before it ships"
- Body: 1–3 sentences on mechanism + benefit for the reader.
- Proof: bullet outcomes (3 max), metric, or mini-quote.
- Link: `See how review gates work →` (only if it goes somewhere real).

**How it works step**
- `01` · **Connect your repo** · "Authorize GitHub and pick the branches
  that deploy." One action, one sentence of outcome.

**Bento cell**
- Label + one sentence + small visual/stat. Large cell gets a 4–7 word
  headline. No cell needs more than ~25 words.

**Testimonial card**
- Quote (2–3 short sentences) → name · role · company → optional metric chip.

**Pricing card**
- Name (buyer identity: `Solo`, `Team`, `Scale` or `Community`, `Pro`,
  `Enterprise`) + one-line "for…" + price/period + CTA + 4–6 features
  (checkmarks with concrete limits: "5 projects", "SSO included", not
  "Advanced features").

**FAQ**
- Question as typed in search: "Can I use it on commercial projects?" Answer
  in 2–4 sentences, direct first sentence. End with a link to docs or contact
  if the answer is complex.

**Form** (waitlist/newsletter/contact)
- Field labels: `Work email`, `What are you building?` (optional). No "Name"
  required unless you'll use it.
- Button: specific verb+object. Help text: why you need it and privacy note
  ("We'll only email about beta access. Unsubscribe anytime.").
- Errors: say what's wrong and how to fix it: "Enter a valid email like
  name@company.com." Success: confirm + what happens next + when.

---

## 7. Banned phrases & AI-slop filter

Delete or replace unless the product is literally that:

**Hype / vague**
- Unlock / unleash / supercharge / revolutionize / transform / elevate
- The power of / next-generation / cutting-edge / state-of-the-art / game-changing
- Seamless / seamlessly / effortless / effortlessly / robust / holistic
- "In today's fast-paced world…" / "In an era where…"
- "Empower teams to do their best work" / "Built for the future of work"
- "Everything you need to succeed" / "All-in-one solution"

**Fake intimacy / filler**
- "We believe…" (unless it's a manifesto section)
- "Our mission is to…" (not on the hero unless it's genuinely the pitch)
- "Simply / just / easily" before instructions (if it were easy, you wouldn't
  need to say it)
- "Whether you're a…, a…, or a…" listicle openers
- Fake pauses: "It's not just X. It's Y." / "This isn't another X." used as decoration
- "Let's dive in" / "Here's the kicker" / "At the end of the day"

**Tech-blog tics**
- Em-dash overuse, "delve", "dive deep", "landscape", "realm", "tapestry",
  "testament to", "look no further", "elevate your", "the possibilities are
  endless", "game-changer"

**Trust breakers**
- Fake countdown timers, fake "only 3 left" stock, fake recent-purchase
  toasts, fake logos, invented testimonials, "trusted by thousands" with no
  evidence, pre-checked add-ons, hidden fees.

**Slop test:** read the sentence aloud. If it could be on any SaaS site or
sounds like it was written to impress a model rather than help a human, cut it
and write the concrete fact instead.

---

## 8. Microcopy: states and moments

| Moment | Write | Notes |
| --- | --- | --- |
| Form field hint | Short, tells format or privacy | e.g. "We'll send one email at launch." |
| Inline error | What + how to fix | "That email is missing a domain — try name@company.com." |
| Busy | Verb + ellipsis ("Sending…") | Keep button width stable; `aria-busy="true"` |
| Success | Confirm + next step | "You're in. Check your inbox for a confirmation link." |
| Empty list | Explain + one action | "No runs yet. Run your first audit to see results here." |
| Empty search | Echo query + clear path | "No components match 'chart'. Try a shorter term or browse all." |
| Destructive confirm | Name the object + consequence + verb button | "Delete workspace? This removes 12 projects. [Cancel] [Delete workspace]" |
| 404 | What happened + helpful exits | "We couldn't find that page. Try the docs or go home." |
| Loading (long) | What's happening + time if known | "Compiling 42 pages…" |
| Permission denied | Why + who can grant | "Ask a workspace admin to enable SSO." |
| Waitlist confirmation | Set expectation | "You're #412 in line. We invite 50 teams a week." (only if real) |

Rules: buttons never say "Submit"; errors never blame the user; status is
never color-only; success doesn't over-celebrate with confetti unless the
moment is truly earned; dates/timezones explicit.

---

## 9. SEO, title, meta & social copy

- **Title tag:** `[Product] — [outcome in 4–7 words]` (≤ 60 chars).
- **Meta description:** one sentence pitch + one differentiator (≤ 155 chars).
  It is ad copy for search results, not keywords stuffed.
- **OG image:** 1200×630 with the headline, product frame/logo, and one proof
  line. Design it — it is the first impression on social.
- **H1 vs title:** H1 is for the visitor; title can include the brand + noun
  keyword ("Component library").
- **URLs:** short, stable, hyphenated; no dates or version numbers unless
  permanent (`/pricing`, `/docs/buttons`).
- **Alt text:** describe the image's meaning/outcome, not "image of…"; for
  screenshots, state what it shows ("Run trace showing three agent steps with
  the approval step expanded").
- **Heading hierarchy:** H1 once; H2 per section; H3 for sub-points. Do not
  skip levels for font size — style with classes.

---

## 10. Editing passes

Run these passes in order; don't polish sentences in a section that shouldn't
exist.

1. **Cut:** remove every section that doesn't map to the question ladder or an
   objection. Remove adjectives. Remove adverbs. Remove sentences that repeat
   the heading.
2. **Sharpen:** replace abstractions with concrete nouns, numbers, and verbs
   ("saves time" → "cuts review from two days to two hours"). Make every
   headline a claim.
3. **Proof:** next to each claim, add the smallest real evidence (UI fragment,
   number, quote, logo, code).
4. **Read aloud:** fix rhythm; vary sentence length; break long paragraphs
   into ≤ 4 lines on desktop. Check for banned phrases and AI tics.
5. **States:** write empty/error/loading/success/microcopy before styling.
6. **Consistency:** one name per concept (don't switch between "workspace" and
   "project"), one CTA verb, US or UK spelling, serial comma policy.

**Copy QA checklist**
- [ ] Positioning sentence written; every section traces to it.
- [ ] Hero passes the five-second test with a stranger.
- [ ] Headlines are claims; benefits are quantified or evidenced.
- [ ] No banned/AI-slop phrases; concrete nouns and verbs throughout.
- [ ] One CTA verb repeated; risk reducer present and true.
- [ ] Proof is real or clearly labeled sample; placed next to claims.
- [ ] All major objections answered in sections or FAQ.
- [ ] Pricing/limits/overage honest; cancellation/export clear.
- [ ] Microcopy states (empty, error, loading, success, disabled) written.
- [ ] Read aloud and cut by ~15%.
