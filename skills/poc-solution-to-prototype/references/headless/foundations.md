# Foundations

## Type

- Size scale (px): 10 / 11 / 12 / 12.5 / 13 / 13.5 / 15 / 18 / 20 / 24 / 30. Body is 13.5 (13 in dense dark
  tools, 15 in reading surfaces). Nothing below 10; nothing below 12 in NORTHSIDE.
- Weights: 400 and 500 only. 500 for titles, numbers, selected nav, buttons. Bold is an amateur tell here.
- Line height: 1.5 for UI text, 1.6-1.65 for reading, 1.15-1.25 for numbers and titles above 18.
- Letter-spacing: -0.01 to -0.02em on 18+; +.07 to +.13em on 10-11px uppercase labels; 0 otherwise.
- Uppercase only for 10-11px section labels. Never uppercase buttons or headings.
- Numbers: `tabular-nums` always. Large figures 500, -0.02em. Currency symbol same size as the figure.
- Mono only for ids, codes, times in dense grids, logs, coordinates. Never for prose or for money (except FORGE
  order totals, VECTOR metrics - the archetype says so).
- Text colours: `--ink` primary, `--ink2` secondary, `--ink3` tertiary/meta. Never a fourth grey, never pure
  #000 on light or pure #FFF on dark.

## Colour

- Neutrals carry 95% of every screen. Each archetype's neutrals are tinted (warm, cool, green-grey) - that tint
  is what keeps it from looking like default grey.
- One accent. Uses: primary button, selected state of a segmented/toggle control, focus ring, links, one chart
  series, today marker. Not on headings, not on icons in the nav, not as a section background.
- Semantic colours (`--ok --warn --bad --info --neutral`) appear only as 6px dots, plain text, or chart marks.
  A negative number is not an error: in finance a debit is `--ink`.
- Selected/active states are SOLID (white chip, neutral wash, or accent fill with `--on-accent` text) - never a
  pale tint of the accent.
- Dark themes: canvas around #0A-#0F, raised surfaces step up 4-7% lightness, lines are white at 7-9% alpha.

## Colour styles

`tokens.css` ships six colour styles (`data-style`): paper, chrome, petrol, cobalt, midnight, navy. Each sets
rail, canvas, cards, accent and a six-colour category set `--c1..--c6`. Accents are saturated (S 55-75%,
L 38-52%) but never neon and never violet. Category colours are for meaning (events, stages, series), never for
people. Colour should be visible at a glance from the rail and the primary action; if a screen looks grey,
strengthen the rail tone or the style - do not sprinkle colour onto avatars and tags.

## Surface strategies - choose exactly one per app

1. **Clean** - separation by tone and space only. No borders on content; the rail is a different tone; groups
   sit on `--sunken` blocks; the only hairlines are table row rules. Feels like Mercury, Granola.
2. **Hairline** - every edge is a 0.5px line, zero shadows in content (only floating layers have `--e3`). Feels
   like Linear, Height. Best for boards, grids, calendars, trackers.
3. **Soft-depth** - no borders at all; panels separate by shadow (`--e2` resting, `--e3` floating). Use mainly on
   dark (MERIDIAN) or for a single hero surface. Never stack shadowed cards inside shadowed cards.

## Depth

- `--e1` resting lift (selected chip, cards on a tinted canvas), `--e2` hover lift, `--e3` floating layers
  (menus, popovers, sheets, modals, toasts, map cards). That is the whole system.
- Hover lift on a card: translateY(-1px) + next elevation, 160ms.
- A shadowed element never also gets a coloured border. A floating layer gets `0 0 0 .5px var(--line)` + `--e3`.

## Spacing and radius

- 4px base: 4, 6, 8, 10, 12, 14, 16, 18, 20, 24, 32, 40, 56.
- Page padding 24 (20 in dense tools). Card padding 14-18. Section gap 24-32.
- Radius: controls 7, cards 10, floating 11, chips/pills 999 only when the chip is a filter toggle, avatars 50%.
  Nested radius = outer radius - inset.

## Iconography

- lucide-react, stroke 1.5-1.6, `currentColor`. 16 in controls and nav, 14 inside 28px buttons, 17 in an icon
  rail. Icons are `--ink3` at rest in content, `--ink` on hover.
- No icon chips (an icon inside a tinted rounded square) next to metrics or titles. No sparkles/stars/wands.
- An empty state gets no illustration; at most one 20px line icon in `--ink3`.

## Motion

- 120-180ms colour/opacity, 200-280ms layout, `--ease` everywhere. Lists stagger at most 20ms per row and only
  on first load. Skeletons shimmer at 1.4s. No bounce, no spring overshoot, no parallax.
- Every interactive element has hover, active (pressed: scale .98 or darker), focus-visible (`--ring`) and
  disabled (40% opacity, no pointer) states.

## Charts

- No chart inside a bordered card. Title 13.5/500, one 12 `--ink3` line under it saying what it measures.
- One series in `--accent` (2px line or solid bars); comparison series in `--ink3` at 1.5px or a 30% tint.
- Horizontal gridlines only, 0.5px `--line-soft`. Axis labels 10.5 `--ink3` tabular. No legend if one series.
- Never donuts/gauges/radials for progress - use a 6px bar. Never 3D, never gradient area > 8% opacity.
- Use recharts or plain SVG; strip every default (grid, dots, tooltips styled to `components.md` popover).
  `assets/chart.tsx` has a smooth `Area` (with compare series, `zero={false}` for balances that never touch 0)
  and `Money` (large figures with superscript cents; small figures plain).
