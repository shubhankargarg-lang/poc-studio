# Where components go, and how information is shown

**Rule underneath everything:** a component's position follows the reading order of the decision. Top = what needs me. Left = the list or the argument. Right = the detail, the evidence or the AI. The client DS sets exact sizes and tokens; this file sets position and order.

## Feature → home

A feature lives on the screen of the object it acts on, not in its own nav item. Ask and notifications belong to the shell. Settings and agent limits sit in the avatar menu unless setting them is a persona's main job (SKILL.md step 16).

## Job → component

| Job | Component |
|---|---|
| Spot something | Insight card or queue row with the reason |
| Decide | Case page: argument left, evidence right; options compared on net impact |
| Act or write | Decision card (situations.md) for approvals; drawer with the full message for anything sent; before/after where a value changes |
| Understand an action in detail | Drawer beside the screen it came from |
| Generate | Studio: chat beside the live draft |
| Track | Step tracker or timeline |
| Set limits | Settings with live dials and a change preview |
| Learn | Rule list with replay on past cases, approve, roll back |
| Explain | Collapsible agent trail inside the card |

## Data shape → visual

| Data shape | Visual |
|---|---|
| One number | Metric card: label, value + change pill (coloured by good/bad, not sign), comparison line. A trend goes in a chart of its own |
| Spread across places | Map |
| Ranking across items | Ranked horizontal bars |
| Change over time | Line chart annotated with the cause |
| Parts of a whole | Stacked bar |
| Reconciliation | Match grid (document × field, source per cell) or netting tiles (e.g. 50 / 46 / 47 / 1) |
| Evidence | Document viewer with read fields highlighted ✓ / ✗ |
| Options | Comparison table on net impact, with checks per option |
| A thing's history | Timeline with unusual gaps marked |
| Who does what | Assign chip: suggested person, role, one-line reason |

## Screen regions, in order

Use a region only when the screen brief has a function for it. This list gives the order and position of what is there; it is not a list of what must be there.

**Shell and header:** follow `ui-anatomy.md` — left navigation with the avatar at the foot, the assistant as a tab on the right edge, no top bar; title left, decisions or a view switch right, and the notification bell last at the top right of the header.

**KPI row (only when the first question on the page is a number, step 18b):** up to 4 StatCards across the full width, each with its limit or delta; the first view shows it with the analysis row and the top of the table.

**Home (kind chosen at step 16b):** chat entry: greeting, input, the top items that need the person. Metric cards: cards, then table and charts left, insights right with the immediate actions (scrollable) under them. End customer: their own item, its status and the next step.

**List + detail:** two independent cards, list left, one section at a time right. No long scroll.

**Case page:** recommendation and decision bar on top; argument left (~400px), ending in the actions; evidence in numbered tabs right, so each claim jumps to its proof. A claim with no evidence tab is not a claim.

**Map screen:** floating list card left over the map; legend bottom; zoom right; detail drawer from the right; the map reacts to the selection.

**Object page:** header card (photo, IDs, key facts, readiness) repeated on every step → step tracker with workflow chips → the step's content.

**Chat + canvas:** chat left, canvas right, one toolbar on the canvas. For a customer-facing chat, full width until a guide or video opens the split; records open in a drawer.

**AI rail:** AI summary pinned on top; compact cards scroll inside the rail. A "handled by the agent" panel has no buttons, only a "needs a person" chip where needed.

**Insight card:** type chip (e.g. Drop risk / You decide / Overlap) → headline → at most 2 claims → collapsed agent trail → actions.

**Table:** title + count → segmented status filters with counts → search → table → pager inside the card, full width. Two-line cells (name over ID/place; status over next step and date); mono for IDs, amounts and clocks; numbers right-aligned; a chevron at row end; as many rows as fit without page scroll (5–10); no scroll inside the table.

**Modal:** decision cards (situations.md) — terms, numbers against limits, conditions, attestation, the amount on the button. Never WILL / WILL NOT lists. After confirm: toast with Undo, and every affected screen updates.

## How information is written

- Sentence first, then the number ("SLA misses drove most of the 15-point drop").
- The reason sits next to the item ("why it needs you").
- Sources as chips; confidence in words, not raw percentages, unless the client uses percentages.
- Relative dates where they drive action ("in 42 days"); exact dates on records.
- A score always carries its definition ("0–100: how much sells at full price… below 70 needs action").
- Never the same words twice between a card and its drawer.
- Overview cards show 3–6 rows; work tables show a full page (8–10) with the pager; an insight card holds at most 2 claims.
- One primary button per area; no card borders, left stripes or gradients; one icon pack; the AI colour only for AI; text sizes from the DS type scale only.
- Premium = whitespace, not more content. Vary layout by job rather than repeating tiles on every page.
