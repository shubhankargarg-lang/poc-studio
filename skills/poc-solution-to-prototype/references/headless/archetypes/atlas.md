# 4. ATLAS - pipelines and boards: CRM deals, recruiting candidates, leads, onboarding stages
`<html data-archetype="atlas">` · surface: **hairline** · fonts: `bun add @fontsource-variable/hanken-grotesk`

**Signature move.** The board is the product, and opening a record never covers it. A deal opens in a 420
side sheet that pushes nothing and hides nothing; a modal over the board is wrong. Second move: near-grayscale
throughout, with one blue that is earned only by the primary button, selected segmented control and links.

Fonts: Hanken Grotesk for everything. No display face, no mono - figures in the sans with tabular-nums.
Radius 8. Body 13.5/1.5.

## Layout
The shared 216 rail, top bar 50, toolbar 44, then the board. Columns 288 wide with 12 gaps, scrolling
horizontally, board padding 16 20.

## Components, exact
- **COLUMN HEADER**: 40 tall, a 7px stage dot, stage name 13/500, count 12 `--ink3`, stage total right-aligned
  13 tabular. NO colour strip across the column and no tinted column background - the dot carries the stage.
  Column body is the canvas, cards stack with 8 gap.
- **DEAL CARD**: white, radius 8, 0.5px `--line` ring, padding 12. A 20px company glyph (initial on
  `--sunken`), deal name 13.5 `--ink` one line, account 12 `--ink3`, amount 14 tabular, owner 20px initials at
  bottom right. Hover lifts 1px + `--e2`. Four lines maximum. Drag: card gets `--e3` and 1deg rotate; drop
  target column shows a 0.5px dashed `--line` placeholder of the card's height.
- **SIDE SHEET**: 420, from the right, 0.5px left line, no scrim. Header: deal name 18/500, amount beneath 15
  tabular, stage as dot + word. Then key-value list. Then stage history as rows: dot, stage, date right.
  Then activity (email, call, note) as 13 rows with 22 avatar.
- **TOOLBAR**: Board / List segmented, Filter and Sort as triggers, the count right. "New deal" primary in the
  top bar is the one saturated element.
- **LIST VIEW**: the shared table grouped by stage with 34 group headers (dot, name, count, total).

## Never
A coloured stripe on a card or column · pills for stages · a modal for a deal · avatars as photos ·
more than four lines on a card.

## Records-table pattern (reference: references/screens/atlas-crm-records.jpg - Attio)
For a CRM list: a spreadsheet-grade table - header cells with a 13px icon + label, 0.5px column hairlines, 38px
rows, attributes as dot + word, a footer row with count and sum. Selecting a row opens a 380 record panel on the
right: 24px logo, name, star/expand/close icons, tabs, a 2x2 grid of `--sunken` highlight tiles, a details list
with 14px icons, then recent activity.

## Hiring board (reference: references/screens/atlas-hiring-board-navy.jpg - Ashby)
Job header (breadcrumb, title 22/500, status dot, one line of facts), then stage columns 220 wide. Stage names are
SOLID colour labels (`--c*` fill, white text, count at 75%); candidate cards stay white with a neutral avatar,
name, one-line background, stars or source, and comment/file counts.
