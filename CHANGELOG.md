# Changelog

## 1.57.0 · 21 Dec 2026
- **`poc-solution-to-prototype` 1.11.1 → 1.14.0** (details in the skill's `CHANGELOG.md`):
  - Nav and screens come from the requirement: actor map (5b), primary journeys first (9b), a function table, nav
    derived per persona, home chosen last; the fixed page chain (old step 10b) is gone. `build.py` stops on a nav item
    with no `function` or `personas`.
  - **Gate B in two parts:** nav and screens in words first; then finished sketches to `references/sketch-standard.md`
    (client theme, real components, faces, words, never grey boxes), built in `build/app/` (step 19a) and checked
    with `scripts/sketch_shots.py`. The theme is approved at Gate B; step 23 asks again only if it changed.
  - Layout kit `templates/app/a-kit.js`; layouts thought through from the need, not a template.
  - AI chat in left/right bubbles; panes fill the window and scroll inside; phone layout, map, AI card and decision
    card fixes.
- **`poc-orchestrator` and `asset-run`:** Gate B shown in its two parts; the theme approval moved from step 23 to
  Gate B (re-check only when changed); Phase 7 grows from the Gate B sketches.
- **`/poc-studio:html` on an older or outside BRD:** the function table and nav derivation table are written from the
  BRD first, so the new `build.py` nav check passes.

## 1.56.0 · 21 Dec 2026
- **`poc-solution-to-prototype` 1.7.0 → 1.11.1: every prototype ships with the headless-design craft layer**
  (the LGI final-demo bar). Details in the skill's own `CHANGELOG.md`; in short:
  - New step 18a picks the archetype (14 in `references/headless/archetypes/`) and colour style, recorded in the BRD.
  - Look: Figtree + Azeret Mono Light (ids only), weights 400/500, no serif or italics, Lucide icons, tinted
    neutrals, inset shell, cards separated by tone with no outline (`"surface": "hairline"` keeps the old ring).
  - Copy and status rules adapted from unslop (CC BY 4.0): page titles name the page, red only for real risk,
    quiet normal states and counts, stat cards are numbers only, one type scale.
  - Assistant is a right-edge tab "Ask <Client> Assist ⌘J" that opens as an overlay.
  - New checks: `CraftCheck.run()` in the page (0 fails) and `node scripts/headless_audit.mjs build/app` (0 errors);
    each review round opens with a heavy / light / none verdict and runs the template test.
- **G2 and `/poc-studio:html`** now report the CraftCheck and headless-audit results (and the archetype) alongside
  the final check and review-loop scores.

## 1.55.1 · 13 Dec 2026
- **Build rule 2 now names the two ways AI is used.** **2a · on screen** (chat, ask action, copilot panel): one
  published agent for the whole app by default, with instructions, tasks and tools covering every on-screen journey,
  opened in the Copilot component with the agent id and session id in the URL; more agents only when the use case
  needs it, with the reason in the plan. **2b · inside an automation**: the Simple Call LLM sub-automation by default;
  the Invoke AI Agent step (a published agent working in the background, the session id stored on the record) when the
  app must show the agent's session or the asset takes several tool steps. The plan labels every AI use with its route.
- Plan review (checklist section 0, top check 0), UnifyApps Headless's check 5 and the AI PM build walk check the two
  routes.

## 1.55.0 · 13 Dec 2026
- **Build rules for UnifyApps Headless.** New `references/build-instructions.md`, sent word for word in every build
  request (full run, `/poc-studio:app`, scoped re-plans) and every `ua-change` fix: (1) no hardcoded data — every
  value comes from data objects through data sources, and KPIs, counts and charts are aggregated in the UI from those
  records; the prototype's numbers are the values the seeded objects must produce, never literals; (2) every agent
  journey runs on a real published AI agent with instructions, tasks and tools, opened in the Copilot component with
  the agent id and session id in the URL — no scripted or canned journeys; (3) automations are general, with nothing
  tied to the demo journey unless the person asks. Only the person can make an exception, for the item they name.
- Enforced at three points: platform-master's plan review (new checklist section 0 and top check 0), UnifyApps
  Headless's own tests (new check 5: change a record, reload and reword the agent journey, run automations on a
  non-demo record), and the AI PM build walk (new "Build rules" judge item, blocking).

## 1.54.2 · 11 Dec 2026
- **Session logs no longer ask "Make … public?".** Each Observability row's session log is now uploaded with a
  signed-in link through `orbit agent-builder upload_file` (new `orbit-writeback/scripts/upload_log.py`), the route
  `/feedback` attachments already use: the log opens only for people signed in to orbit.uat, and UnifyApps Headless
  asks nothing. Logs skipped earlier are attached the same way by the usual retry. Gate documents (BRD, prototype,
  script, deck) stay public links, one confirmation each.

## 1.54.1 · 11 Dec 2026
- The G2 HTML prototype is always written as `type: "prototype"` (Orbit now labels it "HTML prototype"; it was being
  saved as `design_system`, so POC Build Loop tagged it "Design system"). Same `gate_pack g2`, `file_kind html`,
  `doc_role artifact`, name "HTML prototype", id pattern and versioning; the `design_system` fallback is gone. A new
  version supersedes earlier rows of either type with the same id prefix (pipeline `<poc>__4_design_system__prototype__v`;
  one-off `SA-…__prototype__…` plus earlier `SA-…__design-system__…` rows named "… HTML prototype"). The prototype's
  Observability row names its output document "HTML prototype". BRD unchanged (`brd`, g1).

## 1.54.0 · 10 Dec 2026
- **The prototype pipeline is now POC Studio's main flow.** `/poc-studio:start <Client> | <Use case> | <POC ID>` (the
  UI's Copy build command) runs it: where the asks are → Gate A, Gate B → **G1 BRD** → Gate C → **G2 HTML prototype**
  → **G3 Build** → **G4 Collaterals**. `/poc-studio:prototype` is kept as an alias. The orchestrator is
  `poc-orchestrator` (the former `prototype-orchestrator`).
- **Removed:** requirement-gathering, connector-discovery, scoping-l1-first, wireframes, design-system, research and the
  old poc-orchestrator, with `/poc-studio:requirements`, `/wireframes` and `/design`. They live on in
  `shubhankargarg-lang/poc-studio-uat`, which also resumes POCs started on 1.53 or earlier.
- **One-off commands for the new flow:** `/poc-studio:brd` (asks → BRD), new `/poc-studio:html` (BRD → prototype),
  `/poc-studio:app` (BRD + prototype → app), `/poc-studio:collaterals`. `asset-run` rewritten for them; one-off
  documents `brd`, `prototype`, `app`, `demo_script`, `deck`, `video`.
- **orbit-writeback:** the four-gate map is now the skill itself (BRD `type brd` in g1, prototype `type prototype` in
  g2); `references/prototype-pipeline.md` folded in. ai-pm, platform-master and poc-collateral-studio carry a short
  "POC Studio 1.54+" note mapping their old document names to the BRD and the prototype.

## 1.53.1 · 10 Dec 2026
- `/poc-studio:prototype` takes the UI's build command (`<Client> | <Use case> | <POC ID>`). Its first question asks where the
  client's asks live: specific Slack threads or channels, email threads, meeting notes or files, or **search everything
  connected** (Slack, Gmail, Drive, meeting notes) for the client and use case, with the results shown for a yes
  before anything is read in full.

## 1.53.0 · 10 Dec 2026
- New `/poc-studio:prototype`: the POC Prototype pipeline (`poc-solution-to-prototype` v1.7.0 + `prototype-orchestrator`):
  Gate A, Gate B → **G1 BRD** → Gate C → **G2 HTML prototype** → **G3 Build** → **G4 Collaterals**, reusing the AI PM,
  platform-master, collateral studio and Orbit write-back. `orbit-writeback/references/prototype-pipeline.md` holds the
  pipeline's Orbit mapping (BRD `type brd` in g1, prototype `type prototype` in g2; no UI change), Observability rows
  (the skill gets a "BRD" row and a "Prototype" row) and the extra `/feedback` keys.

## 1.52.0
**A leaner BRD: what no stage reads is gone, everything other stages read is kept.** A user-written Dr Lal PathLabs scoping document (27 pages) covered every decision the loop's 80-page BRD made. Every BRD section was mapped against the skills, scripts and checks that read it; sections nothing reads were cut, and partly-read sections were trimmed to what is read. Headings, section numbers, PG-/OB-/AG-/WF-/CMP- IDs and the catalogue table headers the AI PM and wireframes match on are unchanged, so no other skill's instructions or scripts change. Expected effect: about 60 pages instead of 80 for a one-app POC.
- **scoping-l1-first, removed from the document:** "How to read this document", the input-sources table (one line instead), §10.1 summary (its counts move to 5.5), §10.4 agent catalogue (repeats §13), §20.1 (repeats 4.1), the building-blocks count in §9, Appendix C evidence log and D coverage map (now `_working/` files only), Appendix E and F feature mappings.
- **scoping-l1-first, trimmed:** L1 catalogue 9 → 7 columns (Feature and Component dropped; the CMP mapping stays in §23) with module counts in the headings; L2 catalogue 7 → 4 columns; §8.2 persona workflows as numbered flows with every message word for word; §6 one benchmark table plus regulation and brand cues; §9 platform check lists only custom or workaround items; §22 traceability to five columns; §23 without the objects and workflows columns; §20.4 three to five bullets; Appendix A to ID, title, URL; diagrams at least three (journey, app map, AI/data flow), with the lifecycle and ER diagrams optional; §5.8 only when options are weighed.
- **scoping-l1-first, instructions:** the "338-feature" quality bar and "long is fine" are replaced by "specific is not long", a length guide (about 60 pages for a one-app POC) and a "cut what nobody reads" check before building the file. Calibration notes record the change (v6).
- **check_docx.py:** no longer requires "How to read", §20.1 or Appendix E/F; flags them as old-layout headings; needs three diagrams instead of five. All other checks unchanged.
- **lessons.md:** the seed check line says three diagrams.

## 1.51.0
**Outputs are written slop-free in the first place.** The anti-slop rules (the team's dos and don'ts, the no-ai-slop skill and the wireframe clarity review of four POCs) now sit inside each skill, at the step where it writes, with a self-check before hand-over. The AI PM checks the same rules as a safety net. No scripts changed.
- **New shared file `references/anti-slop.md`** (plugin root): the writing rules every skill follows, and how conflicts settle (quality rules win over "the wow"; answer first per section; a list for three or more parallel items, prose for reasoning).
- **requirement-gathering:** Quality rules at Step 4 (short sentences, main point first, exact client quotes with who said them, head-office country for locale, swap test) and a pass-or-fail read before delivery.
- **connector-discovery:** Quality rules for the Integration Spec `.md` and the questions to the person.
- **research:** Quality rules for the answer (answer first, every claim sourced, no stacked hedging, consistent numbers), added to "Check before returning".
- **scoping-l1-first:** section 10 Quality rules (writing, §11 copy, metric labels match formulas, one meaning per term, states and actions, no dead ends, AI on screen); §19 states the locale once and makes the story true in the seed data; Appendix B flags words with two meanings; presenter tools ("View as" and reset) sit in the profile menu, apart from settings, never labelled "demo"; Step 8 reads the draft against the rules before the quality gate.
- **wireframes:** Slop rules 5, 6, 13, 23 and 29 updated (one concept per term, no AI internals, subtitles and source notes only when they add something); new rules 30–39 (numbers agree with the hero records, states guard actions, no dead ends, each fact once per screen, the two-second test, detail for the role that acts, presenter tools in the review bar, locale); a label must describe what is counted; the fresh-eyes review asks the two-second and numbers questions.
- **platform-master:** a fixed `Quality:` block of build pointers for every use case, outside the 15; a plan whose copy or seed data breaks one gets a "Check this" line; tasks that build unasked panels are adjusted.
- **poc-collateral-studio:** Quality rules for story, narration and slides; the examples now teach plain outcome titles (no colon reveals, "X, not Y" or "Reinvented"), and the blueprint slides no longer carry the POC ID.
- **ai-pm:** slop catalogue section 6 (rows D8–D24, U23–U37, H1, K7–K9; U29–U31 and U36 blocking, the rest non-blocking), read in every review; U22 asks for a source note only when none is visible; the scoping and copy lenses point at the new rows; new filler phrases in `slop-phrases.json` (non-blocking) and "synthetic data" and "demo data" as on-screen jargon.
- **poc-orchestrator, asset-run:** quality rules win over "the wow"; each stage call names the shared file and its size guide; messages to the person answer first and end on the decision. **orbit-writeback:** ticket, Activity and context text follows the writing rules.

## 1.50.2
**Rules from the POC Build Loop skill proposals (RUN-1794828473934 and RUN-1793623592350), added by hand on the current skills** (the proposals' stored files were older copies, so they were not applied as stored). 14 rules from the 7 pending proposals:
- **poc-orchestrator** · Stage 4 test 4d: every L1 feature has a place on screen, including outcomes an AI or automation decides on its own (auto-approved, auto-closed, auto-routed), each with the AI's one-line reason; one test-report row per L1 feature. (Heineken)
- **poc-collateral-studio** · Phase 1 story: name the business controls experts expect (tax/VAT, thresholds) with the build's values; never read version numbers aloud as digits; open agent scenes on the agent's own first message. (Heineken)
- **wireframes** · record pages lead with the record's summary before checks and history, and lists open on what needs the person soonest (Agthia, Rakez); one object's controls in one region, with all-items and one-item settings as separate controls (Warner Brothers); each drawer drawn for its own job, forms as forms (BMO); search and filters only on the list screen they narrow (Rakez).
- **scoping-l1-first** · start workflows from source-system events, not polling (SailPoint); read the client's named systems and exclusions literally (Topcon, Rakez); a live client system or named connection is the source of truth (SailPoint).
- **requirement-gathering** · the sources the person names or excludes override the search (Kroger, Sobha, Rakez); earlier builds are scope reference only, never the requirements source (Cascade, Moca, Fujairah); meeting-recorder notes such as Granola are read and their decisions followed (Cascade).
- **platform-master** · plan review: a copilot's Stop is wired to its Stop button only and scoped to the running reply (SailPoint).
- **design-system** · Step 1: check the wireframe against the BRD before styling and list every disagreement as a Wireframe gap (Bill, Sobha).
Not taken: the asks the proposals themselves marked as conflicts or one-POC app fixes; "an owner's PRD fixes the L1 scope" (high risk: can push needed features to L2); free-text matching at first capture (one POC); "every client-listed item is in scope, never future scope" (scope inflation).

## 1.50.1
- **AI PM sizing follows the guide-not-cap rule** (1.49.1–1.49.2 changed scoping only). `scope_metrics.py`: the page guide is 3–8 per app (was a cap of 6); over the guide for pages, objects or workflows is **blocking only when no Decision explains it** (a D-ID in 5.7 that 20.3 references and that names the size or L1 feature IDs; matched D-IDs are in `sizing.decisions`), and non-blocking with one. The L1 share (over half the catalogue) is blocking only when the L1 rows without a Client ask are over half; client-asked rows are never moved to L2. Scoping §20.3: the old "re-test rather than explaining the overrun" sentence is removed, the Decision is a D-ID in 5.7 referenced in 20.3, and merging is allowed only where nothing an L1 feature needs is lost. Seed lessons L-001 and L-003 rewritten to match.
- **Seed lessons refresh on every machine (repo wins; your own lessons are kept).** Every repo lesson carries `- source: seed`. `lessons.py init` now runs safely every time: seed lessons are added or replaced from the plugin (legacy copies without the marker are recognised), the person's own lessons are never changed, one that clashes with a new seed id is renumbered to L-500+ with its references in `inbox.md` and profiles updated, and a backup `lessons.md.bak-<date>` is written before any change (atomic write). New lessons from `lessons.py add` start at L-500. Other seed files are still copied only when missing.
- **Autopilot: a leftover waiting flag no longer switches it off.** The stop hook honours `.poc-studio/waiting` only when it is less than 60 minutes old.
- Tests: `skills/ai-pm/scripts/tests/test_sizing_and_lessons.py` (sizing with and without a Decision, L1 share, seed refresh, renumbering, a second run changing nothing, numbering after init).
- wireframes `legacy-spec-format.md` no longer points at the removed renderer script.

## 1.50.0
- **Before-and-after check for feedback, from kept screenshots.** The AI PM now keeps the screenshots it takes at every review instead of throwing them away: wireframes in `reviews/shots/wireframes-<n>/`, the design system in `reviews/shots/design-system-<n>/` (light and dark), each with a `shots.json` naming the version and screens; the build walk's `reviews/build-walk-<n>/` and the collateral kit's `review/v<n>/` were already kept and now carry the version too. At every gate approval (orbit-writeback Moment 2c), each ask about something visible is checked on the screen it is about, before (the last review before the ask) and after (the approved version): done, not done or regressed comes from the two pictures, and confidence is 80+ only when the pair was checked. The pairs used are listed in `reviews/shots/feedback-checks.md`. Everything stays in the POC folder; nothing extra is uploaded to Orbit (only the outcome and confidence, as before).

## 1.49.3
- **Skills and tools load fresh again at every use** (1.49.0's "load once per session" removed as high risk). On a long run Claude Code compacts the conversation and a skill loaded earlier is only summarised, so a later stage could follow a shortened version and skip steps; the session-log hook also marks a skill's start only on a Skill call. Back to 1.48.0: the orchestrator and asset-run call the Skill tool every time, orbit-writeback is loaded at each moment and loads its tenant tools with one ToolSearch at the start of every write moment, and requirement gathering loads connectors and reads the docx skill as before. Kept from 1.49.0: state and logs written once per event, tool checks reused for 24 hours (sign-in, connector and model checks always run).

## 1.49.2
- **"Leaner BRD" (1.49.0 change 8) removed completely**, now treated as high risk: complex solutions can need dozens of workflows, and slimming the BRD can cut what the build needs. Scoping is back to 1.48.0 for the 338-feature quality bar, the catalogue sizing rule, full L2 rows in 10.3 (ID · Sub-feature · Description · Why it can wait · Depends on · Market coverage · Sources), the fix-and-rebuild loop and the page renders.
- **No caps on what a solution contains.** 20.3's page, object and workflow figures are a guide, never a cap: nothing an L1 feature needs is dropped or merged away; a larger build is kept and explained with a Decision. Research no longer caps the number of vendors (scoping's heavy research is 6–10 vendors again) or the number of questions in scoping's research round. The search and page budgets per depth stay (they limit effort, not content).

## 1.49.1
- **Scoping: no hard cap on workflows.** 1.49.0 added "never more than 10 workflows per POC"; a complex solution can need many more (dozens), so the cap could drop workflows that L1 features need. The 3–8 figure is back to a guide: merge where it is safe, never drop an L1 workflow, and record a Decision in 20.3 when the build needs more.

## 1.49.0
**Loop optimisation: the low-risk changes** (from the loop-optimisation prompts, ranked low risk; the build brief, parallel build and stages-as-agents changes are not in this release). Nothing in what a stage produces changes; each stage does less repeated reading, waiting and re-checking.

- **AI PM: real blockers only, one verdict, lean reading.** A blocking finding is defined (cosmetic nits are non-blocking; if unsure, block) and cosmetic findings alone never lower a score. The first review lists every finding in one verdict. It reads only the lens and slop sections it needs, converts files to text once in `reviews/_working/`, looks at one contact sheet then the key screens, runs the build walk in the foreground (600 s) without status checks, and finds its scripts with one `R` path.
- **Waiting flag.** New `.poc-studio/waiting` (beside the autopilot file): `autopilot-stop.sh` lets the turn end while it exists. Skills write it while helper agents or background jobs run, end the turn and wait for Claude Code's finished notice instead of polling; the orchestrator and asset-run remove a leftover one at start.
- **Retry once.** A failing tool or command is fixed and retried once, then recorded and the stage carries on (AI PM, research, RG, scoping, wireframes, design system, collaterals: only the failing scene or act is recaptured).
- **Toolkits and checker code as files.** The collateral toolkit (17 files) moves from the SKILL.md appendix to `poc-collateral-studio/assets/kit/` and is copied with one `cp -R` (the SKILL.md drops from 2,214 to about 630 lines). Scoping's `check_docx.py` is now `scoping-l1-first/scripts/check_docx.py`, copied into `_working/`; its calibration examples and change notes move to `references/calibration-and-changes.md`.
- **Leaner BRD.** Scoping §5: L1 rows in full, L2 rows one line each; §10.3 table is ID / sub-feature / why it can wait / depends on; fix in one pass and render once.
- **Collaterals: fewer recordings and rounds.** Inputs read once into `_working/notes.md`; sign-in order auth/<persona>.json → the Setup Orbit session → `kit/auth.mjs`; one batch of app fixes and one copilot refresh, then the data is frozen; at most 2 recordings per act and 2 video builds per round, at most 2 review versions; the "no sync flash" drift is accepted when the cues land; review starts from the contact sheet; a short check before hand-over.
- **Research caps and reuse.** Quick 10 searches / 5 pages, Standard 20 / 10, Deep 30 / 15, at most 5 vendors; a caller's budget is capped at the depth's maximum. Callers reuse `<workspace>/research/` first and send all questions in one round (scoping: one round of at most 3); RG's fallback is limited to 10 searches and 5 pages.
- **Notes once.** Each stage reads its inputs once and writes `_working/notes.md` in one write (RG, scoping, wireframes, design system, platform-master `04-build/_working/notes.md` for jobs 1b and 2, collaterals); platform-master's question review and fallback read only the reference sections they need (never all of `api-spec.md`).
- **RG second run.** New "Second run (the document already exists)" section: reuse the document and its research, re-score only the affected items, small edits to the build script, pages viewed once at the end; Slack messages and files searched together; one `pdftotext -layout` per PDF, only image pages rendered.
- **Less bookkeeping.** Each skill is loaded once per session (`session_log.py mark-start` for later jobs); `state.json` written when a status changes (orbit-writeback: once per moment); `context-log.md` one write per event; resume reads its last 40 lines; tool checks reused for 24 h (`tools_checked_at`, `doctor-ok` marker in poc-collateral-setup; sign-in, connector and model checks always rerun); orbit-writeback's tools loaded once per session, its script paths saved as absolute paths, and everything to resend (failed writes, pending gate feedback, pending and log-less Observability rows) listed with one Bash call; a Moment 7 row is sliced and built in one call.
- **Fewer Drive checks.** The video route sync check and the video upload search check at most 3 times per window (1/2/3 minutes; 5/10/15 minutes for the video), with the waiting flag while the upload runs.
- connector-discovery: the model-switch lesson command is written in full (with its `R` path).

## 1.48.0
**The AI PM's build walk works on real apps** (FB-1793762425013 LGI, FB-1793712277977 Fujairah Ports, FB-1793702690405 BILL). Built and tested as POC Studio 1.43.0–1.43.2 on 1.42.3; brought onto 1.47.0 here (build lens and Stage 4b keep the HTML wireframes of 1.46.0).

### Part 3 (tested as 1.43.2)
- **Build walk: two gaps found by the 1.43.1 test run** (LGI, Fujairah and Orbit preview links). `ai-pm/scripts/build_walk.mjs`:
  - **A route that leaves the app no longer adds an app finding.** The 404 (and console errors) from the wrong address were reported as an R7 "HTTP 404" app defect next to the `route_left_app` walk problem. They are now dropped, as for failed retries; the same for a tab or `open` click that leaves the app (no more "could not open" R7 for it).
  - **"No access" is never a clean pass.** On LGI the signed-in Orbit user was not linked to the app, which showed "You do not have access to the Partner Portal"; the walk reported 1 screen, 0 findings, exit 0. A page that returns HTTP 401/403, or whose headings (or short page text) say "do not have access", "not authorized", "access denied" and similar (`platform-errors.json` → `no_access_text`), is now not reviewed: it keeps its screenshot, is listed under Walk problems and Not walked, and its 401/403 is not an app finding. On the start page it is a blocking walk problem and the report is INCOMPLETE (exit 3).
- AI PM build lens: how to act on "no access" (start page: get the user linked and re-run once; one page: an app defect only if scoping §11 gives that persona the page).

### Part 2 (tested as 1.43.1)
- **The build walk opens pages inside the app** (POC-fujairah-ports-20261102: the AI PM could not open five pages, retried for about 15 minutes, then reviewed the code instead of the app; the same route bug on BILL). `ai-pm/scripts/build_walk.mjs`:
  - **Routes resolve under the preview link.** The app root is the preview link (code apps: `…/agent-api/preview/b/<app id>/main`) with a trailing `/`, or `--app-base`. `orders`, `/orders` and `./orders` all open `<app root>/orders`; a route that already starts with the app's path, or a full address, is used as it is. Before, `/orders` opened `orbit…/orders` and `orders` dropped `main`.
  - **Checks the page is still in the app** after every page load, tab click and `open` click. A sign-in page is the R9 "sign in again" finding; anywhere else outside the app root is `route_left_app` under Walk problems (never an app defect), and the page is listed as not walked. If the first two routes both leave the app, the walk **stops** and says routes.json does not match the preview link. If the preview link itself redirects, the new place counts as the app, with a note.
  - **Exit codes** the AI PM can act on: 0 complete, 1 crashed, 2 bad arguments or no Playwright, 3 INCOMPLETE. The report records the app root it used.
  - The SVG logo (an SVG with text inside) is the same fix as 1.43.0: SVG is never read as a badge.
- **Orchestrator § 4b step 1 and asset-run:** routes are written relative to the preview link, with no leading `/`.
- **AI PM:** when the walk fails, fix the cause and run it **once** more; if it fails again, stop and return `ASK_HUMAN` with a `tool_failure` block (no findings, no scores). It never reviews the app's code, build plan or test report in place of the walk. 1.43.0's "re-run" on INCOMPLETE is now also once only. Fidelity matches routes ignoring a leading `/`.
- **Orchestrator § 4b step 3a:** a `tool_failure` means the build was not reviewed: no more retries and no publish on it. The main session files a POC Studio ticket (`commands/feedback.md` Step 1) with the walk report and routes, tells the person in one line, and waits.

### Part 1 (tested as 1.43.0)
- **The Stage 4b build walk works on real apps** (FB-1793762425013, POC-lgi-20261101: round 1 could not walk the app). `ai-pm/scripts/build_walk.mjs`:
  - **No more crash on icons and charts.** SVG elements (sidebar icons, chart parts) are skipped where the walk reads text, so pages are no longer recorded as "error" with no checks. Chart axis numbers are no longer counted as badges.
  - **A crashed check keeps the page.** If a page check fails, the page keeps its screenshot and render counts and is listed under **Walk problems**. A tab that opened but could not be checked no longer says "tab did not open".
  - **Waits up to 30 s** (`--settle`, one deadline per page or tab, network idle capped at 5 s so polling apps do not burn the whole wait). Load time is shown per screen; over 8 s (`--slow`) is a non-blocking "slow" note; only "never finished loading" blocks.
  - **Platform failures are not app defects.** HTTP 429/502/503/504 and platform error pages (`platform-errors.json`) are retried up to 2 times, and what the failed tries logged is dropped. What remains is reported under **Platform (tenant_unavailable)**, never as R7 or a fix line. The browser's duplicate "Failed to load resource" console lines are dropped.
  - **Personas.** `routes.json` entries take `persona` (one or a list); the walk gives each persona its own session and switches to it in the app's profile menu ("View as"), or uses `--personas personas.json` (`storage` or `switch` steps) or `--storage-by-persona`. A persona it cannot switch to is not walked as someone else: its pages are listed under **Not walked**. At the end the app is switched back to the first persona.
  - **Tabs.** After every tab click the walk waits for the tab's content, then looks for new tabs, nested up to 3 deep (`--tab-depth`, `--max-tabs 40`). Each tab is clicked inside its own tab list. A route's `open` (`"first-row"` or a selector) opens a drawer or record and walks its tabs. `tabs` in `routes.json` lists the tabs scoping §11 names; any not found is a blocking R2 finding.
  - **Less layout noise.** Before the render check, screen-reader-only text, everything inside an SVG or a chart library's wrapper (the chart's own box is still checked) and rotated labels are hidden from the check, then restored. `render_check.js` stays a verbatim copy of the design-system one.
  - The report is marked **INCOMPLETE** (signed out, a persona not walked, or half the pages not walked); the AI PM re-runs instead of ruling on it.
- Orchestrator § 4b step 1 writes `persona`, `tabs` and `open` into `routes.json` from scoping §11 (and `personas.json` when needed); asset-run keeps them optional. The AI PM's build lens says how to read INCOMPLETE, Platform, Walk problems and slow notes, and that none of them is a fix line.


## 1.47.0
- **Every gate's feedback becomes context on its iterations (orbit-writeback Moment 2c).** The original ask is still written the moment it is made (Moment 3, the person's exact words). When a gate is approved, `gate_feedback.py` reads every human turn typed since the last gate, from every chat of the run (typed messages, messages typed while the agent was busy, AskUserQuestion answers with their "Other" text), leaves out approvals, "go ahead", sign-in and status chatter, and the session adds per ask: `context` (what it means and the general rule behind it), `times_asked`, `quotes`, `root_skill` (where the problem first appeared), `kind` (practice or app fix), `outcome` and `outcome_version`, `confidence`. Asks typed in the chat that were never a change request become iterations with `source: chat` and the person's exact words. Updates never touch `title` or `reason`; quotes are checked word for word; sample text and secrets are removed; payloads wait in an outbox and are retried at every moment until Orbit confirms them; updates carry `expectedVersion` when Orbit gives one. Rules for deciding each ask: `orbit-writeback/references/iteration-context.md` (adapted from the feedback-capture skill).
- The observability hook records every chat of a run, so a gate that spans a resumed chat is fully covered.

## 1.46.0
- **Wireframes are one clickable HTML file, and that is their only output.** `02b-wireframes/<slug>-wireframes.html`: every screen, state and interaction with real content, working controls and a data-* component contract (screens, components, instances, variants, states, BRD references). The person clicks through it at the gate, Orbit gets it (one wireframes document, `file_kind html`), and the design system and the build read it. No PDF or PNG frames: the internal manifest, page index and review screenshots live in `02b-wireframes/_working/` and are never uploaded or shown.
- **Less AI slop in wireframes:** the team's "Dos and don'ts to reduce AI slop" (14 Nov 2026) as numbered "Slop rules" in the skill, and `wf_tool.py check` tests them (sentence length, stock phrases, emoji, false precision, card facts and numbers, metrics per screen, nested cards, tags on every row, AI marks, crowded headers, repeated taglines, a home opening on tiles). Real client samples are never copied into the wireframe (it is a public file); the same kind of document is drawn with invented values.
- **The design system takes exactly two inputs, the BRD and the wireframe HTML,** and styles and finishes what the wireframe contains: a catalogue entry per wireframe component traced back to it (no low-fidelity copies), anatomy corrections listed in `#corrections` for the build, the wireframe's three key screens in light and dark, brand gradients only on the canvas, top bar and signature, the official logo by every route or a labelled placeholder (the UnifyApps logo is no longer a stand-in), and its own `fidelity` and visual `audit`. Removed: the creative director, the showcase and close-ups, the register of past apps and the seven-point score.
- **Tools are files, never retyped:** `wireframes/scripts/wf_tool.py` (embed, check, manifest, review), `assets/wf-base.css`, `assets/wf-runtime.js`; `design-system/scripts/ds_tool.py` (inventory, fidelity, audit, embed), `assets/ds-runtime.js`. `embed` puts the fixed stylesheet and runtime into each HTML.
- **Update mode compares HTML:** `diff.py` writes `changes/CR-<n>/change-sheet.html` (each changed screen before and after, clickable, side by side) and `change-summary.json`; Orbit gets the HTML change sheet.
- **Wireframes can no longer be skipped** (the design system styles them); `/poc-studio:design` needs the wireframe HTML.
- **POCs started before this version:** wireframes approved as PNG/PDF are converted once to the same wireframes as HTML ("Legacy wireframes": nothing redesigned), checked by the AI PM and shown at a short gate, before the design system runs or a change request needs Update mode. Old files are kept in `02b-wireframes/_legacy/`.
- **AI PM:** the wireframes and design-system lenses run the installed skills' tools and judge the new contracts; slop catalogue section 5 and new filler phrases from the team's document. The build is checked against the wireframe HTML's screens and the design system's catalogue and `#corrections`.
- Removed files: the wireframes renderer, its example spec and fonts; the design system's creative-director, calibration, history and reference files, its register, `check_ds.py`, `scan.py`, `register.py`, `base_css.py`, `core.css`, `kit.css`, `device.js`; `assets/unifyapps-logo.png`.

## 1.45.0
- **Every skill run is logged, even when it read a real sample.** `session_log.py slice` now removes sample text itself (new `sample_redact.py`): each file in `files/samples/` is read (txt/csv/json/eml/html, docx/pptx/xlsx, pdf via pdftotext/pypdf), and any run of 6 matching words anywhere in the log becomes `[REDACTED: real sample <file>]`; a tool call that read a sample has its result replaced (this also catches samples that could not be extracted); base64 payloads are replaced. A final check sets `sample_text_left: false`; only such a slice may be uploaded. The old rule that left the log out when a sample was printed is gone.
- **No overlapping rows or double-counted tokens.** A re-run done inline starts after the lines already claimed (and `session_log.py mark-start <skill>` is called before every inline re-run); a retried slice replaces its own earlier cut; the orchestrator's slice stops before a skill run still in progress; the builder refuses a log range that clashes with a saved row.
- **Every row has a duration:** start and end come from the slice; the builder always sets `ended_at` and `duration_ms`.
- **Repairs:** `skill_run_row.py no-log` lists rows without a log; `attach-log` updates only a row's log link/lines, end time/duration and real tokens; `session_log.py slice <skill> --lines A-B` cuts a past range. Retried at every moment, gate and the end of the run.
- **No write-back is ever lost:** failed writes keep their payload in `.poc-studio/outbox/` and are retried at every moment, gate, end of run, resume and the next command until saved; POC updates pass `expectedVersion` (fixes `VERSION_REQUIRED`); failed feedback tickets are retried too.
- Requirement Gathering: a Slack `invalid_union` (-32602) error on a file is treated as refused at once; an identical copy from an earlier POC of the same client is a valid source.

## 1.44.1
- **Session logs are kept in full.** Nothing is cut any more (only sign-in secrets are removed). A log over the 20 MB upload limit is compressed (`.jsonl.gz`); only if it is still over 20 MB compressed are the longest texts cut, at the largest length that fits (200k, 50k, 20k, then 5k characters).

## 1.44.0
- **Real token usage on every Observability row, from the Claude Code session log.** `session_log.py slice` now adds up every AI call in the run's part of the log and in its helper agents' logs, each call once (Claude Code writes one call over several lines with the same usage; a call already counted for another row is skipped; a nested run's calls stay on its own row). Four figures per row: `tokens_new_in` (new text read), `tokens_cache_read` (history re-read), `tokens_out` (written) and `tokens_total`; `tokens_in` = new + re-read. The builder fills them with `--slice`; no more estimates unless the slice failed.
- **The orchestrator's own work gets rows**: one `poc-orchestrator` row at each gate approval, at a stop or block, and at the end ("Orchestrator · G1" … "· end"; one-off runs: "Run overhead"), covering every line no skill run claimed (gate talk, write-backs, moving between stages). The rows of a chat now add up to the whole chat.

## 1.43.0
- **Every skill run now saves its full session log on its Observability row**, for debugging later. The hook notes where each logged skill (and each AI PM review) starts in the session's log; when the run returns, new `orbit-writeback/scripts/session_log.py slice` cuts out exactly that run (its part of the session plus the helper-agent logs started during it, a one-line marker for a nested run that has its own row), removes sign-in secrets (cookies, tokens, keys, passwords) and trims very long tool outputs. The file is uploaded with `upload_public_file` and saved on the `orbit_studio_skill_run` row as `session_log_link` and `session_log_lines`. A log that fails to cut or upload never holds up the row or the run.

## 1.42.3
- **A failed update check no longer lets the run continue on an old copy.** When the update could not run or GitHub could not be reached (for example an SSL error), every command now stops and shows the person how to reinstall, step by step (in the app: /plugin → + → Manage marketplaces → remove and add the marketplace → add POC Studio to the computer → new chat), then run the same command again. Only if they say they already did this and the check still fails does the run continue, saying which version it is on.

## 1.42.2
- Version bump only, to test updating. No other changes.

## 1.42.1
- **Reverted 1.42.0.** The new version check blocked stages when GitHub could not be reached, which stopped runs on networks where curl and Node cannot reach GitHub. POC Studio is back to the 1.41.0 behaviour (the update check in each command; if it cannot run, the run continues). The version is 1.42.1 so every copy, including 1.42.0, moves back.

## 1.41.0
- **Skip on request, two places only.** Every stage still runs by default and nothing offers a skip. When the person asks in their own words (Zen or Sonic): the **wireframes** can be skipped until the design system starts (the design system then works from the BRD alone, no wireframes in Orbit), and **one or two collaterals** can be skipped (at least one is always made; only the ones made are reviewed, uploaded and shown). Each skip is logged as a human decision and shown at the next gate and in the end-of-run summary. Asking to skip anything else gets a one-line "cannot be skipped" and the run carries on. The AI PM never skips or suggests a skip, and a skip is never a finding.

## 1.40.0
- **Later AI PM reviews read only what changed.** The first review of a stage still reads everything. Every later review of the same stage (rounds 2 and 3 after a REVISE, the review after the person asks for changes at a gate, the review after a change after the build) reads only what changed since the last review and what depends on it, instead of the whole file again.
  - New `ai-pm/scripts/review_delta.py`: `snapshot` after every review records each artifact by section (docx headings, HTML sections and CSS custom properties, slides, PDF pages, JSON pages by id, folder files); `diff` at the start of the next review writes `reviews/<stage>-delta-<round>.md` (a before/after of each changed section) and says `SCOPE delta` or `SCOPE full`.
  - A delta review reads the changed sections, the places earlier findings point at, the dispute evidence, and what depends on the changes (a renamed thing everywhere it appears, a changed colour token in every section that uses it, a changed total wherever it is shown). Every script still runs on the whole artifact.
  - No new non-blocking findings on unchanged parts (they were passed earlier); blocking problems and changes made outside the fix lines are still raised.
  - Full review again only when there is no earlier snapshot, over 40% of the text changed, or the artifact was rebuilt.
  - The build walk from round 2 walks only the pages the fixes touched plus the first storyline page; collaterals re-check only changed scenes, slides and pages.
  - The verdict records `scope`, `scope_reason` and the sections read. Every `fixed` in a response file names where it changed.

## 1.39.0
- **Requirement Gathering asks for real samples when an AI feature reads documents or images.** The RG document has a new "AI inputs and samples" table (every AI feature that reads documents, its samples and their kind: real, anonymised real, public specimen, generated, illustration or none; files our team made never count as real). Item 9 ("Data") is Confirmed only with a real or anonymised-real sample for every input. When the client files hold none, a new Step 3b asks once (`SAMPLE_UPLOAD:`): upload samples, generate them, or go ahead without; the answer and date are recorded, and a Blocking client question stays open until samples arrive. Generated samples go in `files/samples/generated/` with names ending in `-generated`; nothing on them says demo or sample.
- `SAMPLE_UPLOAD:` is always the person's, in Zen and Sonic: the hooks let it through, and the AI PM never answers it. The AI PM's RG lens checks the table and the scoring.
- **Real samples stay private.** They live in `01-requirement-gathering/files/samples/` and are never uploaded to Orbit (M1 · G1 skips them) or anywhere public; the POC data policy says so.
- **Where they are used:** scoping uses them for the extraction fields and in the §19 seed plan where a seed record holds that kind of document; the build seeds them into the app where they fit and tests every document-reading AI feature on each sample (one row per sample in `test-report.md`); the demo video uses them whenever the flow uploads or reads a document. No "sample" or "demo" label appears on screen.

## 1.38.0
Four stage skills updated together; they are one chain (the BRD feeds the wireframes, the wireframes feed the design system).
- **Scoping v5.** The BRD says what each page must do and what the person must see to decide; it no longer prescribes layout, UI patterns or components (the wireframes decide them). §23 is now a **capability inventory** (same CMP IDs). New required **21.1 Hero object** and **21.2 Reference products**. Tighter seed and copy rules: a tone per status, picture/file/location fields marked, every warning message word for word, every record a persona sees named, one demo day, totals computed by script, no "demo"/"dummy" labels, the brand is the client company. The Integration Spec input (v1.37) is kept.
- **Wireframes v4.11.** Each page gets a brief and a pattern (new `references/patterns.md`); the signature is drawn as itself; the journey ends on a payoff frame; three navigation shells with one chosen (`NAV-options.png`); 2–3 views per hero list (`VIEWS.png`); BRD changes recorded in `brd_overrides`; `check:` lines and a fresh-eyes review. Fixes on top: **older specs render exactly as before, with warnings** (so 4c changes on existing POCs keep working); a crash on `"1:1"` image ratios; Update mode leaves pages outside the change alone; `diff.py` reports app-level changes (navigation, demo day, journey), the NAV and VIEWS sheets, and "metadata only" pages.
- **Design system v12.6.** Creative direction by a separate pass, pictures drawn as HTML/CSS mockups (no photo fetching; the build seeds the real images from scoping §19), a showcase of three screens plus close-ups, flow panels per capability, the journey-to-component table, one way in to the agent, a judgement pass on seven scores, and size budgets checked by script (`check_ds.py`, `scan.py`, `base_css.py`, `register.py`). The wireframes' components are its starting list; it may add what the journey needs, marked Added with a reason. Fixes on top: its contradictions resolved (page height 70,000 px, one variant rule, radii per shape, measured colour counts, research depth), scripts located inside the plugin, the register of earlier apps kept at `~/.local/poc-studio/design-register.json` (seeded on first use), and a visible fallback when an older manifest lacks the new fields.
- **Research v2.** When another skill calls research mid-run, research writes its answer and hands control back to that skill instead of ending the turn. The connector-discovery rule (v1.37) is kept.
- **Plugin:** the AI PM's scoping, wireframes, wireframes-update, design-system and build lenses follow the new skills (overrides with a reason, Added components, three screens, seven scores, one agent entry, only the chosen navigation, views as a switch); the orchestrator's 2b and 3 stages, gate summaries and build request match; platform-master checks the chosen navigation and views; the shared tools install Python Playwright 1.56 (the design system's screenshots), and the doctor checks it.

## 1.37.0
- **New skill: connector-discovery (stage 1c, every POC, between Requirement Gathering and Scoping).**
  - **Part A — the client's own system, only when the use case reads from or writes to one** (Salesforce, ServiceNow, SAP, a database…): asks the person for the client's connection in UnifyApps, validates it, reads the real objects, fields, picklists and rights read-only, finds and tests the connector triggers and actions, designs the automations, and writes the Integration Spec (`01c-integration/`). Scoping copies it into the BRD (§12–§15, §5.4, §5.6, §18, Document Control) with the connection id on every client step; the build uses the same connection, operations and fields (`scope: verify` before `/ua:plan`).
  - **Part B — the AI models, always:** one real test call per chat and embedding model the build uses, with a fallback on another provider, so the BRD names tested models; tested again before the build; and **model recovery** whenever a model runs out of credits or quota: the step stops, models that pass a test are offered, the person chooses, UnifyApps Headless switches, only the failed step re-runs, and the BRD gets a new version with a note (no re-approval).
- Requirement Gathering adds a **Systems** table (read / write / none per client system), which decides whether Part A runs.
- Connection, access and replacement-model questions (`SYSTEM_ACCESS:`) are always the person's, in Zen and Sonic; the hooks let them through. The model test is pre-approved (a fraction of a cent, nothing created).
- The AI PM checks the BRD against the spec at the Scoping gate; platform-master's plan review checks client steps and model cards against it; a credits failure is never a browser-fallback case; research sends client-system questions to connector discovery first.
- Observability logs every connector-discovery run; new lesson L-019 (test models before the build).

## 1.36.1
- **Fix: the "Thank You" slide showed as the second slide.** `kit/deck.py` put the slides in the right order in the deck's list, but left the slide files inside the .pptx with their template names (opening = slide4.xml, Thank You = slide5.xml, content from slide6.xml). Viewers that order slides by file name showed Thank You second, while python-pptx and the AI PM saw it last. The slide files are now renamed in deck order, and `deck.py` re-reads the saved file and stops unless the file names follow the deck order, the opening slide is first and Thank You is last. The AI PM's deck check now looks at the file the same way.

## 1.36.0
- **Observability: every skill run is logged, including every re-run.** Re-runs after an AI PM REVISE or a change request were never logged (the hook only fires when a skill is first loaded), so the view jumped from "changes asked" to "approved". Now:
  - each re-run gets its own row before the review of it (label "<doc> v<N> · <k> fixes" or "· changes", round +1, `triggered_by` iteration for changes); the REVISE step, the gate's change step, 4c and asset-run say so where the re-run happens;
  - `skill_run_row.py` keeps a local ledger (`.poc-studio/skill-runs/`) and refuses (exit 3) a review row whose run is not logged, or that comes after a REVISE or change request whose re-run has no row; `note-change` / `change-dropped` record change requests;
  - the hook names any re-run with no row and any rows not yet saved when an AI PM review returns;
  - tokens are never empty: estimated from `files_read` / `files_written` when not measured;
  - outbox: a row that did not save stays pending and is sent again before every moment, at every gate and at the end (`pending`, `saved`); nothing is dropped after one retry any more;
  - check against Orbit at every gate approval, on resume and at the end (`reconcile`), and an end-of-run line from `report`: "Observability: <n> runs logged, all saved in Orbit."

## 1.35.0
- **Deck: UnifyApps opening and closing slides.** The bundled template now holds the UnifyApps cover ("Agentic automation for the enterprise") and the "Thank You" slide as template slides 4 and 5 (slides 1–3 unchanged, so existing `deck.json` files still work). `kit/deck.py` adds them first and last, exactly as they are; `"open": false` / `"close": false` leaves one out.
- **Deck: technical blueprint.** New `kit/blueprint.mjs` renders, from `blueprint.json`, an architecture slide (what it is, counts, and a four-layer diagram: users → front doors → automations and agents → data and connected systems, with live / simulated / go-live status) and a "what was built" list of every automation and AI agent (when it runs, what it does, objects and tools) on as many slides as it needs. Built from `04-build/build-summary.md`, never the plan; the script fails when the diagram and the list disagree. Big builds collapse the diagram's groups to "+N more" and keep every item in the list.
- AI PM collaterals lens checks the opening/closing slides and that the blueprint lists exactly what was built.
- **Vague change requests are clarified before rework.** Every change request (any gate, any stage, Zen and Sonic, full runs and one-off assets, and 4c after the build) first goes to the AI PM's new `change-clarity` check. Clear → it states its reading in one line and the change is limited to it. Vague (a new artifact with no word on which parts to take, a clash with an approved document, an open-ended ask, two readings where one would redo approved work) → 1–3 clarification questions go to the person, in Sonic too, before anything is reworked. A replacement artifact (for example a new design system after the build) is never adopted in full unless the person chooses that; work beyond the reading is a blocking finding in the next review. Hooks and README updated.
- **platform-master: knowledge sources from workflows** (tested on UAT): a workflow can add FILE or WEBSITE sources to an agent's knowledge set by creating a record on the system object `knowledge` and reading its indexing status (new pointer, plan-review check and api-spec entry).
- **platform-master job 1b · Question review**: each Zen planning question passes through platform-master first; it may add its own option ("Platform-master: …"), mark one of Zen's as agreed, or add nothing. Wired into the Zen planning window (Zen and Sonic); the plan review checks that a chosen platform-master route reaches the spec and tasks.

## 1.34.0
- **Changes after the build are triaged first; big ones go back to the wireframes before the app.** A change asked at the verify gate (or later) went straight to UnifyApps Headless, which could re-plan and rebuild the whole app. New orchestrator step **4c · Changes after the build**: the AI PM triages every change (`change-triage` lens) as **small** (direct `ua-change` fix, as before), **big** (wireframes first, then targeted fixes on the affected pages only) or **very big** (wireframes first, then a re-plan limited to the affected pages on the existing solution). The whole app is never re-planned for a change request.
- **Wireframes Update mode**: edits only the affected frames, keeps the approved version in `02b-wireframes/_previous/v<N>/`, and writes a before/after change sheet with the new `wireframes/scripts/diff.py` (`changes/CR-<n>/change-sheet.pdf`, `change-summary.json`: pages added/changed/removed, component delta, app-level changes). The AI PM reviews it with the new `wireframes-update` lens (only the triaged pages may change).
- **You approve the updated wireframes**, in Zen and in Sonic (Approve and update the app / Change the wireframes / Drop this change). Hooks and the AI PM let this through in Sonic.
- The design system is not updated for a change; new components are styled from its kit and tokens.
- Orbit: the approved wireframes become a new wireframes version (`from_iteration`, change sheet uploaded); the iteration stays open until the new app version's M5. A dropped change closes the iteration.
- One-off `/poc-studio:app` change requests use the same triage (wireframes first when the folder has approved wireframes).

## 1.33.0
- **Feedback tickets: full shape incl. ticket_key; status list updated.** Tickets filed by v1.27 and earlier had no `ticket_key`, `priority` or `updated_at` (and no `created` activity row), so POC Build Loop could not change their status or owner. Every ticket is now built by `orbit-writeback/scripts/feedback_ticket.py`: `ticket_key` = `ticket_no` = `FB-<ms>`, status `to_be_assigned`, priority `none`, `updated_at` = `created_at`, `poc` and `client_name` only for a POC; no `source`, `poc_stage` or other old fields. The `created` row in `orbit_studio_feedback_event` uses the same ms. A clash retries with now+1 (up to 3 times) for both keys.
- Status list now includes `research` (To be Assigned, Research, In-Progress, Blocked, In QA, QA Rejected, Done).
- Every write's reply is checked (`feedback_ticket.py check`): "Logged" is said only when every item is `"ok": true`; otherwise the platform's error is shown.
- **`/poc-studio:feedback` now checks for a newer POC Studio first**, as `/poc-studio:start` does, and stops until the person updates. Everyone on an older version must update.
- `feedback_ticket.py --self-test`: a dry run that builds sample tickets with and without a POC and checks the shape; nothing is sent.

## 1.32.1
- **Observability rows are built by a script, checked against the live `orbit_studio_skill_run` schema** (40 fields; `run_id`, `skill`, `started_at` required; schema validation on). `orbit-writeback/scripts/skill_run_row.py` turns loose values into the stored types and codes ("104k" → 104000, "v1" → 1, "REVISE" → `revise`, seconds → ms, `brd` → `scoping-l1-first`), drops empty values and unknown keys, never sends `poc` on a one-off row, and refuses a row it cannot make valid; the session sends its output as is.
- **New hook `skill-run-log.sh`** (PreToolUse and PostToolUse on Skill and Agent): while a run's `.poc-studio/observability` flag exists, it saves each logged skill's start time and reminds the session to write the row when the skill returns (an AI PM review, right when it returns). Notify only; never blocks.
- A refused row is retried once with only the failing part changed (new `run_id`, no `poc`, or without the named field), then noted in one line.

## 1.32.0
- **Observability log.** New orbit-writeback **Moment 7 — a skill finished**: right after each skill run returns, one create-only row in `orbit_studio_skill_run` for POC Build Loop's Observability view, in full runs and in every one-off command. Logged: each stage skill run and re-run, each AI PM review round (with `reviews_run_id`, `verdict`, `round`), each platform-master job, the Stage 4 build by UnifyApps Headless, each research call, and one `poc-orchestrator` "POC started" row per session. Not logged: orbit-writeback's own moments and the AI PM's resolve answers.
- Rows carry `run_group` (one per session) and `sequence` (continuing from the POC's highest), inputs, 3–6 lines of reasoning, the output summary and decisions, documents, timing, the plugin version, the model, and tokens (measured for AI PM subagents, estimated as characters ÷ 4 elsewhere). One-off rows are `origin: one_off` with no `poc`.
- Written with the same `apply_record_edits` tool as every other moment. A failed write is retried once, then noted in one line; it never blocks or slows a build. Gate `gate_decided` Activity rows are unchanged.

## 1.31.0
- **Run modes: Sonic or Zen**, asked once at the start of every run (`/poc-studio:start` and each one-asset command) and kept in `state.json` → `mode` (a run without one is Zen). **Zen** is the loop as before. **Sonic**: the AI PM's final verdict is each gate (PASS, or the third review's rulings with nothing blocking), so the run moves to the next stage by itself; in Stage 4 the AI PM answers Zen planning's questions and approves its plan after platform-master's review and the builder check.
- Still asked of the person in Sonic: sign-ins, every `CONFIRM_REQUIRED`, the AI PM's ASK_HUMAN items (credentials, real data, spend, sending or publishing outside Orbit UAT), a BLOCK after the third review, a Not ready requirements verdict, rebuilding pages already built, and a missing tool or connector.
- Hooks read a new `.poc-studio/sonic` flag and route approval gates to the AI PM too. Orbit: Sonic approvals are written with `actor_type: ai` ("Approved by the AI PM (Sonic mode)") and no `slack_notification`. `lessons.py record … auto` logs Sonic approvals apart from human first-try approvals. One-off runs in Sonic approve the asset without asking and do not chain.

## 1.30.0
- **Exact builder terms, so a POC app is never built as a no-code config app.** A build said "text-to-code" in its prose while Zen's task graph used no-code task kinds, so every page went to `app-agent` (`application-builder`). The plugin now names what actually decides the builder: the app, its pages and its publish use task kinds `code-app` / `code-publish`, owned by `code-app-agent` (`code-builder` tools); never `app`, `page-layout`, `page-bind`, `publish` or `app-agent`.
- **Orchestrator:** a Builder terms table; the build request carries those exact words; a builder check reads the task graph before the plan is shown and again before the first task starts; a no-code page task found during the run stops new page tasks and asks the person whether to rebuild. `app-agent` is removed from the builder list.
- **platform-master:** the plan review checks task kinds and owners first, every round; a no-code app task is never left as a "Check this" line.
- **AI PM:** standing answer names the task kinds; rebuilding pages already built the no-code way is the person's decision (ASK_HUMAN).
- **Scoping:** the app is always a text-to-code app (Code Builder); scoping no longer offers "no-code" for the app or a page.

## 1.29.0
- **Feedback ticket statuses follow POC Build Loop's six values:** new tickets are created as `to_be_assigned` (To be Assigned); `open` and the other old values are never sent (the platform now rejects them). `status FB-<n>` shows the new labels: To be Assigned, In-Progress, Blocked, In QA, QA Rejected, Done.
- **Attachments:** screenshots, logs, PDFs or paths given with `/poc-studio:feedback` (up to 10, 20 MB each) are uploaded with `orbit agent-builder upload_file` from the Orbit folder and appended to the feedback text as one line each (`![name](link)` for images, `[name](link)` for other files), which the app shows as thumbnails and chips. A failed upload still files the ticket and names the file.
- New reply: `Logged FB-<epoch> (To be Assigned) → <link>` (plus ` · attached N files`). A key clash retries with `now + 1`, up to 3 times.

## 1.28.1
- Feedback ticket IDs are timestamps again: `FB-<Date.now()>` (the same value as `created_at`, e.g. `FB-1793634938058`). No `ticket_seq`, no read of the last ticket to number it; a duplicate-key error retries with a new timestamp, at most 3 times. Everything else from 1.28.0 (tickets, optional POC, `created` activity row, link reply, `status`) is unchanged.

## 1.28.0
- **Feedback becomes tickets.** `/poc-studio:feedback <text>` files a ticket on POC Build Loop's Feedback page (https://poc-build-loop-orbit.tensor-uat.unifyapps.com/feedback) with a sequential ID `FB-<n>` (next number read from Orbit; a clash retries with the next number, at most 3 times), `status: open`, `priority: none` unless stated, and one `created` row on the new `orbit_studio_feedback_event` object. The reply gives the ticket ID and its link. Assignee, priority, status, due date and tags are set in the app; the plugin never updates or deletes a ticket.
- **A POC is optional.** Feedback from a one-off asset workspace is filed without a POC (and without asking); otherwise the person can pick **No POC (general)**. The old "feedback can only be filed against a POC" rule is gone.
- **`/poc-studio:feedback status FB-<n>`** (or `fb <n>`, `<n>`) reads a ticket's status, priority, assignee and latest activity from Orbit.
- Feedback no longer feeds the skill analysis (no `analysis_status`): skill proposals come from iterations only. Iterations (Moment 3) are unchanged.
- Skill keys: `asset-run` added, `research` removed.

## 1.27.0
- **One OK to the next asset.** A one-off asset's approval question now also offers **Approve and make <next asset>** (Requirements → BRD → Wireframes → Design system → App → Collaterals). It approves the asset and starts the next one-off at once, with the asset just approved as its input (no re-upload, no "use it?" offer); only what is still missing is asked. The question repeats at each approval, so a person can go asset by asset with one OK each, or stop with Approve.
- The chain stays one-off: each asset is its own Assets row (versioned as before) and never starts, joins or moves a POC run; the full loop is only `/poc-studio:start`.

## 1.26.0
- **New stage 2b · Wireframes** in the Plan phase, between the BRD and the design system (skill `wireframes`). From the approved scoping document it writes a short JSON layout spec; a bundled script (`render.py`, Pillow only, no browser, fonts included) draws one low-fidelity grey frame per page at the persona's width, a PDF of all frames, and `wireframe-manifest.json`: every component with its pages, CMP IDs, variants and states. Generic regions are **slots** that only name their component; the page's defining parts are drawn in detail with the BRD's real copy. `coverage.py` checks every §11 page and §23 CMP ID against the BRD. It has its own approval step inside G2 (Orbit: a `wireframes` document under Plan, M1w/M2w; no new gate).
- **Map component reference** (`wireframes/references/map-component.md`), taken from a working build: one shared map, four modes (rings, dots, arcs, radius), full-bleed with floating panels, whole-step fits padded for panels, screen-space health rings, collision-free labels, hover-to-card. Wireframes draw map pages with it, the design system styles it, platform-master adds a `Map:` pointer and checks Zen's plan against it, and the AI PM checks it at 4b. Scoping now gives location records latitude/longitude and seeds real coordinates.
- **Design system (v10.1):** with approved wireframes, the manifest is the component inventory (variants still capped at three per family), the frames are the layouts in `#build-plan`, the five screens are frames at high fidelity, nothing is proposed; the baseline (sign-in, statuses, empty/error/loading/no-access, toast, confirm, input states, both themes) is always built. Without wireframes it works as before.
- **Build:** the frames and manifest go in the build request; platform-master flags a page whose layout differs from its frame.
- **AI PM:** new `wireframes` lens and lesson stage; the design-system and 4b reviews check against the frames.
- **One asset:** `/poc-studio:wireframes <Client> | <Use case>`; `/poc-studio:design` takes approved wireframes when the folder has them.
- Runs started before 1.26 resume without wireframes when their design system has already started.

## 1.25.1
- Removed `/poc-studio:research-report`. Research is not a stage of the POC journey, so it is no longer made as a one-off asset: the command, its `asset-run` row and section, the one-off Orbit `research` document type and its README rows are gone. The one-asset commands are now `requirements`, `brd`, `design`, `app` and `collaterals`. The `research` skill stays: the stages and the AI PM still call it for outside facts. The full pipeline (`/poc-studio:start`) is unchanged.

## 1.25.0
- **Make one asset**: six new commands — `/poc-studio:requirements`, `research-report`, `brd`, `design`, `app`, `collaterals` — each makes one asset without a POC and without the other stages. Prerequisites are collected in the chat first (arguments → an existing client folder → one question); then the existing stage skill runs unattended, the AI PM reviews it, and the new `asset-run` skill writes it to Orbit as a one-off document (`origin: standalone`, shown in POC Build Loop under Assets), versioned from Orbit on every re-run or change, and asks for approval. Collaterals always ask which to make (demo script, deck, video — any of them). A one-off run never changes a pipeline run's files, state or Orbit rows.
- orbit-writeback: "One-off documents" section and a shared Preview link rule; pipeline Document rows now also send `origin: pipeline`, `client_name` and `use_case`, and app documents save the preview link (never the matrix URL). `/poc-studio:feedback` in a one-off workspace asks for a POC ID or writes nothing.
- `scripts/release.sh` bumps the version in every command file.

## 1.24.0
- The reviewer becomes the **AI PM** (`ai-pm` skill and agent, renamed from `general-reviewer` / `poc-reviewer` everywhere), v1.0: re-runs every stage's own checks instead of trusting them; stage lenses and a slop catalogue; a fixed/disputed/deferred response protocol where the third review is a ruling, not a question; a gate summary with rulings first; a lesson bank across POCs (`lessons.py`, ~/.local/poc-studio/lessons) seeded with 18 lessons, with owner profiles created at runtime (keyed by the owner's email; none shipped); `scope_metrics.py` for scoping. New **Stage 4b**: after UnifyApps Headless's own testing and before publish, the AI PM walks the app from its preview link (`build_walk.mjs`); fixes go back as direct `ua-change` changes in parallel, platform assets through platform-master's fallback. One Orbit sign-in at Setup (`orbit_signin.mjs`) serves the build walk and the video recording. Scoping, design-system and collaterals answer the AI PM's findings. Merged onto the current pipeline (Zen, parallel agents, shared drive, platform-master); no names in skills.

## 1.23.0
- New skill `platform-master`, the UnifyApps platform expert for Stage 4, built from the platform knowledge of the UnifyApps helper (curated: no process, design or conflicting rules). Before `/ua:plan` it classifies the use case and adds best-practice pointers to the build request; in the Zen planning window it reviews and corrects Zen's plan (up to two rounds) before the person sees it, so the person approves an already-corrected plan; when UnifyApps Headless cannot build a platform asset, it builds it over the API from the person's signed-in browser tab on Orbit UAT and hands it back through `ua-change`. Orchestrator, reviewer standing answers, Orbit (M4b) and README updated.

## 1.22.0
- Demo video: saved to the company shared drive `POC Studio Video Library` (open to everyone through `allemployees@unifyapps.com`), in its root as `<POC ID> - <Client> - Demo video v<N>.mp4`, so nobody creates or shares a folder of their own. The Drive connector finds it with `parentId` = the drive id (its plain title search does not return shared-drive files). Video route check and upload updated; the person's own `POC Studio` folder stays as the fallback route, then a manual drop.

## 1.21.0
- Build: Zen plan with the user answering clarification questions and approving the plan; builder and test agents run in parallel; CONFIRM_REQUIRED always goes to the person; hooks let Zen-planning questions through.

## 1.20.0
- Renamed Nebula to UnifyApps Headless: /ua:setup, mcp__plugin_ua_* tools, new plugin cache path; build stage runs ua:setup then ua:plan (Sonic).
- Removed people's names from the skills: the owner column in the orchestrator's skill table, and the General Reviewer's owner (now UnifyApps Solutions).

## 1.19.0
- Requirement Gathering: a short summary under the title (use case, score and verdict, top 3 questions); a use-case type line; the problem stated before any solution; a "What this POC adds" table when earlier work exists; the current process as numbered steps; Visual requirements captured word for word and tagged for the design system; every figure cited to its primary source; a PM's written record of a client call counts as a client source; questions marked Blocking or Nice to have, with region-specific and AI-grounding questions; answered questions move into Section 1 and the score is re-run; internal working notes only in Section 4.
- Scoping: two or three app personas (notification recipients are not personas); L1 checked against the storyline and covering every journey stage; leaner POV sizing (3–6 pages, never more than 8; 8–12 objects; 3–8 workflows; one live copilot agent), reached by merging, with secondary records in drawers or modals; the executive summary opens with the business problem; success criteria measure business outcomes, with honest baselines; differentiators name the products that cover part of the ground; record key generation stated; workflow paths checked for overwrites, edge states and required fields; scoring ownership and weights for rules that do not apply; a live demo core with seed data matching each step (10–15 minutes); real product images, downloaded into the app's storage; Visual requirements from Requirement Gathering carried into the design-system hand-off (§21); Reset demo restores seed records only and never removes records the person made; four new consistency checks; the Pentland sizing lesson.
- Orchestrator (build): a new solution named `<Client> — <Use case>` for every POC, never a cached one; Nebula's text-to-code builder only; forms submitted twice to catch duplicate keys, with test records cleared after testing; agent follow-up questions tested; ratios shown as percentages; records the person creates while verifying are kept.
- Reviewer: standing answers for Nebula's cached-solution and builder questions (new solution, text-to-code), so the reviewer never picks a cached solution because Nebula recommends it.

## 1.18.0
- Design system skill replaced with v10: a component kit with full component pages (anatomy, coded variants, every state, micro-interactions), pattern blueprints, every journey as a flow diagram and at most five full screens; a per-client design concept; all design choices made in the run and handed to Nebula as `#build-plan` and `#style-sets`, with `data-active` tags on every specimen; a design review before a 10-item checklist; lighter research depths; Fujairah render fixes.
- POC Studio edits kept in v10: UnifyApps stand-in logo when no client logo exists; no named reviewers in the hand-over questions; every research request states its search budget.
- Orchestrator: the Nebula hand-off follows the Composition contract, `#build-plan` and active specimens only; the five-screen limit is not to be expanded.
- Reviewer: design system checked against v10's 10-item list; undrawn pages and shells are never a finding.
- Research: a search budget stated by the caller sets the depth.

## 1.17.2
- Questions that wait on you now nudge the POC owner in the POC's Slack thread (not while autopilot routes questions to the reviewer).

## 1.17.0
- New skill `poc-collateral-setup` (from a successful run): installs every collateral tool once per Mac into the user's own folders, no admin and no Homebrew (Python 3.12 venv, ffmpeg, ffprobe/pdftotext/pdftoppm stand-ins, pandoc, LibreOffice, Kokoro voice, Spectral fonts, Playwright Chromium, lucide icons), with a doctor that runs each tool. Setup starts it in the background; Stage 5 runs the doctor first.
- Collateral kit: `kit/setup.sh` reuses the shared install (seconds, no downloads) and writes `env.sh`; every command starts with `source env.sh && `; deck icons drawn with resvg-py (cairosvg fallback); `kit/lint.mjs` works when the path has spaces; `kit/auth.mjs` waits for Google SSO to finish and saves only once the app opens; Orbit login set to `https://orbit.uat.unifyapps.com/login`.

## 1.16.0
- Demo video: copied into the person's Google Drive for desktop folder (`POC Studio/<POC ID> - <Client>/`), found and linked with the Drive connector, shared with the whole company through the `POC Studio` folder's General access. Setup runs a Video route check (Drive app installed and running, same account as the connector via a test file read back, folder shared with the company) and flags why the video would not ship automatically; manual drop stays as the fallback.

## 1.15.0
- Orbit: every approval write is read back and confirmed before the next stage starts; every new app version is posted (also after G3 approval); a Reconcile check on every resume and before G4 writes any missing approval or document version without moving the stage backwards.

## 1.14.0
- Collaterals: slow steps are recorded as they happen and the silent wait is cut out (`kit/trim.py`, after `build.py`): click → short beat → result, voice-over stays in sync, subtitles and scene times shifted; app-caused OVERRUN/SLOW count as fixed once trimmed.

## 1.13.2
- Scoping: brand guidelines found by web research when the client gives none (guidelines → live product → website), recorded as evidence with source type, light/dark balance and chromatic role; never promote a link/accent blue for a black-led brand; never ask about colours or theme in open questions; the design-system skill decides the palette and theme.

## 1.13.1
- /poc-studio:feedback rows carry a `skill` field (the skill or agent the feedback is about, or `general`), and the reply names it.

## 1.13.0
- Requirement Gathering: required Personas and journeys table; Stage-1 UX decisions (primary persona, device per persona, reuse vs rebuild) with source or stated default; checklist re-weighted to 12 items (personas and journeys = 25 points); Slack file retries cut to 2.
- Scoping: primary-persona rule and Primary column; Screen UX fields on every page (kept with the data bindings); home pages by persona type; prerequisites shown before the click (disabled with reason); Visual acceptance block in 4.1 (1280×800); demo storyline order; demo data rules in section 19.
- Build test: visual acceptance, blockers-before-click and the demo data rules (by script) are checked in the built app.

## 1.12.2
- The demo video always goes to Google Drive (any size), shared by link; that link is saved in Orbit. No Orbit upload for the video.

## 1.12.1
- Demo video over 20 MB goes to Google Drive (shared by link) and that link is saved in Orbit; Google Drive is now a required connector at setup, with Slack.

## 1.12.0
- Design system skill replaced with v6 (journeys as flows, signature components, agent drawers, per-client expression, brand source order, build contract), with two edits: UnifyApps stand-in logo when no client logo exists, 'Amogh' removed.
- Orchestration unchanged in flow: the stage still reads the approved scoping document and writes one HTML to `03-design-system/`, uploaded to Orbit as a public link; Nebula is told to follow the HTML's build contract; reviewer checks v6's finished-piece list.

## 1.11.0
- Build stage: Nebula tests every page, automation, AI agent and the demo storyline, fixes what fails (max 3 rounds per item), then publishes; results in `04-build/test-report.md` and the G3 summary.

## 1.10.2
- /feedback records POC-level feedback in Orbit for skill analysis (`/poc-studio:feedback <text>`, row in `orbit_studio_feedback`).
