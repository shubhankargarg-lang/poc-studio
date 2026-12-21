# 11. HARBOR - answering people: shared inbox, support desk, helpdesk, chat queue, email triage

> **Our rule wins here:** in an AI chat both sides sit in message bubbles, the person right and the AI left (`references/craft.md` §5g). Ignore any line below that says otherwise.
`<html data-archetype="harbor">` · surface: **clean** · fonts: `bun add @fontsource-variable/figtree`
References: Front, Help Scout, Intercom inbox, Superhuman. Studied for: three-pane layout, reading rhythm, reply box.

**Signature move.** Three panes that read left to right like a sentence: WHERE (dark folder rail) -> WHICH
(conversation list) -> WHAT (the thread). The dark rail carries the brand so the two working panes can stay
almost white. Second move: the thread is typeset, not bubbled - each message is a block with the sender line
on top and the text beneath, separated by space, the way a good email client renders it.

Fonts: Figtree. Accent petrol `#24707A`. Body 13.5; thread body 14.5/1.65.

## Layout
A dark labelled rail 216 (`--rail` #15302F: Inbox groups - Unassigned, Mine, Mentions, then Team inboxes,
then Views; counts right), then the conversation list 340 on `--panel` (#F7F8F8, no border - the tone
separates), then the thread on `--canvas` white, then (optional, toggled) a 300 customer column with a 0.5px
left line. No top bar across the whole app; each pane owns its own 50 header.

## Components, exact
- **LIST HEADER** 50: inbox name 15/500, count 12.5 `--ink3`, then Open / Snoozed / Closed segmented and a sort
  trigger on a second 40 row.
- **CONVERSATION ROW**: padding 12 16, radius 9 inset 0 6 (rows sit inside the pane with 6 of margin so the
  selected chip has room). Line 1: 6px unread dot (or 6px space), customer name 13.5 (500 if unread) flex,
  time 12 `--ink3` right. Line 2: subject 13 `--ink` truncated. Line 3: preview 12.5 `--ink3` truncated, then a
  20 assignee avatar right. Hover `--panel-hover`. SELECTED = `--panel-sel` white chip + `--e1` + 0.5px ring.
  Three lines max; no tags on list rows (tags live in the thread header).
- **THREAD HEADER** 50 + 40: subject 15/500 one line, then a row of quiet triggers - Assignee, Status (dot +
  word), Priority, Tags (dot tags), Snooze, then Close as the primary.
- **MESSAGE BLOCK**: max width 720, padding 18 0, a 28 avatar, sender 13.5/500 + email 12.5 `--ink3`, time 12
  `--ink3` right; body 14.5/1.65 `--ink2` below, indented to the text start (40). Customer and agent messages
  look the same except the agent's avatar. Messages separate by 0.5px `--line-soft` rules between them.
  Quoted history collapses to a "..." 26px chip.
- **INTERNAL NOTE**: same block on `--note` (#FBF7EC) radius 10, padding 12 14, with "Internal note" 11.5
  `--ink3` label. This is the one tinted surface allowed, because it must never be mistaken for a reply - text
  stays `--ink`, not a same-hue tint.
- **REPLY BOX**: docked at the bottom of the thread, radius 12, 0.5px ring + `--e1`, a 32 tab row "Reply /
  Note" (segmented), the editor 14.5 min 96, a toolbar of 28 icon buttons (attach, snippet, emoji-free format),
  then "Send" primary with a split chevron (Send and close / Send and snooze).
- **CUSTOMER COLUMN** 300: 40 avatar, name 15/500, company 13 `--ink3`, key-value list (plan, MRR, location,
  local time), then "Recent conversations" as 13 rows.
- **SLA / WAITING**: on the row's time, "12m" in `--warn` past 80% of SLA, `--bad` once breached. No banners.
- Keyboard: `J/K` move, `E` close, `R` reply, `N` note, `A` assign, `H` snooze.

## Never
Chat bubbles for email · coloured tag pills in the list · a light grey everything (the dark rail is the
contrast) · an empty customer column · avatars as photos.

## Petrol style (reference: references/screens/harbor-inbox-petrol.jpg - Intercom, Front)
`data-style="petrol"`: the deep teal rail carries the brand; four panes - rail, list 310 on `--panel`, thread,
290 customer column with collapsible sections. For messenger channels, bubbles are allowed: theirs on `--sunken`,
ours solid `--accent` with white text, internal notes on `--note` with ink text.
