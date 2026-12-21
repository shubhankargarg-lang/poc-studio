# Situations → patterns

The skill is not tied to an industry. It looks for **situations** in the client's process and applies the pattern each one calls for. List the situations present at Gate A; every one listed must be visible in the build.

Examples in brackets are illustrations only, from lending, retail, logistics, support and manufacturing POCs.

## Always (every POC)

| Rule | What it means on screen |
| --- | --- |
| Packaging asked | Gate A asks by audience first (customer-facing app and internal app when both act), then one or several staff apps. Use cases are sections or tabs. Logged, and reopened if the actor map changes. |
| Primary journeys | Every raw ask has its ordinary journey, clickable from the first stage to the last (step 9b). |
| Nav and screens from the requirement | Each traces to a function row and a raw ask (steps 13–19). No page is standard. |
| Two levels | Only when a manager is in the actor map: a book view (their decision about the whole set) above the worker's queue. |
| Hero + archetypes | One hero and 3–5 scripted archetypes per list, each a different situation with its own layout and action. Every row on a list's first page meets the quality floor (real copy, consistent numbers, opens something specific). |
| Data at scale | Main lists hold hundreds of generated rows (`scripts/gen_records.py`); every count equals a sum over the pack; pagers page. |
| Contextual layout | Each screen's layout is picked from its situation (`ui-anatomy.md` → Layout by situation) and logged with the reason; screens in one app differ when their jobs differ. Shared: fluid width, one agent insight per page, decisions top right. |
| Imagery | `imagery.md`: a real portrait for every person in the loop, the official logo of every named company or source, a real photo that matches every thing the story turns on. Free-licence stock, the client's own site and Wikimedia; credited; offline files. |
| Demo shell | Cover screen, avatar menu (switch persona, Reset to start, light/dark), notifications drawer, the assistant as a right-edge tab, state kept across reloads. |
| Presenter pacing | Story events wait for "Check for updates" (`Store.advance()`); timers only for opt-in auto-play. |
| Evidence per agent action | Every agent action names its reason, its sources (logos/chips) and one evidence object that opens. |
| Review loop | `review-loop.md` between Gate C and delivery. |

## When the situation calls for it

| When | Then | Notes |
| --- | --- | --- |
| A person approves something with money, risk or compliance at stake | **Decision cards.** Approve: terms strip → the agent's recommendation with each number against its limit → conditions to tick → optional note → "I have reviewed…" attestation that unlocks the button → the amount or object on the button. Send back: to whom (segmented), the contact and their usual reply time, the drafted ask, documents/items requested as chips, reply-by date, "SLA while waiting: paused". Reject: reason codes required, note. After approval: toast with Undo, and the next best action appears where the work continues. | Never WILL / WILL NOT lists. Limits live in the numbers and conditions. |
| A record is judged from documents (applications, claims, invoices, contracts, inspections) | **Summary beside the document.** Split view: AI summary (Summary / Impact, score ring) or checks list on the left, document viewer on the right (document picker, page count, zoom). Opening a check moves the viewer to the source document and marks the field. Every extracted field has a tick or cross and an info tip that explains the check across documents. | Documents are rendered from the data pack by `docs.js`, not shown as file cards. |
| Things sit in places or move between them (stores, branches, plants, vehicles, shipments, sites) | **Map as the canvas.** Leaflet with the region shapes of the country shaded by the measure that matters (exposure, stock-out risk, delay), pins with counts, arcs for movements (dashed when planned, alert colour when late), hover card per pin (3–4 key values), a working panel per place (tabs, a capacity chart with its limit line, one-click fix), filter chips that dim places outside the filter, a run/route list floating left. | Map modes as a segmented control (e.g. Exposure / Movements). |
| A record is watched over time (accounts, borrowers, assets, patients, machines) | Section nav with a health dot per section; trend charts; "what changed" as a one-line column on every list row with an "agent suggests" column beside it. | |
| A process has stages and deadlines | Stepper with day labels and dates (Day 0 … Day 20), the current step outlined, missed steps in the alert colour; SLA clocks as text (mono is for ids only) on lists, with a warning sign when breached. | |
| Work waits on outside parties (suppliers, valuers, carriers, customers) | Send back with SLA paused; a contact-attempts log (time, channel, outcome); reply-by dates; nudge drafts that show the earlier message above the new one. | |
| A conversation with a person changes the outcome | **Set piece: live call or thread.** Drawer with a coaching hint, a transcript that streams line by line (translated if needed), the hint updating as the person reacts, and an outcome (payment, promise, confirmation) that updates every number on every screen; saved to activity with recording and transcript. | |
| The story has an end customer (borrower, shopper, patient, citizen, dealer) | Decide at step 5b whether they lead or support. If they lead, their portal is the first screen built and the hero opens there. Either way it is their own app, separate from the staff app and on the same data, so an action in one shows in the other: branded portal, the same record from their side, "picked for you" items, actions they can take. | Never a customer view behind a persona switch inside a staff app. |
| The agent links data across many sources | Reasoning graph: the records around the subject (entity types, counts), "How the agent got here" in 3–5 steps; clicking a step lights its records. | |
| A rule or policy causes repeated failures | Book-view insight: clusters by product/segment (bubble or bar), the cause in one sentence, money lost, what a fix would save, current rule vs recommended rule, the evidence numbers, "View in policy" with the clause highlighted, affected records. | Optional: a new-product or market opportunity card. |
| One agent's output starts another's work | Show the hand-off: an approval creates the next agent's score, task or plan on the record and in the queue. | |
| Most of the user's day is asking about and acting on records, the same across every page | **Chat-first home** (Sirion support-portal pattern): Greeting (client mark, "Hello <i>Name</i>") → Composer → the top 3 "needs you" items under the input. A question streams its steps (ThinkingSteps, folding to "Checked N things"), then answers with RecordRows and a SuggestionCard whose buttons do the action (approve, ask a partner, draft). The same engine runs in the assistant panel on every other page; hide its tab on the chat home. The manager keeps a cockpit home. | No conversation starters on the home; free text matches a ticket by name or ID. |
| Messages go to people outside | Drawer with the full message as it will be sent (channel tag, To/Cc, subject, body), the earlier message above it when it is a follow-up, edit in place and "rewrite with the agent", Send in a sticky footer. | |
| Notifications exist | All / Unread / Assigned to me; grouped by day; agents and people; each opens the exact record, tab and document; it retires when its state changes. | |
| The client's asks are narrow but adjacent value is obvious | Offer 2–3 adjacent use cases with their value at Gate A; build only what is accepted. | |
| Physical things carry the story (goods, collateral, property, equipment) | Photos that match each record's fields, on the record header, in comparisons and on map hover cards; source and partner logos on every check (`imagery.md`). | Never photos of real, identifiable people. |
| Companies are the customers or counterparties (B2B accounts, suppliers, carriers, dealers) | Their logo in the first column of lists and on the record header; a contact with a real portrait on the record. | Real logos for real companies named as such; fictional companies get a generated mark from `make_org_logos.py` (brand colour and a glyph for what they do), never initials and never a real or look-alike logo. |

## Set-piece menu (pick one per app at Gate A)

1. Live call or thread that ends in an outcome which updates every screen.
2. Persona switch to the customer's side of the same record.
3. Reasoning graph behind one agent decision.
4. A document arrives, is read in front of the audience, and changes the decision.
5. A map event (a run misses its slot) with a ticket raised and a recovery plan confirmed.
