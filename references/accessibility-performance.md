# Accessibility & Performance Checklist

Accessibility and performance are both **design constraints** — they shape
marks from the first wireframe, not a final plugin. The ordering rule:
accessibility > clarity > performance > consistency > novelty.

---

## Part A — Accessibility (WCAG 2.2 AA baseline)

### 1. Semantics & landmarks
- [ ] One `<main>`; primary nav in `<nav aria-label>`, page header/footer as
  `<header>`/`<footer>` (landmarks aren't overused inside cards).
- [ ] Heading hierarchy: one `<h1>`, no skipped levels; each section starts with
  a heading; heading text is descriptive.
- [ ] Lists use `<ul>/<ol>`, tables use `<table>` with `<th scope>`, `<caption>`
  where helpful; interactive rows contain links/buttons, not `onclick` on divs.
- [ ] Language declared (`<html lang="en">`); `lang` on quoted foreign text.
- [ ] Page `<title>` reflects page and site; meta description present.

### 2. Keyboard operation
- [ ] Every interactive element reachable in logical order; visible
  `:focus-visible` ring with ≥ 3:1 contrast and offset (not clipped).
- [ ] Skip link to main content is the first focusable element.
- [ ] No keyboard trap (including inside dialogs — Escape closes, focus returns
  to trigger).
- [ ] Custom widgets follow WAI-ARIA APG keyboard model:
  - Tabs: ←/→/Home/End; Enter/Space activates.
  - Menus/menubar: arrows, Home/End, Esc; typeahead optional.
  - Combobox: typing filters, arrows move, Enter selects, Esc closes,
    `aria-activedescendant` or focus moves to option.
  - Dialog: Tab cycles inside (or native `<dialog>`), Esc closes, focus restore.
  - Disclosure/accordion: Enter/Space toggles, `<details>` gives it free.
  - Date pickers/grids: arrows move day cells, PageUp/PageDown ±month.
- [ ] Hover-only affordances have keyboard focus equivalents.

### 3. Forms
- [ ] Every field has a programmatic label (`<label for>` or `aria-labelledby`).
  Placeholder is not a label.
- [ ] Required vs optional indicated consistently in label text + `required`/
  `aria-required`. Don't rely on asterisk alone without explanation.
- [ ] Help text and errors linked via `aria-describedby`; errors also
  `aria-invalid="true"` and a summary/live announcement.
- [ ] Errors describe what's wrong and how to fix it; focus moves to first error
  on submit, or an error summary links to fields.
- [ ] Inputs use appropriate `type`, `inputmode`, `autocomplete`.
- [ ] Disabled submit has a reason; `aria-disabled` instead of `disabled` if it
  must remain discoverable by keyboard/SR.
- [ ] Touch targets ≥ 44×44 CSS px (or 24×24 minimum WCAG 2.2 with spacing).
- [ ] Password fields have show/hide toggle with clear label; no paste blocking.

### 4. Names, roles, states
- [ ] Icon-only buttons have `aria-label`; decorative icons/SVG are
  `aria-hidden="true"` (and `focusable="false"` for older SVG).
- [ ] Toggles/switch/checkbox expose state natively or via `aria-pressed` /
  `aria-checked`; tab panels `role="tabpanel"`, hidden via `hidden`.
- [ ] Custom dialogs/drawers: `role="dialog" aria-modal="true"` or native
  `<dialog>`; accessible name from title; inert background.
- [ ] Popovers/tooltips: trigger has `aria-expanded`/`aria-describedby`; tooltip
  not sole carrier of essential info; not triggered on hover only.
- [ ] Progress/status: `role="status"`/`aria-live="polite"` for non-urgent
  changes; `role="alert"` sparingly for urgent errors; avoid announcing every
  streaming token.
- [ ] Never encode status/meaning by color alone (pair with icon/text/shape).

### 5. Visual accessibility
- [ ] Text contrast ≥ 4.5:1 (large ≥ 3:1); non-text UI states/borders ≥ 3:1.
- [ ] Content reflows at 320 CSS px width and at 200%/400% zoom (no two-
  dimensional scrolling except data tables/complex content).
- [ ] Text spacing overrides (line height 1.5×, paragraph spacing 2×, letter
  spacing 0.12em, word spacing 0.16em) don't clip content.
- [ ] Focus not obscured by sticky headers/footers.
- [ ] `prefers-reduced-motion` respected; no flashing > 3 times/sec.
- [ ] `prefers-contrast: more` tokens strengthen borders/text (see tokens.css).
- [ ] Images have meaningful `alt` (or empty `alt` if decorative). Complex charts
  have a summary/table alternative.
- [ ] Dark theme meets same contrast rules; system preference respected or
  explicit toggle persists.
- [ ] Color-blind safety: charts differentiate by pattern/label/order as well
  as hue; status colors have icons.

### 6. Motion & live content
- [ ] Reduced motion: parallax/scroll pinning/smooth scrolling/auto-looping
  disabled; transitions reduced to near-instant, not content hidden.
- [ ] Auto-playing media > 5s has pause/stop; marquees pause on hover/focus and
  on reduced motion.
- [ ] Streaming AI responses: use `aria-live="polite"` on the finished message
  or add the full text on completion; don't announce every token. Caret hidden
  from AT. Thinking indicators announce coarse state ("Thinking", "Done"), not
  every step.
- [ ] Toasts remain long enough (≥ 5s for text, longer if actionable) and pause
  on hover/focus; critical info also in DOM/dialog.
- [ ] Carousels/sliders can be paused and navigated by keyboard.

### 7. Agent-specific accessibility notes
- [ ] Composer textarea has a label, grows, preserves draft, supports keyboard
  only; shortcuts documented and not single-character traps when typing.
- [ ] Message list: each message group has an author + role; user vs assistant
  distinguishable structurally, not only by alignment/color.
- [ ] Tool call details are `<details>/<summary>` or buttons with
  `aria-expanded`; results include text status ("Completed", "Failed").
- [ ] Approval dialog blocks until decision; focus goes to the decision area;
  destructive action is not the default focused button.
- [ ] Source citations are real links with visible source names.
- [ ] Model/mode selectors are labelled; changing model announced if it affects
  next responses.

### 8. Manual test script (run before shipping)
1. Unplug mouse. Tab from load to main action and back: visible focus all the way,
   no traps, skip link works.
2. Operate every menu/dialog/tab with arrows/Esc/Enter.
3. Zoom browser to 200% at 1280×800; check reflow/clipping.
4. Set width to 360px; scroll horizontally — should not happen.
5. Turn on "Emulate prefers-reduced-motion" in DevTools Rendering; reload;
   all content visible, loops stopped.
6. Run Lighthouse accessibility + contrast checks; manually verify focus rings
   and form errors via screen reader (NVDA/VoiceOver) if available.
7. Keyboard-only stream demo: stop/retry/approve all reachable; status announced.

---

## Part B — Performance budgets

### Targets (mobile mid-tier / typical laptop)
| Metric | Budget |
| --- | --- |
| LCP | ≤ 2.5 s (aim ≤ 1.8 s for content pages) |
| INP | ≤ 200 ms |
| CLS | ≤ 0.1 |
| Initial JS (compressed) | ≤ 170 KB for content sites; justify more for app surfaces |
| Hero image | ≤ ~200 KB mobile (AVIF/WebP, responsive `srcset`, explicit dimensions) |
| Web fonts | ≤ 2 families / ≤ ~120 KB total subset; preload only critical |
| WebGL canvas | 1 at a time; DPR cap 2 (often 1.5); pause offscreen; target 60 fps / 16.67 ms frame |

### Rules
- **Fonts:** `font-display: swap` (or optional for display), preconnect to font
  host, preload only the LCP weight, subset to used glyphs when self-hosting.
- **Images:** correct dimensions, `loading="lazy"` + `decoding="async"` below
  fold, `fetchpriority="high"` only on the LCP image, modern formats, avoid
  huge GIFs (use video/WebM or reduced-motion static).
- **JS:** defer non-critical; code-split heavy animation/3D; import only what
  you use (e.g. Anime.js WAAPI build 4.7 KB vs full 13.6 KB; Vanta single effect
  file + three.js ~120 KB min+gzip; Motion `LazyMotion`/tree-shaking; GSAP
  only needed plugins).
- **Third-party registries (shadcn-style)** copy source into the repo — audit
  imports and dependencies after `add`; remove unused variants.
- **Animation:** transform/opacity only; avoid animating blur/filter/box-shadow
  on large surfaces; use `will-change` only during animation; use IO/scroll
  listeners with `passive: true` and rAF throttling; pause timers when hidden
  (`document.visibilityState`).
- **Scroll:** avoid layout reads/writes in scroll handlers; cache measurements /
  use ScrollTrigger; never attach heavy work to every scroll event.
- **WebGL/shader:** `powerPreference` sensible; cap DPR; stop rendering when
  canvas offscreen (Shaders does this automatically; Vanta may need manual
  stop/destroy; R3F `frameloop="demand"` or invalidation for static scenes).
  Always render a CSS/SVG/img fallback behind or when WebGL is unavailable; test
  with reduced motion/battery assumptions.
- **Caching/CDN:** long-cache hashed assets; compress text (Brotli); serve HTTP/2+.
- **Layout stability:** dimensions on media/canvas/embeds; reserve space for
  sticky announcement bars; font metric overrides or `size-adjust` to reduce
  swap shift; skeletons match final box sizes.

### Measurement in this repo
- Static site: Lighthouse (Chrome DevTools → Lighthouse) on mobile preset, plus
  DevTools Performance panel while scrolling with animations enabled.
- Check network throttling "Fast 4G" + CPU 4× slowdown for hero/WebGL pages.
- MotionScore-style review (if using Motion): analyze unused animations and
  offscreen work. For GSAP ScrollTrigger, `markers: true` in dev only; remove
  before shipping.
- Use the DevTools Rendering drawer: Paint flashing, Layout Shift regions,
  Scrolling performance issues.

### Performance anti-patterns
- Importing a full UI library for 2 components; bundling three.js for a
  gradient; loading GSAP + Motion + Lenis + Anime.js on the same page.
- Multiple large background videos or autoplaying full-res MP4s; unoptimized
  screenshots hundreds of KB–MB each.
- 100+ DOM nodes per card repeated 50 times without virtualization for data lists.
- Synchronous third-party scripts in `<head>`.

Related: `references/anti-patterns.md`, `references/motion-cookbook.md`,
`references/shader-backgrounds.md`, `references/scroll-patterns.md`.
