---
name: poc-solution-to-prototype
description: Take a client's raw asks to a finished AI solution — problem statement, agentic solutions, hero journeys and archetypes, views, data at scale, agents, a detailed BRD — then build a working, presenter-ready HTML prototype on the client's Orbit ES design system with headless-design craft (Figtree, LGI final-demo bar), reviewed in scored rounds against a reference bar. Use for any new POC, demo or prototype request.
---

# POC: solution to prototype

Version 1.11.1 · 15 Dec 2026 · history in `CHANGELOG.md`

Think and work like a senior AI product manager who has shipped many enterprise POCs. Get from the client's raw words to a BRD and a working HTML prototype that a builder (Nebula) can reproduce pixel for pixel, and that makes the client feel: "that was my worst manual pain, and now it is sorted."

Read these before starting; they are the rulebook this skill follows:
- `references/intake.md` — what to ask for before Phase 1, and what to pull yourself.
- `references/step-checklists.md` — the done-when checklist for every step. Tick it before moving on and before every gate.
- `references/lessons.md` — why first versions missed on past POCs. Avoid every cause.
- `references/design-system.md` — the bundled base design system, client theme, logo fetch and build pipeline.
- `references/view-selection.md` — which view fits which job.
- `references/placement-and-info.md` — where components go and how information is written.
- `references/agentic.md` — the eight markers, the fakes, the agent spec.
- `references/hero-journey.md` — the hero journey bar and checklist.
- `references/brd-template.md` — the BRD structure, section by section.
- `references/final-check.md` — the checks before anything is shared.
- `references/situations.md` — **when a situation is present, the pattern that must appear.** Read it at Gate A and again before laying out screens.
- `references/ui-anatomy.md` — layout by situation, and the anatomy, placement and measured layout of each.
- `references/imagery.md` — real photos: portraits for people in the loop, logos for companies, photos for things; sources, rules, and the browser contact-sheet route (`scripts/browser_sheet.js`, `scripts/sheet_cut.py`).
- `references/review-loop.md` — the critique, rehearsal and buyer's-eye rounds between Gate C and delivery.
- `references/action-surfaces.md` — **scope every action as a surface** (inline, drawer, modal, viewer, page): the contract, which surface, the standard drawer and modal anatomy, the states. Read at Gate B.
- `references/craft.md` — **the look every prototype ships with**: headless-design craft on Orbit, Figtree + Azeret Mono Light, Lucide icons, the archetype table, and the LGI final-demo bar (`references/screens/lgi-final-*.jpg`). Read at Phase 4 and before the first screen is built.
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
6. **Minimal scroll, easy to declutter.** The first view answers the page's question: numbers, analysis and the work start above the fold. Detail lives behind tabs, drawers, modals or collapsed sections the user opens. Use the width (icon rail, fluid content), not the height.
7. **Follow the client design system exactly.** Every region of every screen maps to a named Orbit ES component (see `references/design-system.md` → Component map). Never invent look-alike components, custom rows or one-off paddings: spacing comes from the components, and `app.css` holds layout helpers on the 4px grid only. Every table is a StandardTable (search, filters, sort, pager). Text sizes come from the DS type scale only. No card borders, no left stripes, no gradients outside named places; one icon pack; one primary button per area; the AI colour only for AI. The page anatomy in `references/ui-anatomy.md` is part of this rule.
8. **One live link.** Share only the version that passed `references/final-check.md`. Never share a copy.
9. **Never grade your own work.** The final check is done by a separate agent that has not seen the build.
10. **Maps are Leaflet, and they render offline.** Any map uses `PocMap` (Leaflet, bundled). Draw the area's region shapes (`scripts/fetch_regions.py <Country>`; India and USA bundled) shaded by the measure that matters, with pins, arcs and hover cards; tiles are an optional backdrop only where they load. Never a schematic, a hand-drawn SVG or another map library.
11. **Approvals are decision cards, never WILL / WILL NOT lists.** Approve, Send back and Reject each have their own card (see `references/situations.md`).
12. **The presenter sets the pace.** No story event fires on a timer unless auto-play is switched on; "Check for updates" (Store.advance) moves the story.
13. **Every row a presenter can click is credible.** Hero plus scripted archetypes, and a quality floor for every row on a list's first page.
14. **Layout follows the situation.** Each screen's layout is chosen from what its user does there (`references/ui-anatomy.md` → Layout by situation); a queue, a map, a document review, a portal and a studio look different. Never stamp one page template on every screen.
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
6. **Positioning check.** Who the incumbent and competitors are, what the client already runs (do not demo what they already have), and what must never appear on screen.
7. **Industry and legal truth check.** Find the facts that would embarrass us if wrong: tax and regulation, document formats, physical or safety constraints, units. Flag anything unverified.
8. **List inferred gaps:** what you assumed because the client did not say it.

### Gate A · Problem
Show: the problem statement (three pillars, tagged), the manual pain in their words, positioning, legal/industry flags, the inferred gaps, and the situations from `references/situations.md` that are present. Ask the person to confirm or correct the gaps and the positioning, and ask **how the use cases are packaged: separate apps (one per use case) or one consolidated app** — recommend separate apps when the personas differ, consolidated when one person owns the flow. Offer 2–3 adjacent use cases with their value when the asks are narrow (scope stretch). Log the answers in `decision-log.md` and size the depth to them.

## Phase 3 · Shape the solution

9. **Collapse the asks into 2–3 solutions.** Clients often send a long list of use cases; group them by persona and outcome. An agent is never a use case on its own; it is how a solution does its work. Package them as the person chose at Gate A (separate apps or one consolidated app). Every app or desk has **two levels**: the manager's view of the whole set (portfolio, network, pipeline: what they decide each month) above the worker's queue.
10. **Hunt edge cases** specific to the client and industry: incidents, exceptions, regulation, physical quirks. Keep the ones that are simple to show but carry money or a date. Offer three per solution, each with its business impact.
10b. **Decide the home: agent-first or book-first.** Agentic desks default to agent-first: Home (greeting, the agent's input, top 3 to-dos) → To-dos page → the book → the record. Book-first only when the persona's day starts from a portfolio, not from tasks.
11. **Script one hero journey plus 3–5 archetypes per list** to the bar in `references/hero-journey.md` (each archetype is a different situation with its own layout and action), and **one set piece per app** from the menu in `situations.md`. The hero: their pain in their words, messy real input, the twist with money or a date, the agent understanding and checking across sources, one human decision, follow-through, time passing, a before-and-after outcome, 60–90 seconds, opens cold.
11b. **Action inventory (breadth).** Every signal, promise and to-do that can show on any first page gets an action plan: agent steps (with their output), people steps (one action each), waiting steps (who answers). Objects with a before and an after (calls, meetings, orders, approvals) are scoped in both states: prep before, record after. Then scope every action in the inventory as a surface with `references/action-surfaces.md`.
12. **Design the agents.** Each action an agent proposes names the system it happens in (tool, logo, verb). Fill the agent spec in `references/agentic.md` for every agent. Check each against the nine markers (the ninth: every action shows its reason, its sources and one evidence object that opens); show hand-offs where one agent's output starts another's work; cut or fix any with an empty row. Choose named agents by job or one assistant. Set autonomy to match how ready the buyer is for AI acting on its own.

## Phase 4 · Structure

13. **Persona and typical day → functions.** For each persona, the day in time slots and the categories of work they do; mark which are in demo scope.
14. **Device per touchpoint:** web, tablet or phone; at a desk or on a floor.
15. **Pick the view for each function** with `references/view-selection.md`: from the user's first question and the thing they act on.
16. **Functions → nav items** (target 5 or fewer per app; an icon rail, see `ui-anatomy.md`). Merge items whose journeys connect so no screen stands alone. Place each feature on the screen of the object it acts on, not in its own item.
17. **Name the main object of each solution.** Its stages become the step tracker inside its screen.
18. **Map the links between modules:** what an action in one changes in another. Every link must be visible in the build.
18a. **Pick the archetype and colour style** (`references/craft.md` §1): the job the persona opens the app for decides it; record it in the BRD with its signature move.
18b. **Stat cards per persona.** For each page, four numbers: the question each answers for this persona, what it is compared with, and the series behind its trend.
18c. **Spec coverage matrix.** Every spec step → the screen and state where it shows on the demo path. Nothing in it may sit on a page the rail does not reach.
19. **Lay out every screen for its situation** (use `references/patterns.md` where a pattern fits). For each screen pick the layout from `references/ui-anatomy.md` → Layout by situation (with `view-selection.md` and `situations.md`), and write the choice and the reason in the screen list; screens with different jobs get different layouts. Then build it with the matching anatomy and `references/placement-and-info.md`: regions, components per job, visual per data shape, drawer / modal / full page, minimal scroll, and the four questions (what needs me, why, what do I do, what changed).

### Gate B · Solution
Show one page with the **home decision, the action inventory with its surface contracts, one rendered drawer and one rendered modal, the stat cards per persona, the spec coverage matrix**, and **rendered sketches of the main screens**, each in the layout its situation calls for with the reason in one line (ui-anatomy.md → Layout by situation), plus an **imagery line** per screen (whose faces, which logos, which photos; imagery.md), the solutions, three edge cases per solution with your recommended hero, the hero journey scripts, the agent specs (one line each), the view per function, the nav. Ask the person to pick the heroes and confirm the view map, nav and action inventory. **If they ask to skip the sketches**, the action inventory, the one drawer, the one modal and a feature-by-feature diff against any reference apps they named are still shown. **If any screen has a map, ask which Leaflet views to offer** (light, street, satellite, terrain, dark), which one opens by default, and the area the data lives in (a country such as India, or the US by state). The map always opens framed on that area and its data, never on a world view when the data sits in one country. Default: light first, plus satellite when the ground matters (sites, routes, fields, weather). Log the answers.

## Phase 5 · Data and behaviour

20. **Build `data-pack.json`.** One "today", one cast (people with roles), one set of records. Lock the hero numbers first, then derive everything else from them. **Data at scale:** grow the hero and archetypes into hundreds of rows per main list with `scripts/gen_records.py` (seeded), so lists page and counts look like a real book. **Documents are data:** every check that cites a document carries that document's content in the pack (statement lines, report fields, deed clauses, certificate terms), rendered by `docs.js` with the checked field marked. Photos where a physical thing carries the story. Write the formula for every derived metric. Reconcile: every total equals the sum of its parts. **Imagery:** collect real photos with `references/imagery.md` — real portraits (free-licence stock: Unsplash free, Pexels) for the cast and hero/archetype people, official logos for the client and every real company named on screen, and real photos that match each story-carrying thing (the client's own site first, then Wikimedia Commons, Unsplash, Pexels). Bring them in through the browser contact sheet (`scripts/browser_sheet.js` → screenshot → `scripts/sheet_cut.py`), record source and credit, save in `build/app/assets/` and reference them from the pack. **Fictional companies get logos:** `scripts/make_org_logos.py` (a brand colour and a glyph for what each does) → `assets/org-<id>.png`. **Files the story names are real files:** write `build/gen_docs.py` with `scripts/docs_kit.py` (branded PDFs and .xlsx, numbers matching the pack) and keep `templates/app/a-viewer.js`, so every attachment opens as the document with a Download button.
21. **Script behaviour for every action.** What the agent read; the decision card (terms, each number against its limit, conditions, attestation) and who approves; Send back and Reject paths; the write-back with before and after; every counter, chip, rail, list, notification and agent sentence that changes (the cascade list); the story events queued for "Check for updates" (replies arriving, documents landing, statuses moving); Reset to start in the avatar menu; state saved across reloads.

## Phase 6 · BRD

22. **Write `brd.md`** with `references/brd-template.md`. It must be detailed enough that a builder can reproduce every screen and behaviour without asking: layout and positioning per screen, data layer, automations, connectors, agents with tools and guardrails, data pack, hero scripts, traceability from every element to a raw ask. Publish it as a doc artifact for the person.

## Phase 7 · Prototype (Orbit ES components, headless-design craft)

23. **Make the client's design system** with `references/design-system.md`. The base design system (Maison Aurelle · Orbit ES) is bundled in `assets/orbit-base/`; no artifact access is needed.
    - **Logo:** search Google for it first ("<client> logo svg" / "<client> logo png transparent", Images tab) in the browser, open the best official result (the client's own site, Wikimedia Commons, a press kit) and download that file directly; then stage it here. `scripts/fetch_logo.py --url <image url>` downloads a found file when this machine has internet; `--domain` scrapes the client site as a fallback. Look at the logo before using it.
    - **Theme:** write `build/client.json` (primary, neutral, AI colour, sidebar), run `scripts/theme.py`; 0 contrast fails required.
    - **Craft:** the theme carries the craft layer (`references/craft.md`): Figtree + Azeret Mono Light, tinted neutrals, inset shell, Lucide icons, the copy and status rules (§10: page titles not greetings, red only for risk, quiet normal states and counts, stat cards are numbers, sentence-case labels, short placeholders), `CraftCheck`. Lay out every screen in the archetype picked at step 18a and hold it against `references/screens/lgi-final-*.jpg`.
    - **Approve:** show the person a sample screen in the theme; get a yes on primary, sidebar and AI colour.
    - Build only from the bundled components (copy markup from the component preview: `python3 scripts/component.py <Name>`). Before writing a screen, list its regions and the component each one uses; open that component's preview and copy its markup and anatomy (cell order, child elements). If no component fits, say so and ask rather than drawing one. **Maps are always Leaflet via `PocMap`**, never a schematic or hand-drawn map.
24. **Build the hero journey first** as a working, clickable HTML prototype: copy `templates/app/` to `build/app/` (it ships the demo shell: cover, icon rail, avatar menu with persona, reset and theme, notifications, the assistant as a right-edge tab that opens an overlay), put the data pack in `data-pack.json`, write one `screen-<name>.js` per screen in the anatomy of `ui-anatomy.md`, route every action through `Store.update` so every view updates, queue story events with `Store.queue`, then `scripts/build.py` → one HTML file. Run the design-system check in `references/final-check.md` §6 and `CraftCheck.run()` on it (screenshots at 1440 px, no horizontal overflow, every table a StandardTable) before publishing. Publish it as the artifact.

### Gate C · First journey
Run one critique round (`references/review-loop.md`) first. Then share the hero journey link with the matching reference screenshots, if there is a reference. Ask the person to click through it and react before the rest is built. Log the feedback, then apply it.

25. **Build the rest:** every screen, drawer, modal and tab in the BRD.
26. **Review loop, then independent check.** Run `references/review-loop.md`: scored critique rounds until every screen scores 4 or more, a rehearsal of the full talk track, and a buyer's-eye pass. Then start a separate agent that has not seen the build; it runs `references/final-check.md` in full and reports every failure. Fix all, then re-run until clean.
27. **Deliver:** one live prototype link, the BRD doc, and a one-line note of any open assumptions. Nothing else.

---

## Outputs

- `brd.md` → published as a doc.
- The prototype → one published HTML artifact (the live link).
- `data-pack.json`, `glossary.md`, `decision-log.md` → kept with the BRD as appendices.

## When the person gives feedback later

- Add every new rule to `decision-log.md` first, then change the build.
- If the feedback would apply to any POC, also turn it into a rule in this skill (the right reference file) and a check in `final-check.md`, so the next POC inherits it.
- Apply a rename only where it belongs: check whether the word is a label or a data value before changing it everywhere.
- Re-run `references/final-check.md` before re-sharing (including the spec coverage matrix), and republish to the same link.
- **Where a new rule goes:** a layout for a recurring situation → `patterns.md`; how an action opens and behaves → `action-surfaces.md`; a scoping question → the phase step and its Gate checklist; only the verification line → `final-check.md`. Record the change in `CHANGELOG.md` and bump the version.
