# Bklit UI — Animated Chart Components for shadcn/ui

Tab: `https://bklit.com/docs/components`. Research date: 2026-12-25.

Bklit UI is a focused library of **26 composable chart components** built as
shadcn/ui registry items (React + Tailwind). The differentiator is motion and
data-density: charts animate springily, support gradients and patterns, hover
tooltips, zoom, drill-down and live data — while keeping the install model
familiar (`shadcn add`).

## Snapshot

| | |
| --- | --- |
| URL | `https://bklit.com/docs/components` (each chart at `/docs/components/<slug>`) |
| Count | **26** chart components |
| Stack | React, Tailwind, shadcn/ui registry |
| Focus | Animated, interactive data visualisation for dashboards and analytics pages |
| License | Per-component license in the registry (read before production use) |

## What's in the library — 26 charts

Area · Bar · Box Plot · Candlestick · Choropleth · Composed · Funnel · Gantt ·
Gauge · Globe · Heatmap · Line · Live Line · Particle Line · Pie · Profit/Loss
Line · Radar · Radial · Ring · Sankey · Scatter · Sparkline · Sunburst ·
Treemap · Violin · Waterfall.

Grouped by job:

- **Trend & time series:** Line, Live Line, Particle Line, Area, Bar, Composed,
  Candlestick, Profit/Loss Line, Waterfall.
- **Part-to-whole & hierarchy:** Pie, Ring, Radial, Sunburst, Treemap, Sankey,
  Funnel.
- **Distribution & comparison:** Box Plot, Violin, Scatter, Radar, Heatmap.
- **Planning & progress:** Gantt, Gauge, Sparkline.
- **Geography:** Choropleth, Globe.

## Patterns worth stealing

1. **Charts as one taxonomy, not a demo dump.** The docs list maps directly to
   "what question does this data answer?" — our `references/component-taxonomy.md`
   degrades this into a chooser (trend → line/area; part-to-whole → ring/pie;
   hierarchy → sunburst/treemap; flow → sankey).
2. **Motion that explains data change.** Spring transitions between data states
   and animated draw-in tell the user "the numbers changed" instead of just
   decorating. Keep durations short and honour reduced motion; never animate the
   axis labels into illegibility.
3. **Live + historical in one library** (Line vs Live Line, Particle Line):
   real-time dashboards need a distinct streaming chart, not a jittery loop on a
   static one.
4. **Config via gradients, patterns, legend, tooltip.** The docs expose the same
   props across chart types (gradient fill, pattern fill, hover tooltip, zoom,
   drill-down) — consistency across siblings is what makes a chart set feel like
   a system.
5. **Slug-per-component URL scheme** (`/docs/components/<slug>`): simple,
   linkable, agent-crawlable.

## API / commands that matter

- Install model: shadcn registry (`npx shadcn@latest add <registry item>`); the
  exact item path for Bklit is shown per chart page at
  `https://bklit.com/docs/components/<slug>`.
- Core props observed per chart: data array, `xKey`/`yKey`-style series keys,
  gradient/pattern fill, tooltip content, animation/spring config, zoom and
  drill-down callbacks on the types that support them.
- For dashboards, pair with our design-system primitives: KPI `.stat` blocks,
  `.table` wrapper and the data-color rules in
  `references/visual-foundations.md` §Color.

## Use it / don't use it for

**Use it for:** dashboards, analytics views, finance/ops metrics, live data,
anything where a chart is the product. Also as the reference for what a
"complete" chart library contains when you are evaluating others.

**Don't use it for:** a single static sparkline or simple bar where inline
SVG/CSS is lighter; teams not already on the shadcn/Tailwind stack; chart types
your data doesn't justify (a Sankey for three statuses is decoration).

## Sources

- `https://bklit.com/docs/components` — index of all 26 components
- `https://bklit.com/docs/components/<slug>` — individual docs
