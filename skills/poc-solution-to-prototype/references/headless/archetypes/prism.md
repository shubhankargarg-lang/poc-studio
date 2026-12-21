# 5. PRISM - analytics: funnels, cohorts, KPIs, product metrics, reports
`<html data-archetype="prism">` · surface: **hairline** · fonts: `bun add @fontsource-variable/inter @fontsource-variable/space-grotesk @fontsource-variable/jetbrains-mono`

**Signature move.** One question per card, answered by one number and one shape. A card that answers two
questions is two cards. Second move: the geometric display face (Space Grotesk 500) carries the figures and
card titles, which separates this from a generic dashboard.

Accent teal `#0E8C84`, `--accent-2 #5BB5AE`. Radius 9. Body 13/1.5 tabular. Mono for axis labels only.

## Layout
The shared 216 rail, top bar 50 (date range trigger, compare toggle, share), content max 1280 on a 12-column
grid with 16 gaps, page padding 24. Cards span 4, 6 or 12 columns - never an arbitrary width.

## Components, exact
- **CARD SHELL**: white, radius 9, 0.5px `--line` ring, padding 18. Title 14/500 display, one 12 `--ink3`
  line saying what it measures, then content. One question only.
- **HEADLINE NUMBER**: display 28/500 -.02em, delta beside it as plain 12.5 coloured text, comparison period
  beneath at 12 `--ink3`.
- **FUNNEL**: four horizontal bars whose LENGTH is the percentage, 28 tall, 6 between, `--accent` at descending
  opacity (1, .78, .58, .42). Left: step name 12.5. Right: count 13 tabular and beneath it the drop as plain
  `--down` text "32% dropped". Never a donut, never a cone graphic.
- **TREND**: one 2px `--accent` line current, prior period as a 1.5px 30% tint, horizontal gridlines 0.5px,
  axis labels 10 mono `--ink3`. Hover: 1px vertical `--line` rule + popover tooltip (shared popover values).
  No area fill over 8%, no dots on every point.
- **COHORT GRID**: cells 32 tall, value 12 tabular centred, background `--accent` at opacity = retention
  (0.06-0.9), text flips to white above .5. No borders between cells - 2px gaps.
- **BREAKDOWN TABLE**: rows 36, 6px dot, channel 13, users and conversion right tabular, 0.5px rules.

## Never
Donuts · gauges · KPI tiles with icon chips · a delta inside a badge · 3D or gradient charts · two questions
in one card.

## Metric-tabs pattern (reference: references/screens/prism-analytics.jpg - Vercel)
The headline metrics ARE the chart's tabs: one card, a row of 3-4 equal tabs (label 12.5, value 24/500, delta as
plain text) separated by inset hairlines; the selected tab is white, the others `--sunken`; clicking a tab swaps
the chart below. Previous period as a dashed `--ink3` line. Breakdowns (referrers, pages) as 34px rows with a soft
`--sunken` bar behind each row sized to its share, value right-aligned. No donut, no separate KPI tiles.
