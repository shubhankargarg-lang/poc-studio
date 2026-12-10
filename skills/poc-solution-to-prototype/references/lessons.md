# Why first versions missed — and what to do instead

Drawn from nine POCs (Heineken AP, SHU retention, Sirion support portal, Brink's control tower, Kroger GTM Studio, Daikin Inventory IQ, Pentland Kickers, SailPoint Deal Workspace, Maison Aurelle Luxury Retail IQ). Each cause cost at least one full round of rework.

| # | Cause | Example | Do instead |
|---|---|---|---|
| 1 | Our words, not the client's | Kroger promo v1 ("Plan/Live", "launch allowance") rejected; Daikin data screen "more to an architect… make it more business focused"; SailPoint modelled our objects when the client's spec named its own Salesforce objects | Glossary first; client nouns on every label; client's schema in the data model |
| 2 | Wrong positioning | Heineken v1 sat on top of the competitor that runs their AP today, with a "vs" screen | Positioning check at Gate A; competitor never on screen; differentiation in the talk track only |
| 3 | Wrong industry or legal facts | Cross-border VAT charged wrongly, invalid VAT ID formats, a regulation cited that did not apply; a refrigerant substitution that is illegal in practice | Industry and legal truth check; flag what is unverified |
| 4 | Modules instead of a flow; too much on screen | Control tower v1 "cluttered"; retail v2 "not a proper flow", v4 "too much scrolling"; nine co-equal cards with none first; nine nav items | ≤5 nav items; merge connected journeys; minimal scroll; one thing first per screen |
| 5 | Demo props showed | "Simulate arrival" buttons; "demo", "sample data", "illustrative", "Prototype · demo account", "Wireframe", "(Copy)" on screen | No props; per-number assumption tags; timed events instead of buttons |
| 6 | Design system copied loosely (again on Aditya Birla Capital, Dec 2026: custom rows, inline paddings, tables without search/filter/sort, a floating chat card instead of SidePane) | Studio rejected for look-alike classes; ported screens with six paddings and four radii | Use the DS components exactly; normalise ported code to one card |
| 7 | Wrong surface for the user | A lineage screen for a business user who wanted "what is this inventory telling me" and asked for chat, not charts; a help centre built as an LMS with hero banners | Pick the view from the user's first question (view-selection.md) |
| 9 | Below the reference bar (Aditya Birla Capital, Dec 2026, against a reference demo for the same brief) | 280px sidebar and fixed width used 74% of the screen; no KPI row on queues; one record per list; WILL / WILL NOT modals; schematic map; timers instead of presenter pacing; no review rounds | Ask for a reference demo at Step 0; ui-anatomy.md; archetypes + data at scale; decision cards; Leaflet with region shapes; Store.advance; review-loop.md |
| 8 | Decisions and fixes never reached the shared copy | Auto-approval removed by decision, still in the shared link; an audit listed number clashes, then an older copy carrying them was shared; one rename applied everywhere broke three screens | Decision log checked at the end; one live link; renames applied only where they belong |

## From the reference-bar test build (Dec 2026, three scored rounds)
- An arithmetic pass finds what screenshots hide: a quantity × rate that doesn't equal the total shown, a document that contradicts its own summary, a day count that doesn't match its date. Multiply every number out before the first critique round.
- Every sentence that quotes a number reads it from the data pack through a helper, so regenerating data never leaves a stale figure in copy.
- Generated names fit the place (region pools) and are unique across lists; first names don't repeat inside one small group.
- A map drawn from region shapes without tiles works at country zoom; when it zooms to one place, add permanent place labels and label any proposed movement, or it reads as empty.
- Toasts: two at most; no Undo on an action that has left the system (something handed over, a message or letter sent).
- Stages sort in process order, not alphabetically; a rank lookup must not use `||` on a rank of 0.

## What worked (keep)

- The client's nouns on every label.
- One small, client-specific edge case with money or a date as the hero (crate deposit 50 / 46 / 47 = €234; one shoe size with no barcode makes the style miss the drop; dock with 310 cartons due and room for 220).
- A reason on every queue row and insight; sources as chips; decision cards (numbers against limits, conditions, attestation) on every approval.
- State that updates everywhere after an action; time passing on screen.
- Live preview of the outcome beside the editor.
- A score with its definition beside it; charts annotated with the cause; "$ lost per day late" framing.
- Lost-demand capture ("record turned-away customer").
- "What the customer will see" on internal actions.
- Reference builds compared feature by feature before building.
- A date picker or reset path that lets a presenter replay the story.

- **Hand-made look-alikes slip in under time pressure** (Multiplier, Dec 2026): an icon-in-a-circle avatar fallback, a custom wordmark chip, a custom source chip and custom message rows passed the eye but not the client's rule. Use each component's own fallback; check with final-check §7.

- **Multiplier, 6 Dec 2026: steps without a contract.** The BRD listed each journey's stages as names and statuses, and only the hero's current step (right-to-work check) was specified in depth. The build therefore had one rich step and five labels; clicking through Karthik's steps showed the same body every time. Fix: a step contract per stage (owner, fields, checks, documents, output, actions, waits on) in BRD §6, and a step card per step in the build.

- **McCain, 8 Dec 2026: insights written in planner shorthand.** Briefs said "SKU 10482 is at 84%", "length grade 31% long against 40% planned", "Week 4 is 52,000 lb short of available-to-promise", "Plover backfill". Correct, but only a supply planner could read them. Himanshu: the English across the app, especially insights, must be simple and direct for anyone. Fixed by rule 16 and the plain English test in the final check: "We can only ship 84% of Copperline's long-cut fries this week. The potatoes in storage are too short, and one batch is on hold."

- **McCain, 8 Dec 2026: only the hero worked.** The hero journey (Copperline) was deep, but Today's actions, signals and promises on every other account led to a page with nothing to do. Himanshu asked for all follow-up actions and product journeys to be scoped and built. Fixed with an action-plan engine (`plays`: agent, people and waiting steps, each with an output) and seven more journeys across two personas. Scope every account that shows a signal or promise, not just the hero.
