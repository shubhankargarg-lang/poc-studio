# Components - exact values

All of these exist as classes in `assets/components.css` (prefix `hd-`). Use the classes, or reproduce the
values exactly if you build your own component. If you use a headless primitive library (Radix, react-aria,
shadcn primitives), restyle it to these values - never ship a library's default theme.

## Buttons
- Heights: 28 default in toolbars/top bars, 32 in forms and sheets, 36 only for a standalone primary CTA.
- Radius 7. Padding 0 11 (28), 0 13 (32), 0 16 (36). Label 13 / 13.5 / 14. Icon 14 at stroke 1.6, gap 6.
- **Ghost** (default): transparent, inset 0.5px ring at ink 16%, `--ink2` text; hover `--hover` + `--ink`.
- **Primary**: `--accent` fill, `--on-accent` text, 500, `--e1`; hover brightness 1.07; active scale .98.
  ONE primary per view.
- **Icon**: 28 square, no ring, icon 16 `--ink3`, hover `--hover` + `--ink`. Always has a `title`/aria-label.
- **Danger** is ghost with `--bad` text; the confirm inside a modal is the only red-filled button allowed.
- Never: gradient buttons, outline buttons in the accent colour, pill-shaped primary buttons, uppercase labels.

## Inputs
- Height 32 (28 when inline in a toolbar). Width fills its column; a lone input never exceeds 420.
- Radius 7, white (`--raised`), inset 0.5px ring at ink 18%; hover ring 30%; focus 1px `--accent` + `--ring`.
- Label above at 12.5 `--ink2`, gap 6; hint/error below at 12. Fields stack with 16 gap. Two columns only when
  both fields are short (dates, amounts).
- Search in a toolbar: 28 tall, `--sunken` fill, no ring, 14px icon inset 9, turns white with focus ring.
- Placeholder text is an example, not an instruction ("Northwind Logistics", not "Enter company name").

## Dropdown, select, menu, popover
- Popover: padding 4 (this is what insets the rows), radius 11, `--raised`, 0.5px `--line` ring + `--e3`,
  min-width 200, enter 140ms fade + 3px rise.
- Row: 30 tall, radius 7, padding 0 8, gap 9, icon 15 `--ink3`, label 13 `--ink`. Hover/keyboard highlight =
  `--hover` fill INSIDE the 4px padding - never edge to edge.
- Selected option: a 14px check icon at the right in `--ink`, text unchanged. Never an accent fill or tint.
- Group label 11 uppercase `--ink3`. Groups separate with 6px of space, not a line.
- Shortcuts right-aligned at 11.5 `--ink3`.

## Segmented control & tabs
- Segmented: `--sunken` track, padding 2, radius 8; segment 24 tall, radius 6, 12.5; selected = white chip with
  `--e1` + hairline, 500. Use for 2-4 views (Board / List, Week / Month).
- Tabs (views of one object only): 40 tall, gap 18, 13.5 `--ink3`; selected `--ink` 500 with a 1.5px `--ink`
  underline. Never accent-coloured tabs, never boxed tabs.

## Status, tags, chips
- Status: 6px dot + word at 13 `--ink2`. That is all.
- Tag/label: 22 tall, radius 6, 0.5px `--line` ring, 12 `--ink2`, optional 6px dot. No fill.
- Filter chip: 26 tall, radius 999, `--sunken` off; ON = solid `--accent` + `--on-accent`. Never a tint.
- Delta: plain text 12.5 `--up`/`--down` with a sign ("+4.2%"). No arrow chips.
- Count badge in nav: plain 12 `--rail-fg3` number. No red bubble unless it is a true unread count in an inbox.

## Tables
- Header 32 tall, 12/400 `--ink3`, sentence case, 0.5px bottom line, sticky.
- Rows 44 (36 dense, 52 NORTHSIDE), 0.5px `--line-soft` rule, 13.5. First/last cell inset 20.
- Numbers right-aligned tabular. Ids mono 12.5 `--ink2`. Meta columns `--ink3`. Missing value "-" `--ink3`.
- Hover: whole row `--hover`. Selected: `--sunken`. No zebra stripes, no vertical rules, no row borders on cards.
- Row actions appear on hover as 1-2 icon buttons at the right; no permanent three-dot column.
- Every cell nowrap + ellipsis, with the full value in a `title`.
- Sorting: click header; the sorted header goes `--ink` with a 12px chevron. Bulk select: checkbox column 36
  wide appears on hover of the row or when any row is checked.

## Metrics
- Grouped metrics: ONE `--sunken` container radius 8, 3-4 equal cells, internal 0.5px hairlines between cells,
  label 10.5 uppercase .12em `--ink3`, value 21/500 tabular, sub-line 11.5 `--ink3`. Not four cards.
- Or a strip on the canvas: cells divided by 0.5px vertical lines, no container.
- A hero figure: no card; label 12.5 `--ink3`, figure 30/500 -0.02em, one 13 `--ink2` line with an inline delta.
- No icon chips beside metric labels.

## Cards
- Only when items are genuinely separate objects (deals on a board, accounts, files). Radius 10, padding 14-16,
  0.5px `--line` ring, `--e1` only on a tinted canvas. Hover lift -1px + `--e2`.
- Max 4 lines of information. Title 13.5 `--ink` one line, meta 12 `--ink3`, one figure, one avatar.
- Never a coloured top/side edge, never a tinted header band, never an icon in a tinted square.

## Detail: side sheet
- 420 wide, from the right, `--raised`, left 0.5px line + `--e3`, no scrim (the list stays usable).
- Head padding 18 20 12: title 18/500, meta under it 13 `--ink3`, icon buttons (open full, close) top right.
- Body padding 0 20 20: key-value list (label column 120, 13 `--ink3`; value 13 `--ink`, 10 row gap), then
  section labels 11 uppercase `--ink3` with 22 top margin, then activity rows.

## Modal (only for short blocking decisions)
- 480 wide, radius 14, padding 20 for EVERYTHING - header, body, footer share one padding, gap 14 between them.
  No header bar, no footer bar, no dividers, no close-icon row with its own padding.
- Title 15/500, text 13.5 `--ink2`, footer right-aligned: ghost "Cancel" + one primary (or red for destructive).
- Scrim rgba(16,18,22,.28), no blur. Esc and scrim-click close.

## Composer (create or edit a record - instead of a form modal)
- 640 wide, radius 14, padding 20, `--e3`. Large borderless title input 20/500 with an example placeholder,
  borderless body textarea 14/1.6 `--ink2`, then attributes as a row of 26px pill triggers (icon 13 + value or
  "Assignee"), each opening a menu. Footer: secondary toggles left, "Cancel" ghost + primary "Create" right.
- Cmd+Enter submits. Validation shows inline on the pill that is missing, never a banner.

## Toast
- Bottom centre, 40 tall, radius 10, near-black #1B1C1E with #EDEEF0 text 13, one action (Undo) as a 26px
  white-10% button. 4s. Never a coloured toast, never a top-right stack of cards.

## Empty / loading / error
- Empty (first use): centred, max 360, one 20px line icon `--ink3`, title 14/500, one sentence 13 `--ink3`,
  one primary or ghost action. No illustration, no "Oops".
- Empty (filtered to nothing): one line in the table area - "No orders match these filters" + "Clear filters".
- Loading: skeletons shaped like the real rows (same heights), shimmer 1.4s. Never a centred spinner for a page.
- Error: `--sunken` banner, radius 9, 13 `--ink2`, what failed + "Retry". Inline field errors at 12 `--bad`.

## Avatars
- 22 round (lists), 24 (rail footer), 28 (detail headers), initials 9.5-11/500 on `--avatar-bg`.
- Stacks overlap -6 with a 2px canvas ring; show at most 3 then "+N" in 12 `--ink3`.
