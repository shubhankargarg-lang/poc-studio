# 10. SIGNAL - tracking work items: issues, tickets, tasks, bugs, sprints, incidents
`<html data-archetype="signal">` · surface: **hairline** · fonts: `bun add @fontsource-variable/geist @fontsource-variable/geist-mono`
References: Linear, Height, Plane. Studied for: list density, status glyphs, keyboard-first create.

**Signature move.** A dense, quiet list grouped by status, where every row is ONE line and the status is a
small drawn glyph, not a word in a pill. The list reads like a well-set table of contents. Second move: state
is shown by shape, not colour fill - the status circle fills as work progresses (empty -> quarter -> half ->
check), so the screen stays near-monochrome with one warm accent.

Fonts: Geist · Geist Mono for ids (ENG-1423). Accent burnt sienna `#B4532A` - used for the primary button,
urgent priority and focus only. Body 13.5. Radius 7.

## Layout
The shared 224 rail (My issues, Inbox with a count, then a "Teams" group with each team and its sub-items
Issues / Cycles / Projects), top bar 50 (team / view crumb, view title, filter + display triggers, primary
"New issue"), toolbar 44 (All / Active / Backlog segmented, saved views as triggers, count right), then the
list. Opening an issue = full page with a 300 properties column on the right.

## Components, exact
- **STATUS GLYPH** (14px SVG, stroke 1.5): Backlog = dashed circle `--st-backlog`; Todo = empty circle
  `--st-todo`; In progress = circle with a half pie fill `--st-progress`; In review = circle with a 3/4 pie
  `--st-review`; Done = filled circle with a white check `--st-done`; Cancelled = filled circle with a white x
  `--st-cancel`. These are the only colour on most rows.
- **PRIORITY GLYPH** (14px): three ascending bars, filled count = priority, in `--ink3`; Urgent = a filled
  rounded square in `--p-urgent` with a white "!". No priority = three `--line` bars.
- **GROUP HEADER**: 36 tall, `--sunken` full-bleed band, status glyph + name 13/500 + count 12 `--ink3`, a
  "+" icon button at the right on hover. (The band is a same-background region change - no lines inside it.)
- **ISSUE ROW**: 38 tall, padding 0 20, one line: priority glyph, id mono 12 `--ink3` in a 72 column, status
  glyph, title 13.5 `--ink` flex truncated, then right-aligned: labels as 6px-dot tags (max 2, then +N), project
  12 `--ink3`, due date 12 (overdue in `--bad`), assignee 20px avatar. Row rule 0.5px `--line-soft`, hover
  `--hover`, keyboard focus = `--sunken` + 3px ring inset.
- **ISSUE PAGE**: title 22/500 borderless editable, description 14.5/1.65 editable like a document, sub-issues as
  rows, then Activity: events as 12.5 `--ink3` lines with a 6px dot ("Priya moved to In review - 2h"),
  comments as 13.5 text with a 22 avatar and no bubble. Composer for comments at the bottom (radius 12, ring).
- **PROPERTIES COLUMN** 300: rows 32 - label 12.5 `--ink3` in a 96 column, value as a quiet trigger
  (glyph + text 13) that opens a menu with search at the top. No boxes around values.
- **CREATE**: the shared composer opened with `C`: team pill, title, description, then Status / Priority /
  Assignee / Labels / Project / Due pills. "Create more" toggle bottom-left.
- **BOARD VIEW**: ATLAS board with SIGNAL rows as cards (id + title + glyph row), columns per status.
- **CYCLE / SPRINT HEADER**: name 15/500, date range 12.5 `--ink3`, a 6px progress bar (done `--st-done`,
  started `--st-progress`, rest `--line`), "34 of 52 done" 12.5 tabular.
- Keyboard: `C` create, `/` search, `J/K` move, `X` select, `S` status, `P` priority, `A` assignee. Show them in
  menu rows as 11.5 `--ink3` shortcuts.

## Never
Status as coloured pills · priority as red/orange/yellow badges · two-line rows · a modal for issue detail ·
coloured left edges per priority · a purple accent (the Linear default - do not copy it).

## Project page pattern (reference: references/screens/signal-project-page.jpg - Linear)
Document in the centre (max 640): a 36px `--sunken` tile holding a progress ring, title 26/500, one-sentence
summary, properties as a row of `hd-pill`s, the latest update in a `--sunken` block (status dot, author, text),
then milestones as 42px rows with a ring, %, and date. A 320 right column of stacked white property cards:
Properties (label/value rows), Progress (scope vs completed chart), Activity.
