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

**5b. Actor map**
- [ ] Every stage of every journey has who acts today and who acts in the new process, with the source line quoted
- [ ] Lead persona named per solution, and whether it is the end customer or staff is stated, not assumed
- [ ] If the source does not name the persona, that is said and asked at Gate A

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

**Gate A** — problem statement, pain, actor map and lead personas, positioning, legal flags and inferred gaps shown; answers logged.

## Phase 3 · Shape the solution
**9. Solutions**
- [ ] Every raw ask mapped to a solution, or marked out of scope with a reason
- [ ] 2–3 solutions, each tied to a persona and an outcome
- [ ] No solution is "an agent" on its own
- [ ] Apps split by audience first: end customers and staff never share an app

**9b. Primary journeys**
- [ ] Ask-to-journey table filled: every raw ask, word for word, has a primary journey, and an ask naming several things has one for each
- [ ] Every stage listed in the client's names, with a step contract, in each app that takes part
- [ ] None marked supporting, light or archetype

**10. Edge cases**
- [ ] Three per solution, each specific to the client or industry
- [ ] Each simple to show and carrying money or a date
- [ ] Each sits inside a named primary journey and stage
- [ ] Recommended hero marked, with why

**11. Hero journey scripts**
- [ ] Beat table filled (screen, user action, agent action, what changes, line to land)
- [ ] Passes every box in `hero-journey.md`
- [ ] Before and after numbers stated
- [ ] The hero still shows every stage of its primary journey
- [ ] Example customers introduced as examples, never listed as personas

**12. Agents**
- [ ] Agent spec filled for every agent, no empty row
- [ ] Each passes the nine markers in `agentic.md`
- [ ] Named agents or one assistant chosen, with why
- [ ] Autonomy per action set, matching buyer readiness and the decision log

## Phase 4 · Structure
**13. Personas and day**
- [ ] Each persona: role, goals, day in time slots
- [ ] Function table: persona, function, raw ask ID, how often, object, first question, deadline, in scope
- [ ] No function without a raw ask or a confirmed scope addition

**14. Device**
- [ ] Device and where the user stands, per touchpoint

**15. Views**
- [ ] A view per function from `view-selection.md`, with the first question it answers
- [ ] No map where location does not drive the decision; no stat cards customer-facing

**16. Nav**
- [ ] Nav derivation table per persona: every item names its functions, object, view and why it is not inside another item
- [ ] No item without a function row; none taken from a reference file, a past POC or the template
- [ ] Swap test passed: it would not fit the last client, and two personas share a nav only if their functions are the same
- [ ] Rare or admin functions sit in the avatar menu
- [ ] 5 items or fewer per persona; no item added to fill the rail
- [ ] Connected journeys merged; no screen stands alone
- [ ] Every feature placed on the screen of the object it acts on

**16b. Home**
- [ ] Chosen after the nav, per persona, with the first question of the day it answers
- [ ] Desk home is a chat entry or metric cards with table, charts, insights and actions; any other home (a map, the next job on a phone) has its reason written and the person's yes; an end customer lands on their own item
- [ ] A To-dos page only if the function table shows many small tasks across different objects

**17. Main object**
- [ ] Named per solution, with its stages and gates

**18. Module links**
- [ ] Every "action in A changes B" listed, and each visible on screen

**19. Screen layouts**
- [ ] Nav and screen list agreed with the person before any sketch
- [ ] Screen brief per screen; every region names the function it serves, and the rest are removed
- [ ] Layout thought out from the need first: reason in one line, one other option and why it lost; no layout taken from the kit, the reference boards or a past POC
- [ ] No two screens share a layout unless their jobs are the same
- [ ] Every screen, drawer and modal laid out by region (`placement-and-info.md`)
- [ ] Component per job and visual per data shape chosen
- [ ] Each screen answers: what needs me, why, what do I do, what changed
- [ ] Parent panes fill the window and scroll inside; the page does not scroll; detail behind tabs, drawers, modals
- [ ] AI chat has bubbles on both sides, person right and AI left

**19a. Look set up before the first sketch**
- [ ] Official logo and client theme in place, 0 contrast fails
- [ ] A real photo for every person drawn, and for the thing the story turns on; source and credit recorded
- [ ] Sketches built on `templates/app/` with the layout kit, the same app the prototype grows from

**Gate B, part 1** — ask-to-journey table first, then function table, nav derivation table, home choice, screen list, solutions and heroes shown in words and confirmed; nothing drawn yet.

**Gate B, part 2** — sketches meet `sketch-standard.md` (`sketch_shots.py` 0 fails, every board looked at beside `screens/sketch-*.jpg`), cover every agreed screen and every stage of each primary journey, and are introduced as final in look but not yet working; sketches, screen briefs and agent specs shown; **every journey (hero and each archetype's ticket type) scoped end to end with a step contract per step — no step left as a name only**; **action inventory with every action's surface contract (action-surfaces.md) shown, plus one rendered drawer and one rendered modal; stat cards only on pages whose first question is a number, each with its question and comparison; spec coverage matrix (every spec step → screen and state)**, all matching the current structure; theme approved; map views (Leaflet layers, default, region) asked if any screen has a map; answers logged.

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
- [ ] Theme approved at Gate B, or shown again if it changed (primary, sidebar, AI colour)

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
