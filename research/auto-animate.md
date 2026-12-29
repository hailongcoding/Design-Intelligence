# AutoAnimate — One-Line List Transitions

Tabs: `https://github.com/formkit/auto-animate` and
`https://auto-animate.formkit.com`. Research date: 2026-12-25.

AutoAnimate is a zero-config transition utility: give it a parent element and
it animates children when they are **added, removed or moved** — with one line
of code, no keys, no animation definitions. It is the right tool for list,
table, form-error, toast and accordion transitions where hand-written FLIP
code would be overkill; it is not a timeline or scroll library.

## Snapshot

| | |
| --- | --- |
| Repo | `https://github.com/formkit/auto-animate` |
| Docs | `https://auto-animate.formkit.com` |
| Package | `@formkit/auto-animate` |
| Size | Tiny / zero dependencies (drop-in) |
| Frameworks | React, Vue, Solid, Angular, Svelte, vanilla JS |
| License | MIT |

## Usage

```html
<!-- vanilla -->
<script type="module">
  import autoAnimate from 'https://cdn.jsdelivr.net/npm/@formkit/auto-animate'
  autoAnimate(document.querySelector('#list'))
</script>
```

```js
// vanilla / any framework
import autoAnimate from '@formkit/auto-animate'
const controller = autoAnimate(parentEl, options)
controller.enable()
controller.disable()
```

```jsx
// React hook
import { useAutoAnimate } from '@formkit/auto-animate/react'
function List({ items }) {
  const [parent] = useAutoAnimate()
  return <ul ref={parent}>{items.map(i => <li key={i.id}>{i.label}</li>)}</ul>
}
```

```vue
<!-- Vue directive -->
<script setup>
import { vAutoAnimate } from '@formkit/auto-animate/vue'
</script>
<template>
  <ul v-auto-animate>
    <li v-for="item in items" :key="item.id">{{ item.label }}</li>
  </ul>
</template>
```

- **Options** (per controller): `duration` (default 250 ms), `easing`
  (easing name or CSS cubic-bezier), `disrespectUserMotionPreference` (off by
  default; leaving it off respects `prefers-reduced-motion` for you).
- **Plugins / keyframes** — the docs cover ways to customize straight
  animations (e.g. for accordions) via `addPlugin` / keyframe code; use only
  when the default motion (fade/slide) doesn't fit.
- Works best when the parent only has **stable identity keys** and direct
  children; no CSS classes needed.

## Patterns worth stealing

1. **Motion that explains state change, for free.** Add/remove/reorder
   transitions are exactly "what changed, where from" — a one-liner beats a
   hand-rolled animation.
2. **The React hook returns a ref.** `const [parent] = useAutoAnimate()` reads
   declaratively; copy the API shape for our own JS helpers where possible.
3. **Reduced-motion is a default, not a switch.** `disrespectUserMotionPreference`
   is off by default, so `prefers-reduced-motion` disables animation without
   extra work. Our `DesignMotion` helpers follow the same contract
   (`prefersReducedMotion`, `onMotionChange` in `design-system/motion.js`).
4. **Clean wrapper for enabling/disabling** — an `enable()`/`disable()` handle
   lets lists paused by long-running tasks opt out.
5. **No dependency on a framework.** One core + thin adapters (React hook,
   Vue directive, etc.) is a good distribution model for our future utilities.

## Use it / don't use it for

**Use for:** task lists, chat messages, tables, toasts, accordion content,
filtered grids, form error lists — anything where children mount/unmount or
reorder.

**Don't use for:** shared-element transitions between routes (Motion
`layoutId` / View Transitions), scroll-driven choreography or timelines
(GSAP, Anime.js), precise stagger sequences, layout animations on huge
virtualized lists.

## Related repo files

- `references/motion-cookbook.md` §AutoAnimate — when to reach for it.
- `.opencode/skills/motion-scroll-craft/SKILL.md` — library chooser row.
- `design-system/motion.js` — dependency-free helpers for static pages.

## Sources

- `https://github.com/formkit/auto-animate` — README, license
- `https://auto-animate.formkit.com` — docs: hooks/directive usage, options
  (`duration`, `easing`), plugins, 2026-12-25
