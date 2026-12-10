# Done-when checklists — one per step

A step is done when every box is ticked, or the gap is written as an open question with an owner. Show the phase's ticked checklists at each gate.

## Phase 0 · Intake
**0. Intake**
- [ ] Client name, website, business unit
- [ ] Every source location listed (Slack, email, meetings, documents, earlier builds)
- [ ] Buyer, room, presenter, demo date and format known — or listed as open questions
- [ ] Known decisions, competitors, systems, data status captured
- [ ] Logo and design system status known

## Phase 1 · Collect
**1. Raw asks**
- [ ] Every linked source read in full, including threads and attachments
- [ ] Each ask in `raw-asks.md` verbatim, with an ID (A-01…), source, author, date
- [ ] The client's own use-case list captured word for word, if one exists
- [ ] Contradictions between sources listed
- [ ] Sources that could not be reached named, with the connection that would help

**2. Glossary**
- [ ] Client nouns, process names, stage names, rules, roles and system names, each with where it was said
- [ ] Words to avoid listed (internal terms, competitor names, terms the client corrected)

**3. Decision log**
- [ ] Every decision and constraint found so far, with who, when and source link
- [ ] Autonomy limits and scope lines stated explicitly

## Phase 2 · Understand
**4. Problem statement**
- [ ] Current process: who, what, which systems, how long, where manual
- [ ] Gaps and AI opportunities: where time, money or risk leaks; what an agent could take over
- [ ] Data readiness: systems and ERPs, fragmentation, data present, data missing
- [ ] Every fact tagged `[client]`, `[client-research]` or `[industry]`
- [ ] Scale numbers found (volumes, people, sites, money) with sources

**5. Senior-PM write-up**
- [ ] Main use case first
- [ ] The manual pain stated in the client's words (the hero's "before")
- [ ] Client wording kept; enrichment marked as ours

**6. Positioning**
- [ ] Incumbent and competitors named
- [ ] What the client already runs (do not demo it as new)
- [ ] What must never appear on screen
- [ ] Differentiation line for the talk track

**7. Industry and legal truth**
- [ ] Tax, regulation, document formats, units, physical or safety constraints checked for this industry and region
- [ ] Any rule that changes what the agent may do written into the decision log
- [ ] Unverified items flagged

**8. Inferred gaps**
- [ ] Every assumption listed, with why it was made and what changes if wrong

**Gate A** — problem statement, pain, positioning, legal flags and inferred gaps shown; answers logged.

## Phase 3 · Shape the solution
**9. Solutions**
- [ ] Every raw ask mapped to a solution, or marked out of scope with a reason
- [ ] 2–3 solutions, each tied to a persona and an outcome
- [ ] No solution is "an agent" on its own

**10. Edge cases**
- [ ] Three per solution, each specific to the client or industry
- [ ] Each simple to show and carrying money or a date
- [ ] Recommended hero marked, with why

**11. Hero journey scripts**
- [ ] Beat table filled (screen, user action, agent action, what changes, line to land)
- [ ] Passes every box in `hero-journey.md`
- [ ] Before and after numbers stated

**12. Agents**
- [ ] Agent spec filled for every agent, no empty row
- [ ] Each passes the eight markers in `agentic.md`
- [ ] Named agents or one assistant chosen, with why
- [ ] Autonomy per action set, matching buyer readiness and the decision log

## Phase 4 · Structure
**13. Personas and day**
- [ ] Each persona: role, goals, day in time slots, functions in scope

**14. Device**
- [ ] Device and where the user stands, per touchpoint

**15. Views**
- [ ] A view per function from `view-selection.md`, with the first question it answers
- [ ] No map where location does not drive the decision; no stat cards customer-facing

**16. Nav**
- [ ] 5 items or fewer
- [ ] Connected journeys merged; no screen stands alone
- [ ] Every feature placed on the screen of the object it acts on

**17. Main object**
- [ ] Named per solution, with its stages and gates

**18. Module links**
- [ ] Every "action in A changes B" listed, and each visible on screen

**19. Screen layouts**
- [ ] Every screen, drawer and modal laid out by region (`placement-and-info.md`)
- [ ] Component per job and visual per data shape chosen
- [ ] Each screen answers: what needs me, why, what do I do, what changed
- [ ] Each screen fits one view; detail behind tabs, drawers, modals

**Gate B** — solutions, heroes, agent specs, view map and nav shown; **every journey (hero and each archetype's ticket type) scoped end to end with a step contract per step — no step left as a name only**; **agent-first or book-first home decided; action inventory with every action's surface contract (action-surfaces.md) shown, plus one rendered drawer and one rendered modal; four stat cards per persona page with question, comparison and trend; spec coverage matrix (every spec step → screen and state)**; map views (Leaflet layers, default, region) asked if any screen has a map; answers logged.

## Phase 5 · Data and behaviour
**20. Data pack**
- [ ] One "today"; every date fits it
- [ ] One cast with roles; nobody's name or role differs across screens
- [ ] Hero numbers locked; every other number derived, formula written
- [ ] Every total equals its parts
- [ ] The client's own schema used where it exists

**21. Behaviour**
- [ ] Every approval: decision card (terms, numbers vs limits, conditions, attestation) with Send back and Reject; gate and approver; write-back before/after; everything that updates
- [ ] Timed events listed with when they fire
- [ ] Reset demo data defined

## Phase 6 · BRD
**22. BRD**
- [ ] Every section of `brd-template.md` filled
- [ ] Every screen spec has layout, content, interactions, states, agentic elements, R-IDs
- [ ] Data layer, automations, connectors and agents complete
- [ ] Every requirement traces to a raw ask
- [ ] Published as a doc

## Phase 7 · Prototype
**23. Design system**
- [ ] Logo found on Google (official source: client site, Wikimedia, press kit), downloaded directly, looked at, vector preferred
- [ ] `client.json` written; `theme.py` run with 0 contrast fails
- [ ] Theme shown on a sample screen and approved (primary, sidebar, AI colour)

**24. Hero journey build**
- [ ] Each screen's regions listed with the component each uses (Component map); previews opened and markup copied
- [ ] Every table is a StandardTable with working search, filters, sort and pager
- [ ] No inline paddings; final-check §6 passed on 1440 px screenshots before publishing
- [ ] Built from `templates/app/` with one data pack; every action through `Store.update`
- [ ] Markup copied from component previews; maps via `PocMap` (Leaflet)
- [ ] Clickable end to end from a cold start, with real state changes and timed events
- [ ] Numbers match the data pack

**Gate C** — hero journey link shared; feedback logged and applied.

**25. Full build**
- [ ] Every screen, drawer, modal and tab in the BRD built
- [ ] Only design system components used

**26. Independent check**
- [ ] Run by a separate agent that has not seen the build
- [ ] Every box in `final-check.md` passes

**27. Deliver**
- [ ] One live link (the checked one), the BRD doc, open assumptions in one line
