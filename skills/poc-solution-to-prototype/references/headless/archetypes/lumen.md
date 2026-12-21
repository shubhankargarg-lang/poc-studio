# 1. LUMEN - assistant / chat / copilot / Q&A over documents

> **Our rule wins here:** in an AI chat both sides sit in message bubbles, the person right and the AI left (`references/craft.md` §5g). Ignore any line below that says otherwise.
`<html data-archetype="lumen">` · surface: **clean, warm** · fonts: `bun add @fontsource-variable/inter @fontsource-variable/fraunces @fontsource-variable/jetbrains-mono`

**Signature move.** The reading column IS the product. One centred column, max 720 wide, and everything else
recedes behind it. Second move: the assistant's turn is NOT a bubble - it is typeset text sitting directly on
the canvas, the way an article sits on a page. Only the user's turn is a bubble. The moment both sides are
bubbles this becomes a messaging app and the system is gone.

Fonts: Fraunces (`--font-display`) for the empty-state greeting and section headings inside answers only, never
body · Inter for everything else · JetBrains Mono for code.

## Layout
The shared 260 rail holding threads (labelled rail, light), a top bar 52 with the model switcher and no title,
then the centred 720 column. No right panel. Sources/context open as a 320 sheet over the canvas and close again
- never a permanent third column.

## Components, exact
- **THREAD RAIL**: "New chat" ghost button 30 tall at the top (full width, left-aligned, 15px plus icon), then
  threads grouped under 11 .07em uppercase `--rail-fg3` labels - Pinned, Today, Previous 7 days. Thread row 32
  tall, radius 7, the title at 13.5 truncated to one line, no preview text, no timestamp. Selected = the
  shared lifted white chip. Hover shows a 24px "more" icon button at the right.
- **EMPTY STATE**: vertically at 34% of the viewport, a 30px Fraunces 400 greeting ("Good afternoon, Priya") in
  `--ink`, the composer under it, then 3-4 starter chips. Nothing else - no feature cards, no logo wall.
- **USER TURN**: right-aligned, max 76% of the column, background `--sunken`, radius 16 16 4 16, padding 9 13,
  text 15/1.6 `--ink`. No avatar, no name label, no timestamp. Hover reveals copy/edit icon buttons beneath.
- **ASSISTANT TURN**: a 26px drawn clay glyph at the left of the first line only, then the text in the column
  with NO container behind it. Body 15/1.65 `--ink2`. Headings 16/500 `--ink`. Bullets use a 5px `--accent` dot.
  Inline code 13.5 mono on `--sunken` radius 5. Code blocks on `--code-bg` radius 10, 12.5 mono, `--canvas`
  text, a 32 header row with the language at 11.5 and a copy button. Tables inside answers use the shared
  table at 13.5 without the 20 inset. Paragraph spacing 14. Turn gap 28.
- **ACTIONS UNDER AN ANSWER**: copy, retry, thumbs as 26px icon buttons `--ink3`, visible on hover and always on
  the last answer.
- **THINKING / TOOL STEPS**: one 13 `--ink3` line "Searched 4 documents" with a 12px chevron; expands to a
  plain indented list, no card, no spinner icons beyond a 6px pulsing dot while running.
- **CITATIONS**: superscript-sized 18px round chips with a number, `--sunken` fill, 11 `--ink2`; hover shows the
  source in a popover. A "Sources" row at the end lists them as 13 links.
- **COMPOSER**: radius 18, min-height 52, `--raised` with 0.5px `--line` ring + `--e1`, a borderless textarea
  at 15 growing to 8 lines, an attach icon button left, and a 30px round `--accent` send button at the right
  (arrow-up icon, white). Disabled send is `--sunken` with `--ink3` arrow.
- **STARTER CHIPS**: small plain text chips at 12.5 `--ink2` on `--sunken`, radius 7, 28 tall, in one wrapped
  row - NEVER a grid of bordered cards with description paragraphs.
- **MODEL SWITCHER**: in the top bar, a 6px `--accent` dot, the model name at 13.5, a 14px chevron. No border
  until hover.

## Never
Both sides in bubbles · an avatar beside every message · a sparkle icon for the assistant · gradient
"AI" text · the line length over 720 · a permanent sources column · bordered suggestion cards.

## Paper style (reference: references/screens/lumen-assistant-paper.jpg - Claude)
`data-style="paper"`, `shell="flat"`. Thread title as a trigger in the top-left, model switcher top-right.
Collapsible "Read 14 contracts" line above the answer. Answers may contain a plain table (no inset), an
`h3`, accent-dot bullets and file tags. Composer floats at the bottom over a short canvas fade, with a scope chip.
The assistant mark is a drawn arc + dot, never an asterisk or star.
