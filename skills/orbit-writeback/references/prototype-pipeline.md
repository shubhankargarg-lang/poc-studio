# POC Prototype pipeline — Orbit write-back

Read with `../SKILL.md` when the run is a POC Prototype run (`/poc-studio:prototype`, `state.json` → `"pipeline": "prototype"`, orchestrator `prototype-orchestrator`). Everything in the skill applies as it is (Setup, how to write, ids, rows, Reconcile, Video to Google Drive, order, M2c, M3, M4, M4a, M4b, M5, M6, M7's rules, failures, Never, Preview link rule, /feedback); **this file replaces** the gate table, Moment 1, Moment 2's stage moves, the wireframes note in Moment 5 and Moment 7's skill table. There is no Sonic mode, no connector discovery and no one-off asset run in this pipeline.

## The four gates

| Gate | What it holds | Written as (POC Studio's own values) | POC `stage` while posted → after approval |
|---|---|---|---|
| **G1 · BRD** | the BRD (`.docx`) + the client sources the asks came from | `gate_pack g1`, `type brd`, `doc_role artifact`, name "BRD", doc stage `3_scope`; sources `type slack`, `doc_role input` | `2_research_assess` → `3_scope` |
| **G2 · HTML** | the working HTML prototype (`.html`) | `gate_pack g2`, `type prototype`, `doc_role artifact`, name "HTML prototype", `file_kind html`, doc stage `4_design_system` | `4_design_system` → `5_build` |
| **G3 · Build** | the app built by UnifyApps Headless (preview link) | `gate_pack g3`, `type app` (unchanged) | `6_finalize` → `7_collaterals` |
| **G4 · Collaterals** | demo script PDF, deck, demo video (on Google Drive) | `gate_pack g4`, `demo_script` · `deck` · `video` (unchanged) | → `8_demo_ready` |

**No Orbit UI change (checked in POC Build Loop's code, 10 Dec 2026).** The app puts a document under a gate by its
`gate_pack` (`g1` Understand, `g2` Plan, `g3` Build, `g4` Deliver), never by its `type`; the `type` only gives the
card's small label (a known type by its name, any other type as readable text, so `prototype` reads "Prototype"), and
a file opens by its extension (`.html` renders as a page). Documents with `doc_role artifact` list under "Artifacts";
`doc_role input` (or an input type such as `slack`) under "Inputs". Gate status comes from the POC row's
`gN_status` / `gN_owner_approved`, never from which documents exist. So a POC Prototype POC shows: Understand (G1) →
**BRD** + the client sources; Plan (G2) → **Prototype · HTML prototype**; Build (G3) → the app; Deliver (G4) → the
collaterals. The gate names stay Understand · Plan · Build · Deliver ("What the client needs", "What we will build",
…), which read right for BRD and prototype.

## Setup addition

- Then POC (update) `status: "running"`, `last_activity: "Gathering the asks from Slack, Gmail, Drive and meetings"`,
  `last_activity_at` (with `expectedVersion`, as "How to write" says). The stage moves with M1 · G1.
- **Pipeline flag (optional, for the UI's labels):** in a separate POC update, send `pipeline: "poc_prototype"`. If
  Orbit refuses it (the field does not exist yet), drop it silently and never send it again in this run
  (`state.json` → `orbit.pipeline_field: false`). Nothing else depends on it.

## Documents

- The **BRD** is a doc: `01-prototype/brd.md` converted to `.docx` together with its appendices (`glossary.md`,
  `decision-log.md`), e.g. `pandoc brd.md glossary.md decision-log.md -o "<Client> - BRD v<N>.docx"`, saved in
  `01-prototype/`, uploaded with the docx mime type, `file_kind docx`.
- The **prototype** is its `.html` file, uploaded with mimeType `text/html`, `file_kind html`. It is one
  self-contained file with images embedded, so check its size first: over 20 MB → re-compress the embedded raster
  images (e.g. to WebP/JPEG at lower quality) in a copy and upload that; still too big → upload nothing, say so in the
  document's `summary`, and raise it at the G2 gate (do not stop to ask during the write).

## The pipeline's gates → Orbit moments

| When (in the run) | Orbit write |
|---|---|
| Setup, POC ID verified | **Setup step 2** — POC status running, last_activity |
| BRD done (the skill's Phase 6), before the G1 gate in Claude | **M1 · G1** (BRD) |
| BRD approved in Claude | **M2 · G1** |
| HTML prototype done and its final check clean, before the G2 gate | **M1 · G2** (prototype) |
| Prototype approved in Claude | **M2 · G2** |
| UnifyApps Headless starts (`/ua:setup` in Stage 2) | **M4** — stage `5_build` (if not already) |
| Person approves the Zen plan | **M4a** — Activity "Zen plan approved"; stage stays `5_build` |
| platform-master builds an asset by the browser fallback | **M4b** — Activity "Asset built by fallback" |
| App published, before the G3 gate | **M1 · G3** |
| App verified/approved in Claude | **M2 · G3** |
| Collaterals approved in Claude | **M1 · G4** (demo-ready) |
| Changes asked at any gate | **M3** (phase of that gate) |
| The reworked document is ready (G1, G2, G3) | **M5** |
| Right after every approval (M2 and the G4 approval) | **M2c** — the gate's feedback as context on its iterations |
| Run blocked / stopped / resumed | **M6** |
| Any logged skill run returns; the orchestrator's own work at each gate approval, stop and end | **M7** |

The skill's own Gates A, B and C (inside Stage 1) are **not** Orbit gates: nothing is written for them; their answers
are in `decision-log.md`, which goes into the BRD's appendix.

### Moment 1 — a gate is ready for review

| | G1 · BRD | G2 · HTML | G3 · Build | G4 · Collaterals |
|---|---|---|---|---|
| Upload | the BRD `.docx` (with its appendices); each client source that is a file the skill saved locally | `01-prototype/<slug>-prototype.html` (`text/html`) | — | demo script `.pdf`; deck `.pptx`; demo video `.mp4` (only those made) → the video **always** to Google Drive via "Video to Google Drive" (never `upload_public_file`) |
| Documents (create) | each client source in `raw-asks.md` (one per thread, email, meeting or file, not one per ask): `doc_role input`, `type slack`, stage `1_signal_capture`, status `final`, `file_link` = the uploaded URL or the source's own link (Slack permalink, Gmail, Drive, meeting) with `file_kind link`, `summary` names the source and how many asks came from it · BRD: `type brd`, `doc_role artifact`, name "BRD", stage `3_scope`, `file_kind docx` | Prototype: `type prototype`, `doc_role artifact`, name "HTML prototype", stage `4_design_system`, `file_kind html`, `summary` = the screen count, the hero journey in one line and the final-check result | App: `type app`, stage `6_finalize`, `file_link` = the app's **preview link** (Preview link rule), `file_kind link`, `name` = app name | Script `type demo_script` (`file_kind pdf`) · Deck `type deck` · Video `type video`; all stage `7_collaterals`, status `final` |
| gate_pack | g1 | g2 | g3 | g4 |
| status | in_review (inputs final) | in_review | in_review | final |
| Activity | `input_added` per source; `document_saved` for the BRD; `gate_posted` g1 | `document_saved`; `gate_posted` g2 | `document_saved`; `gate_posted` g3 | `document_saved` per collateral made; `stage_completed` g4, message "Deliver complete: demo-ready" (plus `gate_decided` g4 approve, actor_type person). If a deliver iteration is open: Iteration (update) status done, `resolved_document` = the deck's document_id (the first collateral made when the deck was skipped), `resolved_at`; documents carry `from_iteration` |
| POC (update) | stage `2_research_assess`, current_gate g1, g1_status waiting, status waiting, g1_summary, gate_summary, `slack_notification true` | stage `4_design_system`, current_gate g2, g2_status waiting, status waiting, g2_summary, gate_summary, `slack_notification true` | stage `6_finalize`, current_gate g3, g3_status waiting, status waiting, g3_summary, gate_summary, `solution_id` (the UnifyApps Headless solution `e_…`), `slack_notification true` | stage `8_demo_ready`, current_gate none, g4_status approved, status demo_ready, g4_summary, `slack_notification true` |

`gN_summary` / `gate_summary`: 2–4 plain sentences on what the gate holds and what the person should check (G1: the
problem, the 2–3 solutions, the hero journey, the counts; G2: screens, the hero journey, open assumptions; G3: the test
results from `04-build/test-report.md` — passed / fixed / still failing). Record every new `document_id` in the run
state.

### Moment 2 — the owner approves a gate in Claude
- **M2 (G1, G2, G3):** Documents (update) each `in_review` document of that gate → `approved`. Activity
  `gate_decided`, gate gN, decision approve, actor_type person. POC: `gN_owner_approved true`, `gN_status approved`,
  current_gate none, stage = G1 → `3_scope` · G2 → `5_build` · G3 → `7_collaterals`, status running,
  `last_activity` (G1 "BRD approved; HTML prototype in progress" · G2 "Prototype approved; building with UnifyApps
  Headless" · G3 "App approved; making the collaterals"). No slack_notification.
- **Confirm every approval before the run moves on.** Right after the write, read the POC row back with `get_records`.
  M2 is confirmed when `gN_status` is `approved` and `gN_owner_approved` is true. Not confirmed → send the missing
  keys again (up to 3 tries in total). Still not confirmed → **the next stage does not start**: tell the person in one
  line what did not reach Orbit and ask once whether to retry or carry on without Orbit for now (if they carry on, the
  gate goes to `failed_writes` and the reconcile check writes it later). Record it in the run state
  (`orbit.confirmed: [g1, g2, g3]`).

## Moment 5 additions

**Prototype updated for a change after the build (prototype-orchestrator 2c, big or very big).** The change was logged as M3
at G3 (phase build). When the person approves the updated prototype: upload the new prototype HTML; Documents: the
prototype document's current version → `superseded`; create version N+1 with status `approved`, `from_iteration
<iteration_id>`, summary = the screens added, changed and removed. Activity: `document_saved` (gate g2, message
"Prototype v<N+1> for change: <one line>", actor_type person). POC: `last_activity` only; no gate status change, no
notification. **The iteration stays open**: the new app version's M5 closes it and names the prototype version it was
built from. A dropped change closes the iteration with status done, no `resolved_document`, and an Activity
`document_saved` "Change dropped: <one line>".

**A BRD change after G1** (a change at G2 alters the scope and `brd.md` is updated): upload the new BRD, create its
document v(N+1) (`type brd`) with status `approved`, `from_iteration` the G2 iteration, summary = what changed, set the previous
version `superseded`, log `document_saved` (gate g1). No notification, no gate change.

## Moment 7 — the rows of this pipeline

| Run | `skill` | `label` (short, plain) |
|---|---|---|
| The orchestrator's Setup, once per session | `prototype-orchestrator` | "POC started" (or "POC resumed") |
| The orchestrator's own work since its last row (gate talk, waiting, write-backs, moving between stages): one row at each gate approval, when the run stops or is blocked, and at the end | `prototype-orchestrator` | "Orchestrator · G1" … "Orchestrator · G4", "Orchestrator · stopped", "Orchestrator · end" |
| The skill's Phases 0–6 (intake, sources, problem, Gates A and B, solution, BRD) | `poc-solution-to-prototype` | "BRD v<N>" (a change re-run: "BRD v<N+1> · changes"); `phase understand`, `gate g1` |
| The skill's Phase 7 (theme, hero journey, Gate C, the rest, review loop, final check) | `poc-solution-to-prototype` | "Prototype v<N>" ("Prototype v<N+1> · changes"); `phase plan`, `gate g2` |
| Each platform-master job | `platform-master` | "Pointers", "Question review · <n> questions, <k> options added" (one row for the whole Zen planning window, written when the plan is approved; `started_at` = `state.json` → `zen_planning_started_at`), "Plan review, round <r>", "Fallback: <asset>" |
| The Stage 2 build by UnifyApps Headless (from the plan's start to publish) | `unifyapps-headless` | "App build · <n> tasks" |
| Collaterals | `poc-collateral-studio` | what was made, e.g. "Script, deck, video" |
| Each AI PM **review** (the build walk and the collaterals review, every round) | `ai-pm` | "<what it reviewed> review, round <r>", e.g. "Build review, round 1" |

**One skill, two rows.** `poc-solution-to-prototype` is loaded once but serves two gates: write its "BRD v<N>" row
right before M1 · G1, then run `python3 "$O/session_log.py" mark-start poc-solution-to-prototype --ledger "$LG"` when
Phase 7 starts (after G1 is approved), so the "Prototype v<N>" row's log and tokens start there. Always send `phase`
and `gate` for this skill's rows.

- **`phase` / `gate`:** poc-solution-to-prototype `understand`/`g1` (BRD) or `plan`/`g2` (prototype) · platform-master,
  unifyapps-headless `build`/`g3` · poc-collateral-studio `deliver`/`g4` · an ai-pm review takes the phase and gate of
  the stage it serves · the orchestrator's row `understand`/`none`.

## Values this pipeline writes (no Orbit UI change)

| Object · field | Value | Fallback, only if Orbit refuses the value |
|---|---|---|
| `orbit_studio_document` · `type` | G1 `brd` · G2 `prototype` · G3 `app` · G4 `demo_script`, `deck`, `video` · inputs `slack` | `prototype` → `design_system` (name stays "HTML prototype") |
| `orbit_studio_document` · `gate_pack` | `g1` BRD + inputs · `g2` prototype · `g3` app · `g4` collaterals | — |
| `orbit_studio_poc` · `stage` | POC Studio's codes and order (`2_research_assess` → `3_scope` → `4_design_system` → `5_build` → `6_finalize` → `7_collaterals` → `8_demo_ready`) | — |
| `orbit_studio_poc` · `pipeline` (optional) | `poc_prototype` | leave it out (no such field yet) |
| `orbit_studio_iteration` · `skill`, `root_skill` | the real skill: `poc-solution-to-prototype`, `prototype-orchestrator`, `platform-master`, `poc-collateral-studio`, `orbit-writeback`, `ai-pm` | `poc-solution-to-prototype` → `scoping-l1-first` (G1) / `design-system` (G2); `prototype-orchestrator` → `poc-orchestrator` |
| `orbit_studio_feedback` · `skill` | the same keys as the `/feedback` table | the same fallbacks, else `general` |
| `orbit_studio_skill_run` · `skill`, `label`, `phase`, `gate` | `poc-solution-to-prototype` ("BRD v<N>" `understand`/`g1`; "Prototype v<N>" `plan`/`g2`), `prototype-orchestrator`, … | — |

## /feedback — extra skill keys for this pipeline

Add these to the `/feedback` skill table: `poc-solution-to-prototype` (the asks, the problem, the solutions, the BRD,
the HTML prototype of a POC Prototype run) and `prototype-orchestrator` (how a POC Prototype run is driven). Fallback,
if Orbit refuses them: `scoping-l1-first` / `design-system`, `poc-orchestrator`.
