# 9. ALMANAC - time: calendars, scheduling, bookings, shifts, rosters, availability
`<html data-archetype="almanac">` · surface: **hairline** · fonts: `bun add @fontsource-variable/inter @fontsource-variable/jetbrains-mono`

**Signature move.** A calendar must show a GRID. A week or month grid with real cells is the point of the
product; a table of events with a date column is a lesser app and the most common failure. Build the grid
first, then the agenda beside it. Second move: NO vertical rules between day columns - days separate by space
and by the events themselves.

Accent harbour blue `#2C6E9B` (not the default SaaS `#2563EB`, nothing violet). Event colours in order:
`--ev1..6` = #2C6E9B #3F7A5E #A8572F #4A6C7A #6E6A66 #8C4F4F. Now line `#B4533D`.

## Layout
The shared 224 rail (mini month under the brand, then calendars list with dots), top bar 50 (Today ghost,
prev/next icon buttons, the range title 15/500, Day/Week/Month segmented, primary "New event"), then the grid,
then a 258 agenda panel with a 0.5px left line - ONLY if it has upcoming items; otherwise give its width to
the grid.

## Components, exact
- **MINI MONTH** in the rail: header 26 tall, month 12.5/500, year right 12.5 `--rail-fg2`; 7-column grid gap
  1, weekday initials 10 `--rail-fg3`, date cells 21 tall fully round, 11 tabular `--rail-fg2`; outside-month
  days `--rail-fg3` at 45%. TODAY = filled `--accent` circle, white. The visible week = one continuous `--rail-hover` band (radius 11 at its two ends, no gaps between its cells). This
  replaces a date picker.
- **WEEK HEADER**: 46 tall, 0.5px bottom line, a 48 gutter then equal day columns. Day name 10 .09em uppercase
  `--ink3`, date 15 tabular. Today's date in a 24px `--accent` circle, white, 13.
- **HOUR GRID**: rows 48, one 0.5px `#F1F1EF` line per hour, nothing at the half hour. Hour labels 10 tabular
  `--ink3`, right-aligned 8px into the gutter, shifted up half their height. NO vertical rules between days.
  Scroll opens at 8:00.
- **EVENT BLOCK (default)**: absolute, left 3 right 3, height = minutes/60*48 - 3, radius 7, white, 0.5px
  `#E4E5E3` ring + `--e1`, padding 5 8. A 6px dot in the event colour, gap 6, title 11.5 `--ink` truncated;
  time range beneath 10 mono `--ink3` (hidden under 30 minutes). Hover -1px + `--e2`. Overlaps split width.
- **EVENT BLOCK (solid)**: ONLY for the one or two things that must read at a glance - focus block, out of
  office, a conflict. Full event colour, no shadow, no dot, title white, time white 76%.
  There is no third variant. No coloured left edge, no tinted fill, ever.
- **NOW LINE**: 1px `--now` across today's column with a 7px dot at its left edge.
- **AGENDA** 258: header 46, "Up next" 12.5 `--ink2` + count. Day headers 30, 11 uppercase `--ink3`; nothing already over is listed. Rows
  padding 8, 0.5px `#F2F2F0` rule, 40-wide mono 11 time, title 13 with a 6px dot, place 11.5 `--ink3`.
- **MONTH VIEW**: cells min 112, date 12 top-left, outside days `--ink3`, today in a 22px `--accent` circle.
  0.5px rule between week rows only. Event chip 22 tall radius 6: dot + title 12 - no fill, no border. Over
  three collapses to "+N more".
- **TEAM / RESOURCE VIEW**: people as rows (36 tall, 22 avatar + name in a 180 gutter), hours as columns, the
  same event blocks laid horizontally.
- **CREATE**: the shared composer - borderless title, then date, time, duration, attendees as pill triggers.
  Conflicts show inline as the time is picked (the pill text turns `--bad` with "Overlaps 1:1 Priya").
- Drag to move (15-minute snap), drag the bottom edge to resize.

## Never
A table with a date column instead of a grid · vertical day rules · tinted event blocks · coloured left edges
on events · an empty agenda panel.

## Midnight style (reference: references/screens/almanac-calendar-midnight.jpg - Notion Calendar dark)
`data-style="midnight"`, `shell="flat"`. Here events are SOLID fills (`--ev*`) with white text - in a dark
calendar the white-card default reads muddy. Hour rows 74 tall so the working day fills the screen, today's
column lifted by 1.5% white, coral now-line, category legend in the rail as 9px rounded squares.
