# 8. MERIDIAN - things in places: dispatch, fleet, field ops, delivery, sites, assets on a map
`<html data-archetype="meridian">` · surface: **soft-depth, dark** · fonts: `bun add @fontsource-variable/inter @fontsource-variable/jetbrains-mono` · map: `bun add maplibre-gl` with a dark raster/vector style, or inline SVG

**Signature move.** The map IS the canvas. It fills everything that is not chrome, edge to edge, clipped,
never boxed, never with a blank band above it. Second move: the working panel DOCKS flush against the map, it
does not float on it. Only the count strip and the selected record float - so the screen carries exactly those
shadows. A map inside a card with a white margin means this system was not applied.

Fonts: Inter · JetBrains Mono for counts, SLAs, coordinates. No display face - the map carries the character.
Accent `#3FA97B` with `#07130D` text on it. Status: critical `#D9604F`, high/at-risk `#C79442`, scheduled
`#7C858F`, on duty `#3FA97B`. Radius: float 11, control 8-9, chip 13.

## Layout
A 52 icon rail on `--rail` (#121519), then a 252 queue panel on the same tone docked flush against the map with
NO border between them - the two dark tones and the map edge separate. The map takes everything left. No top
bar: the counts float on the map.

## Components, exact
- **ICON RAIL**: 52 wide, padding 9 vertical, items 34 square radius 9, icon 17 at 1.5, resting
  rgba(233,236,239,.52). Hover .08 wash + .92 white. SELECTED = NEUTRAL rgba(233,236,239,.13) wash with full
  icon - never the accent. The brand glyph at the top is the one item in `--accent`. Settings pinned bottom.
- **QUEUE PANEL** 252: title block padding 14 16 10, product name 14/500, then a 6px `--accent` dot + territory
  at 12 `--ink3`. Section labels 11 .07em uppercase `--ink3`, padding 12 16 7.
- **FILTER CHIPS**: 25 tall, radius 13, padding 0 10, 12. Off rgba(233,236,239,.07) with `--ink2`, hover .12.
  ON = SOLID `--accent` with `#07130D` text.
- **LEGEND**: plain column, gap 8, 6px dots with 12 `--ink2` labels, max four.
- **QUEUE ROWS**: padding 9 16, 6px urgency dot, title 12.5 `--ink` truncated, place + trade beneath 11 `--ink3`,
  time to SLA at the right in 11 mono coloured by urgency. Rows separate with inset 0 .5px 0
  rgba(233,236,239,.07), hover .05.
- **MARKERS**: 9px round dot in the status colour with a 2px `--map` ring. Never a pin, teardrop or initialled
  circle. Cluster = 26px round of the same colour with the count in 11 mono `#0D1014` and a 2.5px ring.
  Clusters form within 40px. Selected marker: 13px with a 6px 30% accent halo.
- **FLOATING CARDS** (the only shadows): `--float`, radius 11, `--e3`.
  - COUNT STRIP top-right at 14/14: padding 12 17, items with 26 gap, 10 .09em uppercase `--ink3` label over
    18/500 tabular value. Four max, no icon chips. Counts equal what is on the map.
  - SELECTED RECORD bottom-left at 20/20, 288 wide, padding 15 17 16: 6px dot + title 13.5 (two lines max),
    address 11.5 `--ink3` indented to clear the dot, two-column list at 12 (labels `--ink3`, values `--ink`
    right tabular), one full-width 31 `--accent` button radius 8.
- **NO TILES?** draw the territory as inline SVG: land `--map`, water and parks darker fills, roads 1.1px
  `#1D232C`, place names 10.5 `#39414B`. Never a grey rectangle. Fit markers on load, never the globe.

## Never
A map in a card · blank space above the map · pins/teardrops · a floating filter panel · light map tiles ·
a top bar over the map.
