# Which view fits which job

Pick the view from **the user's first question** and **the shape of the thing they act on** — never from the data we happen to hold.

| The user's first question | The thing they act on | View | Must have |
|---|---|---|---|
| **Where** is it short / stuck / leaking / late? | Things in places that move between places (stock, vehicles, shipments, pieces, routes) | **Map as the canvas** (Leaflet via `PocMap`, never schematic; views picked at Gate B — light default, satellite/terrain when the ground matters; opens framed on the country or region the data is in), floating list card left, detail drawer right | Map reacts to the selected item (route drawn, from/to highlighted); few pins, clustered; legend bottom; labels never collide |
| **What needs me today, and why?** | Many similar items waiting on a person (invoices, tickets, cases, deals) | **Work queue** ranked by business impact → **case page** | Reason column; one verb per row; case = argument left, evidence right |
| **Is it on track, and where should I look?** | A portfolio someone oversees (budget, accounts, regions) | **Cockpit** | Top third = what needs me; 4–5 metric cards with variance; going well / needs attention; 3–6 rows; no tile walls, no zeros |
| **Where is this one thing in its life?** | One object through stages, gates and departments (product style, deal, drop, case) | **Step tracker inside the object page** | Header card repeated on every step; workflow chips; next step gated; status updates after each action |
| **Can you find / explain / do this for me?** (open-ended) | A question, not a record | **Agentic chat + canvas** | Chat drives; the answer lands as a working surface you can sort and act on; screen-aware; ambiguity as chips; thread remembers; two issues = two cards |
| **Make me a draft I can edit** | A generated artefact (creative, slides, quote, letter, notice) | **Studio**: chat left, live artefact right, one toolbar | Edits by chat or by hand; save / write-back with before-after |
| **Who is at which stage?** | A team's caseload through a few stages | **Kanban board** | ≤5 columns; card = name, reason, owner |
| **Find the record** | Records | **Table** | Search → filters with counts → table → pager |
| **How do I…?** (self-serve) | Reference content | **Subtle knowledge base** | Search with the answer first, then results; slim rows; no hero banners, no LMS |
| **Is this agent safe to let act?** | Limits, rules, learned rules | **Settings with live dials** | Live preview of what changes; always-human list; learned rules with replay and roll back |

## Do not

- Put a map where location does not drive the decision.
- Put stat cards on a customer-facing portal.
- Make chat the hero for routine processing that should happen without asking.
- Show three equal panes; combine views only when one feeds the other (map + list + drawer; queue + case; chat + canvas).

## Persona and device

- One data set, several staff roles → a persona switch (end customers get their own app); each persona's screen must differ in substance, or drop the persona.
- Ask where the user stands. A user on a warehouse floor with a phone needs a one-column, thumb-reachable layout; the content stays, the layout changes.

## Placement of detail

- **Drawer:** peek at a record without leaving the list; understand an action in detail (reasoning, evidence, options) beside the screen it came from.
- **Modal:** a decision card (situations.md) for an approval; before/after for a write-back. A message or a document → right drawer instead.
- **Full page:** reading (knowledge base, case).
- Everything else behind tabs or collapsed sections. Minimal scroll.
