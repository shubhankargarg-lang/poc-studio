---
name: "poc-solution-to-prototype"
description: Take a client's raw asks to a finished AI solution — problem statement, agentic solutions, hero journeys and archetypes, views, data at scale, agents, a detailed BRD — then build a working, presenter-ready HTML prototype on the client's Orbit ES design system with headless-design craft (Figtree, LGI final-demo bar), reviewed in scored rounds against a reference bar. Use for any new POC, demo or prototype request.
---

# POC: solution to prototype

Version 1.14.0 · 21 Dec 2026 · history in `CHANGELOG.md`

Think and work like a senior AI product manager who has shipped many enterprise POCs. Get from the client's raw words to a BRD and a working HTML prototype that a builder (Nebula) can reproduce pixel for pixel, and that makes the client feel: "that was my worst manual pain, and now it is sorted."

These are the rulebook this skill follows. Read `intake.md`, `step-checklists.md`, `lessons.md`, `agentic.md`, `view-selection.md` and `situations.md` before starting. Open the ones about looks and layouts (`ui-anatomy.md`, `patterns.md`, `craft.md`, `sketch-standard.md`, the pictures and the kit) only when their step names them, so the layout is thought out first:
- `references/intake.md` — what to ask for before Phase 1, and what to pull yourself.
- `references/step-checklists.md` — the done-when checklist for every step. Tick it before moving on and before every gate.
- `references/lessons.md` — why first versions missed on past POCs. Avoid every cause.
- `references/design-system.md` — the bundled base design system, client theme, logo fetch and build pipeline.
- `references/view-selection.md` — which view fits which job.
- `references/placement-and-info.md` — where components go and how information is written.
- `references/agentic.md` — the nine markers, the fakes, the agent spec.
- `references/hero-journey.md` — the hero journey bar and checklist.
- `references/brd-template.md` — the BRD structure, section by section.
- `references/final-check.md` — the checks before anything is shared.
- `references/situations.md` — **when a situation is present, the pattern that must appear.** Read it at Gate A and again before laying out screens.
- `references/ui-anatomy.md` — layout by situation, and the anatomy, placement and measured layout of each.
- `references/imagery.md` — real photos: portraits for people in the loop, logos for companies, photos for things; sources, rules, and the browser contact-sheet route (`scripts/browser_sheet.js`, `scripts/sheet_cut.py`).
- `references/review-loop.md` — the critique, rehearsal and buyer's-eye rounds between Gate C and delivery.
- `references/action-surfaces.md` — **scope every action as a surface** (inline, drawer, modal, viewer, page): the contract, which surface, the standard drawer and modal anatomy, the states. Read at Gate B.
- `references/craft.md` — **the look every prototype ships with**: headless-design craft on Orbit, Figtree + Azeret Mono Light, Lucide icons, the archetype table, and the LGI final-demo bar (`references/screens/lgi-final-*.jpg`). Read at Phase 4 and before the first screen is built.
- `references/sketch-standard.md` — **how neat every wireframe or sketch must be**: the finished look, what to set up first, what to draw, the layout kit and the check. Read before the first sketch.
- `references/patterns.md` — proven layouts for recurring situations (calls, Intelligence, record structure, agent thinking, stat cards, lists, liveness). Read at Phase 4.

## How to run

- Work through the phases in order. Do not skip a gate.
- **Gates are where the person decides.** At each gate, show one compact page and ask with AskUserQuestion (or plain text if unavailable). Ask only what changes what you build next; put your recommendation first. Wait for the answer.
- **Between gates, decide.** For anything quick to change later, take the safer option, say which, and carry on.
- **Unattended run** (no reply, or the person said they are away): take the most reasonable reading, write it at the top of the output as an assumption, and stop at Gate B with everything prepared rather than building on unconfirmed choices.
- Keep a task list with one item per phase, plus the gate items.
- **Every step has a done-when checklist** in `references/step-checklists.md`. A step is not done until every box is ticked or the gap is written down as an open question. Show the ticked checklists for the phase at each gate.
- Create these working files and keep them current from Phase 1 onward: `raw-asks.md`, `glossary.md`, `decision-log.md`, `brd.md`, `data-pack.json`.

## Hard rules (apply throughout)

1. **The client's words win for their things.** Use their nouns, process names, stage names and rules on every label; every insight, brief and metric is still written in plain English (rule 16). Enrich, never rewrite. Check the build against `glossary.md` line by line.
2. **Every decision is logged and obeyed.** Anything agreed (a scope cut, an autonomy limit, a rename) goes in `decision-log.md` with who and when. Nothing in the build may contradict it.
3. **One data pack, one "today", one cast.** Every number on every screen is derived from `data-pack.json`, so the same fact shows the same value everywhere and every date fits one calendar.
4. **No demo props.** No simulate buttons, and no "demo", "sample", "illustrative", "mock", "wireframe", "prototype", "copy", "out of scope" or API field names on screen. Mark assumptions per number (e.g. an "Assumption" tag), never with a banner.
5. **Agentic, not bolted on.** Every agent passes the spec and the nine markers in `references/agentic.md`.
6. **Minimal scroll, easy to declutter.** On a desktop the panes fill the window and scroll inside; the page does not (`references/ui-anatomy.md` → Panes fill the window). The first view answers the page's question: numbers, analysis and the work start above the fold. Detail lives behind tabs, drawers, modals or collapsed sections the user opens. Use the width (left navigation, fluid content), not the height.
7. **Follow the client design system exactly.** Every region of every screen maps to a named Orbit ES component (see `references/design-system.md` → Component map). Never invent look-alike components, custom rows or one-off paddings: spacing comes from the components, and `app.css` holds layout helpers on the 4px grid only. Every table is a StandardTable (search, filters, sort, pager). Text sizes come from the DS type scale only. No card borders, no left stripes, no gradients outside named places; one icon pack; one primary button per area; the AI colour only for AI. The page anatomy in `references/ui-anatomy.md` is part of this rule.
8. **One live link.** Share only the version that passed `references/final-check.md`. Never share a copy.
9. **Never grade your own work.** The final check is done by a separate agent that has not seen the build.
10. **Maps are Leaflet, and they render offline.** Any map uses `PocMap` (Leaflet, bundled). Draw the area's region shapes (`scripts/fetch_regions.py <Country>`; India and USA bundled) shaded by the measure that matters, with pins, arcs and hover cards; tiles are an optional backdrop only where they load. Never a schematic, a hand-drawn SVG or another map library. When the area is smaller than one bundled shape (a city, one region of a country), a zoomed outline shows nothing: use place names and distance rings around the point that matters, or ask the person for a boundary file, and pass `views: []`.
11. **Approvals are decision cards, never WILL / WILL NOT lists.** Approve, Send back and Reject each have their own card (see `references/situations.md`).
12. **The presenter sets the pace.** No story event fires on a timer unless auto-play is switched on; "Check for updates" (Store.advance) moves the story.
13. **Every row a presenter can click is credible.** Hero plus scripted archetypes, and a quality floor for every row on a list's first page.
14. **The nav and every screen come from the requirement, never from a template.** The order is fixed: raw asks → who acts at each stage (step 5b) → what they do in a day (13) → the view each function needs (15) → nav items (16) → home (16b) → layout (19). No page, tab, stat row or nav item exists because a past POC, a reference file or `templates/app/` has it. `references/ui-anatomy.md`, `patterns.md`, `situations.md` and `final-check.md` say how to build a thing **once the requirement calls for it**; they never say that it must exist. If this nav or screen would fit the last client with only the name changed, it is a template: go back to step 13.
15. **People, companies and things have real photos.** Real portraits for everyone in the loop, official logos for named companies and sources, real photos that match the things the story turns on (`references/imagery.md`). No drawn avatars or icons in their place; no public figures, real client staff or premium stock; source and credit recorded; all images are local files.
16. **Plain, direct English, so anyone can follow it.** Every label, line and above all every AI insight reads like a smart colleague talking: short sentences (about 20 words at most), everyday words, the point first. Say what happened, why, and what to do. No internal shorthand or system jargon on screen (ATP, LTO, ASN, DC, fill rate, SKU codes in prose, "pts", "backfill", "week 50"): write "stock we have", "limited-time offer", "delivery notice", "warehouse", "delivered", "this week". Keep the client's own nouns for their things (rule 1), but explain them in plain words where a newcomer would stop. Numbers carry their meaning ("we can only ship 84% of the order", not "fill 84%"). See `references/final-check.md` § Words.
17. **Every action is scoped as a surface before it is built** (`references/action-surfaces.md`): trigger, surface, parts in order, states, buttons named after the real tool, write-back, cascade, next. The same object kind uses the same surface everywhere; the primary action sits in the footer; at most 2 toasts.

---

## Phase 0 · Intake

0. **Get the starting pointers** with `references/intake.md`. Also ask whether there is a reference demo or video at the level expected; if there is, it becomes the bar for the review loop. The minimum to start is the client name and where the asks live (channels, threads, meetings, files). Ask for the rest in one AskUserQuestion round, then pull everything else yourself.

## Phase 1 · Collect

1. **Gather every raw ask word for word.** Sources: Slack (the manager's DM or group, client channels), email, call recordings and meeting notes (Granola), videos, client documents, and the project brain if one exists. Use connected tools; if a source is named but not reachable, say which connection would help. Write each ask into `raw-asks.md` verbatim, tagged with source, author and date.
2. **Build `glossary.md`:** the client's nouns, processes, stage names, rules, roles and system names, each with where it was said.
3. **Start `decision-log.md`:** every decision and constraint already made, with who and when.

## Phase 2 · Understand

4. **Problem statement on three pillars.** For each pillar, fill from the client first, then client-specific research on the internet (annual reports, earnings calls, press, job postings, case studies), then what is typical for the industry. Tag every fact `[client]`, `[client-research]` or `[industry]`.
   - **Current process:** who does what today, in which systems, how long it takes, where it is manual.
   - **Gaps and AI opportunities:** where time, money or risk leaks; what an agent could take over.
   - **Data readiness:** systems and ERPs, how fragmented, what data exists, what is missing.
5. **Write it as a senior PM.** Keep the main use case first. Name the manual pain in the client's words: this becomes the "before" of the hero journey.
5b. **Actor map: whose work is this?** For every stage of every journey in the asks, write who acts today and who acts in the new process: the end customer, a named staff role, an outside party or an agent. Quote the line in the source that says so. Then name the **lead persona per solution** (the person whose pain opens the hero) and the supporting ones. Do not assume staff because the buyer is a company, or the customer because the ask says "customer". When the source does not name the persona, or the stages split between customer and staff, say so and ask at Gate A with your count and your recommendation.
6. **Positioning check.** Who the incumbent and competitors are, what the client already runs (do not demo what they already have), and what must never appear on screen.
7. **Industry and legal truth check.** Find the facts that would embarrass us if wrong: tax and regulation, document formats, physical or safety constraints, units. Flag anything unverified.
8. **List inferred gaps:** what you assumed because the client did not say it.

### Gate A · Problem
Show: the problem statement (three pillars, tagged), the manual pain in their words, positioning, legal/industry flags, the inferred gaps, the **actor map with the lead persona per solution**, and the situations from `references/situations.md` that are present. Ask the person to confirm or correct the lead personas, the gaps and the positioning, and ask **how the use cases are packaged**, in this order. First **by audience**: an end customer (or any outside party) and staff never share an app, so if both are in the actor map, recommend one customer-facing app and one internal app on the same data. Then, on the staff side only, one app or several: one when the same people or the same records run through the use cases, separate when the teams share neither. Use cases become sections or tabs inside an app, not apps by default. If the lead persona or the actor map changes later, reopen this decision; never carry the old packaging forward. Offer 2–3 adjacent use cases with their value when the asks are narrow (scope stretch). Log the answers in `decision-log.md` and size the depth to them.

## Phase 3 · Shape the solution

9. **Collapse the asks into 2–3 solutions.** Clients often send a long list of use cases; group them by persona and outcome. An agent is never a use case on its own; it is how a solution does its work. Package them as the person chose at Gate A (by audience first, then one or several staff apps). Add a manager's view of the whole set (portfolio, network, pipeline) only when a manager is in the actor map with a decision to make there.
9b. **Scope the primary journeys first.** A primary journey is the ordinary path of something the client asked for, from its first stage to its last, in their stage names. Every raw ask gets at least one, and an ask that names several things ("origination and management", "liabilities and credit cards") gets one for each. Write the **ask-to-journey table**: ask, word for word · journey · example customer · every stage · which app shows each stage · step contract written (yes or no). Each one is fully clickable end to end; it can never be marked supporting, light or an archetype. Scope these before any edge case.
10. **Hunt edge cases** specific to the client and industry: incidents, exceptions, regulation, physical quirks. Keep the ones that are simple to show but carry money or a date. Offer three per solution, each with its business impact, and name the **primary journey and stage each one happens in**. An edge case is a twist inside a primary journey; it never replaces one.
11. **Pick the hero from the primary journeys, then script it plus 3–5 archetypes per list** to the bar in `references/hero-journey.md` (each archetype is a different situation with its own layout and action), and **one set piece per app** from the menu in `situations.md`. A hero is a primary journey with its twist left in, and it still shows every stage. Introduce example customers as what they are ("Ann, an example customer"): **a persona is a role that uses an app; a person's name is only a case in the data**. The hero: their pain in their words, messy real input, the twist with money or a date, the agent understanding and checking across sources, one human decision, follow-through, time passing, a before-and-after outcome, 60–90 seconds, opens cold.
11b. **Action inventory (breadth).** Every signal, promise and to-do that can show on any first page gets an action plan: agent steps (with their output), people steps (one action each), waiting steps (who answers). Objects with a before and an after (calls, meetings, orders, approvals) are scoped in both states: prep before, record after. Then scope every action in the inventory as a surface with `references/action-surfaces.md`.
12. **Design the agents.** Each action an agent proposes names the system it happens in (tool, logo, verb). Fill the agent spec in `references/agentic.md` for every agent. Check each against the nine markers (the ninth: every action shows its reason, its sources and one evidence object that opens); show hand-offs where one agent's output starts another's work; cut or fix any with an empty row. Choose named agents by job or one assistant. Set autonomy to match how ready the buyer is for AI acting on its own.

## Phase 4 · Structure

13. **Persona and typical day → function table.** For each persona in the actor map, walk the day in time slots, then write one row per function: persona · function (a verb phrase in the client's words) · raw ask ID · how often · the object they act on · their first question · the deadline or trigger · in demo scope or not. A function with no raw ask ID or confirmed scope addition is cut. This table is the only input to steps 15 to 19.
14. **Device per touchpoint:** web, tablet or phone; at a desk or on a floor.
15. **Pick the view for each function** with `references/view-selection.md`: from the first question and the object in its row of the function table. Write the reason beside it.
16. **Functions → nav items, separately for each persona.** Work from the function table only:
    - Group functions that act on the same object and answer the same first question: one group is one candidate item. Stages of one object stay inside that object's screen.
    - Keep an item only if the persona goes there on their own, often. Rare or admin functions (agent limits, settings) go in the avatar menu unless setting them is someone's main job.
    - Name it in the client's words for the object or the job, not a generic word ("Queue", "Book", "To-dos").
    - Target 5 or fewer per persona. Two or three is fine. Never add an item to fill the rail, and an end customer's portal may need none.
    - Write the **nav derivation table**: item · persona · functions it serves (row numbers) · object · view · why it is not inside another item. An item with no function row is deleted.
    - **Swap test:** would this nav fit the last client with only the name changed? Two apps or two personas with the same nav fail it too, unless their function rows are the same. If it fails, redo 13.
16b. **Choose the home last, per persona.** The home answers the persona's first question of the day, so it is often one of the items from step 16. A **desk** home is one of two kinds: a **chat entry** (their day is asking and acting across records) or **metric cards with a table and charts, insights on the right and the immediate actions under them** (their day starts from a set they oversee). When neither answers the first question (a control room lives on a map, a field engineer on the next job on a phone), the home is that object's own screen: write why, and get a yes at Gate B, part 1. An end customer lands on their own item and its next step. A separate To-dos page exists only when the function table shows many small, mixed tasks across different objects.
17. **Name the main object of each solution.** Its stages become the step tracker inside its screen.
18. **Map the links between modules:** what an action in one changes in another. Every link must be visible in the build.
18a. **Pick the archetype and colour style** (`references/craft.md` §1): the job the persona opens the app for decides it; record it in the BRD with its signature move.
18b. **Stat cards only where a number starts the work.** Use them on a page only when the persona's first question there is about a level or a change. For each card: the question it answers, what it is compared with, and the series behind it. As many as there are real questions, 4 at most; no stat row otherwise, and never for an end customer.
18c. **Spec coverage matrix.** Every spec step → the screen and state where it shows on the demo path. Every stage of every primary journey has a row in **each** app that takes part, and the row says it can be clicked through, not only seen. Nothing in it may sit on a page the rail does not reach.
19. **Lay out every screen from its function rows.** Do this only after the nav and screen list are agreed (Gate B, part 1). For each screen write a **screen brief** first: persona · functions it serves · first question · the object · the one decision or action · the situation · the regions it needs, each with the function it serves. **Think the layout through from the need, before looking at any reference:** what must be seen first, what is compared with what, how much information there really is, what is decided and what follows. Write the layout, the reason in one line, and one other layout you considered and why it lost. Then check it against `references/ui-anatomy.md` → Layout by situation (a guide, not a menu), and use `references/patterns.md` only where that pattern's situation is present. Leave out any region that serves no function, even if the anatomy or the template shows it. Screens with different jobs get different layouts; if two screens come out the same, check that their jobs really are. Then add components per job, visual per data shape, drawer / modal / full page (`references/placement-and-info.md`), minimal scroll, and the four questions (what needs me, why, what do I do, what changed).

19a. **Set up the look before the first sketch** (after Gate B, part 1). Follow `references/sketch-standard.md`: official logo, client theme with 0 contrast fails, a small data pack for the people and records being drawn, their real photos, and `templates/app/`. Layouts are already decided at step 19; the kit only draws them. This is the same app the prototype grows from, so nothing is drawn twice.

### Gate B · Solution
**Part 1: nav and screens, in words, before anything is drawn.** Show the function table, the nav derivation table per persona, the home choice with its reason, the screen list (one line each: persona, first question, view, layout, why), the **ask-to-journey table**, and the solutions, edge cases and hero scripts. Lead with the primary journeys, not the twists. Ask the person to confirm the primary journeys, the nav, the screens and the heroes. When any of these changes, update every table that depends on it (function table, nav, action inventory, scripts, coverage) before asking again. Do not render a sketch until they have. If they question an item, show its function row; if it has none, delete it.

**Part 2: sketches.** Then show one page with the **screen briefs, the action inventory with its surface contracts, one rendered drawer and one rendered modal, the stat cards per persona, the spec coverage matrix**, and **rendered sketches of every screen in the agreed list and every stage of each primary journey**, neat and finished to `references/sketch-standard.md` (client theme, real components, real faces, icons and words; never grey boxes), checked with `scripts/sketch_shots.py`, each in the layout its situation calls for with the reason in one line (ui-anatomy.md → Layout by situation), plus an **imagery line** per screen (whose faces, which logos, which photos; imagery.md), and the agent specs (one line each). Say in the first line that the look is final but the buttons do not work yet. Show the sketches and the written items together; do not ask for approval while one is missing or out of date. Ask the person to confirm the layouts, the action inventory and the theme (primary, sidebar, AI colour). **If they ask to skip the sketches**, the action inventory, the one drawer, the one modal and a feature-by-feature diff against any reference apps they named are still shown. **If any screen has a map, ask which Leaflet views to offer** (light, street, satellite, terrain, dark), which one opens by default, and the area the data lives in (a country such as India, or the US by state). The map always opens framed on that area and its data, never on a world view when the data sits in one country. Default: light first, plus satellite when the ground matters (sites, routes, fields, weather). Log the answers.

## Phase 5 · Data and behaviour

20. **Build `data-pack.json`.** One "today", one cast (people with roles), one set of records. Lock the hero numbers first, then derive everything else from them. **Data at scale:** grow the hero and archetypes into hundreds of rows per main list with `scripts/gen_records.py` (seeded), so lists page and counts look like a real book. **Documents are data:** every check that cites a document carries that document's content in the pack (statement lines, report fields, deed clauses, certificate terms), rendered by `docs.js` with the checked field marked. Photos where a physical thing carries the story. Write the formula for every derived metric. Reconcile: every total equals the sum of its parts. **Imagery:** the people and things drawn at Gate B already have theirs; collect the rest with `references/imagery.md` — real portraits (free-licence stock: Unsplash free, Pexels) for the cast and hero/archetype people, official logos for the client and every real company named on screen, and real photos that match each story-carrying thing (the client's own site first, then Wikimedia Commons, Unsplash, Pexels). Bring them in through the browser contact sheet (`scripts/browser_sheet.js` → screenshot → `scripts/sheet_cut.py`), record source and credit, save in `build/app/assets/` and reference them from the pack. **Fictional companies get logos:** `scripts/make_org_logos.py` (a brand colour and a glyph for what each does) → `assets/org-<id>.png`. **Files the story names are real files:** write `build/gen_docs.py` with `scripts/docs_kit.py` (branded PDFs and .xlsx, numbers matching the pack) and keep `templates/app/a-viewer.js`, so every attachment opens as the document with a Download button.
21. **Script behaviour for every action.** What the agent read; the decision card (terms, each number against its limit, conditions, attestation) and who approves; Send back and Reject paths; the write-back with before and after; every counter, chip, rail, list, notification and agent sentence that changes (the cascade list); the story events queued for "Check for updates" (replies arriving, documents landing, statuses moving); Reset to start in the avatar menu; state saved across reloads.

## Phase 6 · BRD

22. **Write `brd.md`** with `references/brd-template.md`. It must be detailed enough that a builder can reproduce every screen and behaviour without asking: layout and positioning per screen, data layer, automations, connectors, agents with tools and guardrails, data pack, hero scripts, traceability from every element to a raw ask. Publish it as a doc artifact for the person.

## Phase 7 · Prototype (Orbit ES components, headless-design craft)

23. **Complete the client's design system** with `references/design-system.md`. Logo and theme were set at step 19a and approved at Gate B; do here only what is missing or was changed. The base design system (Maison Aurelle · Orbit ES) is bundled in `assets/orbit-base/`; no artifact access is needed.
    - **Logo:** search Google for it first ("<client> logo svg" / "<client> logo png transparent", Images tab) in the browser, open the best official result (the client's own site, Wikimedia Commons, a press kit) and download that file directly; then stage it here. `scripts/fetch_logo.py --url <image url>` downloads a found file when this machine has internet; `--domain` scrapes the client site as a fallback. Look at the logo before using it.
    - **Theme:** write `build/client.json` (primary, neutral, AI colour, sidebar), run `scripts/theme.py`; 0 contrast fails required.
    - **Craft:** the theme carries the craft layer (`references/craft.md`): Figtree + Azeret Mono Light, tinted neutrals, inset shell, Lucide icons, the copy and status rules (§10: page titles not greetings, red only for risk, quiet normal states and counts, stat cards are numbers, sentence-case labels, short placeholders), `CraftCheck`. Lay out every screen in the archetype picked at step 18a and hold it against `references/screens/lgi-final-*.jpg`.
    - **Approve:** only if the theme was not approved at Gate B or has changed since: show a sample screen and get a yes on primary, sidebar and AI colour.
    - Build only from the bundled components (copy markup from the component preview: `python3 scripts/component.py <Name>`). Before writing a screen, list its regions and the component each one uses; open that component's preview and copy its markup and anatomy (cell order, child elements). If no component fits, say so and ask rather than drawing one. **Maps are always Leaflet via `PocMap`**, never a schematic or hand-drawn map.
24. **Build the hero journey first** as a working, clickable HTML prototype, by making the Gate B screens in `build/app/` work (if the sketches were skipped, copy `templates/app/` there first). The template ships the shell and the layout kit only: cover, left navigation, avatar menu with persona, reset and theme, notifications, the assistant as a right-edge tab that opens an overlay. Then put the data pack in `data-pack.json`, fill `nav` from the nav derivation table (each item carries its `function` and `personas`; `build.py` refuses placeholders and items without them), write one `screen-<name>.js` per screen from its screen brief (`screen-example.js` shows how to call the helpers, not what a page should look like, and never ships), route every action through `Store.update` so every view updates, queue story events with `Store.queue`, then `scripts/build.py` → one HTML file. Run the design-system check in `references/final-check.md` §6 and `CraftCheck.run()` on it (screenshots at 1440 px, no horizontal overflow, every table a StandardTable) before publishing. Publish it as the artifact.

### Gate C · First journey
Run one critique round (`references/review-loop.md`) first. Then share the hero journey link with the matching reference screenshots, if there is a reference. Ask the person to click through it and react before the rest is built. Log the feedback, then apply it.

25. **Build the rest, primary journeys first:** then every other screen, drawer, modal and tab in the BRD.
26. **Review loop, then independent check.** Run `references/review-loop.md`: scored critique rounds until every screen scores 4 or more, a rehearsal of the full talk track, and a buyer's-eye pass. Then start a separate agent that has not seen the build; it runs `references/final-check.md` in full and reports every failure. Fix all, then re-run until clean.
27. **Deliver:** one live prototype link, the BRD doc, and a one-line note of any open assumptions. Nothing else.

---

## Outputs

- `brd.md` → published as a doc.
- The prototype → one published HTML artifact (the live link).
- `data-pack.json`, `glossary.md`, `decision-log.md` → kept with the BRD as appendices.

## When the person gives feedback later

- Add every new rule to `decision-log.md` first, then change the build.
- If the feedback would apply to any POC, also turn it into a rule in this skill (the right reference file) and a check in `final-check.md`, so the next POC inherits it. **Every new rule starts with when it applies** ("When the persona's day is many small tasks across objects, …"). Feedback on one client's nav, page or layout is a pattern with a situation, never a default for every app.
- **Keep the skill free of clients.** A rule, lesson, changelog entry, example or picture added to this skill never carries a client's name, logo, screens, colours, people, records or figures. Name the kind of POC ("a retail bank POC") and use a made-up example from another industry. Before packaging, search the whole skill for the client's name, its people and its products, and look at every picture added.
- Apply a rename only where it belongs: check whether the word is a label or a data value before changing it everywhere.
- Re-run `references/final-check.md` before re-sharing (including the spec coverage matrix), and republish to the same link.
- **Where a new rule goes:** a layout for a recurring situation → `patterns.md`; how an action opens and behaves → `action-surfaces.md`; a scoping question → the phase step and its Gate checklist; only the verification line → `final-check.md`. Record the change in `CHANGELOG.md` and bump the version.
