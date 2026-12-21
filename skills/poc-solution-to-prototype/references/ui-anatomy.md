# UI anatomy

**The layout comes from the situation, not from a template.** For each screen, first ask what the user is trying to do and what they act on (`view-selection.md`), and which situations are present (`situations.md`); pick the layout from the table below, then build it in the matching anatomy. Two screens in one app can, and usually should, have different layouts. Log the choice and the reason per screen at Gate B.

Everything is built only from Orbit ES components and the DS type scale. Measurements come from reference demos (Dec 2026) at a 1633 × 928 window; they are targets, not pixel laws.

## Layout by situation

| Situation on this screen | Layout | Leads with | Never |
|---|---|---|---|
| Many similar items wait on a person; a manager oversees the set | **Book + queue** (list page below) | KPI row → analysis row → work table | A map or chat as the hero |
| Things sit in places or move between them | **Map canvas** (map page below) | The map, with a floating card of the few numbers and the list | A table under a small map |
| One record is judged from documents | **Record beside the document** | Checks or AI summary left, the document right | Fields copied out of the document with no document |
| One record is watched over time | **Record with section nav** | Agent insight, then key agent actions | A long scrolling form |
| One object moves through stages and gates | **Object page with a stepper** | Header card, the stepper, the current step's work | Stages as separate nav items; a stepper on a list page |
| An open question, or the user wants to explore | **Chat + canvas** | The question; the answer lands as a working surface | Bubbles of text with no action |
| The user makes an artefact (letter, plan, creative, quote) | **Studio** | Chat left, the live artefact right, one toolbar | A form that produces a file elsewhere |
| A team's caseload across a few stages | **Board** | Columns by stage, cards with owner and reason | More than 5 columns |
| Time slots, shifts, appointments, runs | **Calendar or timeline** | Today and the conflicts | A list of dates |
| An executive's monthly decision | **Cockpit** | What needs a decision, with money; then what is going well | Walls of tiles; zeros |
| The end customer's own view | **Portal** | Their item, its status and the one thing they can do | KPI rows, internal jargon, stat cards |
| Someone on the floor or in the field with a phone | **Mobile, one column** | The next task, thumb-reachable actions | Tables, hover |
| Limits and rules the business sets for agents | **Settings with live dials** | What changes if the dial moves | Toggles with no preview |

The anatomies below are the shapes these layouts take. Use the parts that fit the situation and drop the rest: a portal has no KPI row, a chat screen has no table, a map page keeps its numbers in the floating card.

## Shell

- **Icon rail** (`PlatformRail`, 64–72 px, page colour) on the left: logo, one icon per destination (5 or fewer), a gap, then "Check for updates" and the avatar at the foot. The rail never holds the bell.
- **Notification bell** is always the last item at the top right of every page header, after the primary actions (`App.bell()`, already added by `App.title`; a hand-built header must add it too). 36 px, with a solid red count when there are unread items. A labelled sidebar only when an app has more than 6 destinations.
- **No top bar.** The page title is the top of the page.
- **Floating assistant**: a 56 px round button bottom right (icon about 30 px). It opens the copilot (`CopilotPane`) as an overlay panel fixed to the right edge, on top of the page, with 3 starter prompts that fit the current screen. It never takes a column or pushes the content (the template's `.ux-pane` / `.ux-ask` already do this).
- **Avatar menu** (`Menu`): current persona, Switch persona list, Reset to start, Appearance (light/dark), Log out.
- **Cover screen** before the app: split layout, left half an illustration or a small diagram of the story with one live-looking record tooltip and a one-line promise under a large title; right half the client logo and a prefilled sign-in. One click enters the app.

## Page width and rhythm

- Content is fluid: from the rail + 20 px to the right edge − 20 px. Tables and full-width cards use the whole width.
- 16 px between cards in a row; 20 px between rows of cards. Card padding comes from the component (about 18 × 20).
- No description paragraph under page titles; the page's lead element (KPI row, map, document, stepper) explains it.

## List page (book + queue)

1. **Title row:** `PageHeader` title (display size of the DS scale) left; on the right a `SegmentedControl` when the app has two views of the same thing (e.g. List / Map), nothing else.
2. **KPI row:** 4 `StatCard`s in one strip (the craft layer joins them with hairlines): label (micro caps), the number (Figtree 500), one line under it with the limit, delta or context. One card can be "selected" to filter the table.
3. **Analysis row** (book views): 2–3 cards that explain the numbers — a distribution or stage chart whose bars filter the table, a reasons chart, and the agent insight. Or segment cards (one per segment: limit, amount short, progress bar of recovered vs total, average).
4. **Agent insight** (one per page): full width or inside the analysis row, AI colour background, one or two sentences with the numbers, never more.
5. **Work table:** `StandardTable` full width: title + count, segmented status filters with counts, search; 6–8 columns; two-line cells (name over ID/place; status tag over the next step and its date); mono for IDs, amounts and clocks; pin column for priority rows; a chevron at row end; pager inside the card; "Sorted by …" in the footer.

The first view (above the fold) shows the title, KPI row and analysis row, and the top of the table.

## Images in every layout

Real faces, logos and photos follow `imagery.md`: a portrait on every person in the loop (assignees, approvers, activity, notifications, calls), a logo on every named company and source, a photo of every thing the story turns on (record header, comparison, map hover card). On a portal and on record headers the image leads; on lists it sits small in the first column.

## Record page — judged from documents

1. Back arrow, then the record's logo or photo, then its name (no breadcrumbs anywhere in the app).
2. Title row: name (display), status tags and one meta line (ID · product · amount · term) on the same row; the decisions on the right: Send back (outline), Reject (secondary), Approve (primary, disabled until checks pass).
3. KPI row: 4 cards, each number with its limit ("37.4% of the 50% limit").
4. Split body 50/50: left a tabbed card (AI summary · Document checks · later stages as tabs appear); right the document viewer (picker, page x of n, zoom, "Extracted and verified" legend with flagged-field count, source logo).

## Record page — watched over time

1. Back arrow + title (display) + status tag; chips under the title (type, ID, owner or site).
2. Actions on the right: Call, Message, Schedule visit (outline buttons).
3. KPI row: 4–5 cards (amount at risk this month first).
4. Body: left section nav (~200 px) with a health dot per section; main column: agent insight (Summary / Impact, score ring, the record's mini-history strip), then **Key agent actions** timeline (reason line with source chips → step card with an evidence button), then section content.

## Map page

Map fills the content area under the title. Floating left card (≈420 px): KPI mini-grid (2×2), agent insight, the run/route list with status tags. Top right: map-mode segmented control, zoom. Bottom centre: filter chips. Bottom right: legend. Clicking a place swaps the left card for that place's panel (back arrow, name, status, call/message icons, tabs).

## Overlays

- **Right drawer** for anything read or written in detail: messages, tickets, nudges, calls, documents, comparisons. Header with a tile icon and two lines (title, context), body, sticky footer with Cancel + primary.
- **Centred compact modal** for decisions (decision cards, ≤ 520 px wide) and for evidence viewers that need width (graph, certificate, transcript).
- **Hover card** (dark, 3–4 key values) on pins, chart marks and dense indicators.
- **Toast** bottom centre after every action, with Undo when the action can be undone.

## Placement habits

1. Numbers before work.
2. One agent voice per page, same Summary / Impact shape everywhere.
3. Decisions in one place, same order, on every record.
4. Quiet chrome: the rail (destinations, updates, avatar) and the bell at the top right of the header; nothing else around the page.
5. Detail slides in from the right; decisions open centred.
6. Hover tells before click.
