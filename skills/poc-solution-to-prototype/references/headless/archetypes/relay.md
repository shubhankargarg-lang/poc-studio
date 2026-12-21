# 13. RELAY - requests that need a decision: approvals, intake, leave, procurement, access, onboarding, expenses
`<html data-archetype="relay">` · surface: **clean** · fonts: `bun add @fontsource-variable/instrument-sans`
References: Ramp approvals, Rippling, Linear Asks, Workday inbox done right. Studied for: decision-first layout.

**Signature move.** Every screen is organised around the NEXT DECISION. The approver's queue is a focused
list where each item carries exactly what is needed to decide - who, what, how much, why, what policy says -
and Approve / Decline sit on the item itself. Opening a request is optional, not required. Second move: the
journey of a request is a vertical timeline of plain steps (dot + text), never a horizontal stepper with
numbered circles and connecting bars.

Fonts: Instrument Sans. Accent steel `#355E8C` for primary and links; approve uses the accent, decline is a
ghost button. Body 13.5. Radius 10.

## Layout
The shared 224 rail (For me to review - count, My requests, Team, then Policies, Settings). Top bar 50 with
the primary "New request". Two-pane: the queue 420 on `--canvas` with the detail filling the rest on
`--raised` white, separated by a 0.5px line. Requesters (not approvers) get a single column of their requests
with status, max 880.

## Components, exact
- **QUEUE ITEM**: padding 14 16, radius 10 inset 0 8. Line 1: 22 avatar, requester 13.5 `--ink`, type 12.5
  `--ink3` ("Laptop - procurement"), age right 12 `--ink3`. Line 2: the ask as a sentence 14 `--ink`
  ("MacBook Pro 14, 36 GB for the new design hire"). Line 3: amount 14/500 tabular + one policy fact 12.5
  (`--ok` "Within budget" / `--warn` "Over limit by $420" - plain text). Hover reveals "Approve" (primary 28)
  and "Decline" (ghost 28) at the right of line 3. Selected = `--sunken` fill. Items separate with 4 gap, no
  rules.
- **REQUEST DETAIL**: padding 28 32, max 720. Type 12.5 `--ink3`, title 22/500, requester line with avatar.
  Then the decision block: ONE `--sunken` container radius 10 padding 16 18 with amount 24/500, cost centre,
  policy result (dot + sentence), budget left after approval - label-over-value cells with internal hairlines.
  Then "Why" as body text 14/1.6. Then attachments as 40 rows (file icon, name, size `--ink3`).
- **DECISION BAR**: sticky at the bottom of the detail, padding 14 32, white with `--e2` upward
  (0 -2px 8px -4px), a borderless "Add a comment (optional)" input flex, Decline ghost 32, Approve primary 32.
  After a decision: an inline toast with Undo for 5s; the item animates out of the queue (height collapse 220ms).
- **TIMELINE**: vertical, 18 gap, each step a 7px dot (done `--ok`, current `--accent` with a 3px 20% halo,
  waiting = a hollow 1px `--ink3` ring) on a 0.5px `--line` vertical connector, the step name 13.5, who + when 12.5 `--ink3`.
  Comments appear in the timeline as 13.5 text under the step.
- **NEW REQUEST**: choose a type from a list of 6-10 text rows (icon 16 + name 13.5 + one-line 12.5 `--ink3`
  description) - not a grid of cards. Then the shared composer with fields as pills; amount and date are inline
  inputs 32 tall. Policy check runs as they type and shows as one plain sentence above the submit button.
- **REQUESTER STATUS**: each request as a row: type, title, amount, status dot + word ("Waiting on Arjun -
  Finance"), updated. The current approver's name is always visible.
- **EMPTY QUEUE**: "Nothing waiting on you" 14/500 + "Requests you need to approve appear here." - and the queue
  pane collapses so the page shows My requests instead. Never a celebration illustration.

## Never
Horizontal steppers with numbered circles · status pills · approval buttons only inside a modal · a form of
bordered inputs in a modal for new requests · red-filled "Reject" buttons on every row.
