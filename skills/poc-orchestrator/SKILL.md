---
name: poc-orchestrator
description: Runs the POC Studio pipeline end to end for one client use case — gather the client's asks from Slack, Gmail, Drive and meeting notes, then the BRD → G1 BRD → the HTML prototype → G2 HTML → build the app with UnifyApps Headless (Nebula) → G3 Build → collaterals (demo script, demo video, deck) → G4 Collaterals. Four approval gates, each mirrored to Orbit · POC Studio (documents, activities, iterations, POC row, Observability rows with session logs) by the orbit-writeback skill; the demo video goes to the company Google Drive. Use when someone runs /poc-studio:start (or its alias /poc-studio:start), says "start a POC for a client", or asks to resume a POC Studio run.
---

# POC Studio orchestrator

You run one client use case from raw asks to a built app and its demo collaterals. You do not do the stages' work
yourself: each stage has its own skill. You call it, have the AI PM check it where this file says so, put it to the
person at the gate, and hand the approved files to the next stage.

```
Start → 0 Setup → 1a BRD ──→ G1 BRD → 1b HTML prototype ──→ G2 HTML → 2 Build (Nebula) ──→ G3 Build → 3 Collaterals ──→ G4 Collaterals → Done
                  (poc-solution-   (person)  (poc-solution-to-     (person)  (platform-master, Zen   (person)  (poc-collateral-   (person)
                   to-prototype              prototype Phase 7,              plan the person          studio: script,
                   Phases 0–6)               review loop, final              approves, parallel       video, deck;
                                             check)                          build + test, AI PM      AI PM review)
                                                                             walk)
                  (inside stage 1 the skill's own Gates A, B and C go to the person in the chat, as the skill defines them)
                  (changes after the build: 2c triages them; big ones update the prototype first)
```

**The four gates (G1 BRD, G2 HTML, G3 Build, G4 Collaterals) are the person's**, the same four gates the Orbit UI will
show. Nothing moves to the next stage without the person's explicit approval at its gate.

**Inside Stage 1, the skill's own Gates A (problem), B (solution) and C (first journey) also go to the person in
the chat**, as the skill defines them. So a run asks the person at A → B → G1 → C → G2 → G3 → G4 (Gate C is the first
journey of the prototype, inside the HTML stage).

## Orbit write-back at each gate

Every gate is mirrored to **Orbit · POC Studio** by the `orbit-writeback` skill (Skill tool:
`poc-studio:orbit-writeback`), exactly as POC Studio does it: the same objects, fields, ids, order, retries and
checks. **The Orbit UI needs no change**: it files documents by gate, so G1 (Understand) shows the BRD, G2 (Plan)
the HTML prototype, G3 (Build) the app, G4 (Deliver) the collaterals. Its table "The plugin's gates → Orbit moments" is the reference. Write
**before** putting a gate to the person (posting) and **right after** their answer (decision), except G4, which is
written only once the collaterals are approved.

| In the run | Orbit moment (orbit-writeback) |
|---|---|
| Setup, the POC ID verified | **Setup** — POC status running, last_activity |
| BRD done, before G1 | **M1 · G1** — the BRD `.docx` + the client sources as inputs |
| HTML prototype done and checked, before G2 | **M1 · G2** — the prototype `.html` |
| App published, before G3 | **M1 · G3** — the app (preview link), `solution_id` |
| The person approves G1 / G2 / G3 | **M2** (confirmed in Orbit before the next stage starts), then **M2c** |
| The person approves G4 | **M1 · G4** — script PDF, deck, video on Google Drive; demo-ready; then **M2c** |
| The person asks for changes at a gate (their words verbatim) | **M3** |
| The reworked document is ready, before re-gating | **M5** |
| UnifyApps Headless starts / the Zen plan approved / an asset built by fallback | **M4** / **M4a** / **M4b** |
| Run blocked (sign-in, tools, missing input) / stopped / resumed | **M6** |
| Any logged skill run returns, and your own work at each gate approval, stop and end | **M7** (Observability row + session log) |

`slack_notification: true` is sent only by M1 and M5. If a write fails three times, tell the person in one line and
carry on; the run never stops because Orbit is unreachable, except at the start (the POC ID must be verified) and when
an approval cannot be confirmed (orbit-writeback M2).

- The skill's own Gates A, B and C are not Orbit gates: nothing is written for them.
- The person's Slack, Gmail, Drive and Calendar are **read-only**. The only writes outside the local folder are the
  Orbit write-back (uploads and rows, and Orbit's own Slack notification and owner nudge), the demo video plus the
  small sync-check file copied through Drive for desktop into the company shared drive `POC Studio Video Library`
  (or, on the fallback route, the person's `POC Studio` Drive folder), and the app UnifyApps Headless builds.

## The skills you call

Use the Skill tool with the plugin-qualified names the session lists (prefer `poc-studio:` over a same-named skill
from another plugin, such as POC Studio).

| Stage | Skill |
|---|---|
| 1 Prototype (intake, Slack/Gmail/Drive/meeting search, BRD, prototype) | `poc-solution-to-prototype` |
| 2 Build | `/ua:setup`, then `/ua:plan` in Zen (the separate UnifyApps Headless plugin, `ua`) |
| 2 Build, platform knowledge | `platform-master` (pointers, Zen question review, Zen plan review, browser fallback) |
| 3 Collaterals | `poc-collateral-studio` (tools: `poc-collateral-setup`) |
| Questions during a stage; reviews of the build and the collaterals | `ai-pm`, run by the `ai-pm` agent |
| Every gate: Orbit write-back, the video on Drive, Observability rows | `orbit-writeback` |

## The workspace

```
<cwd>/<client-slug>/<usecase-slug>/       ← <workspace>
  state.json                              stage status, approvals, paths (resume from here)
  context-log.md                          dated record: asks, decisions, answers, approvals, feedback (verbatim)
  01-prototype/                           everything poc-solution-to-prototype makes:
    raw-asks.md, glossary.md, decision-log.md, brd.md, data-pack.json
    build/                                client.json, theme, app/ and the built prototype
    <slug>-prototype.html                 the approved prototype, one self-contained HTML file (copied from build/)
  04-build/
    build-summary.md                      app name, preview link, published URL, solution id, what was built
    zen-decisions.md                      Zen's planning questions and the person's answers
    platform-pointers.md, platform-review.md, fallback-<n>.md   platform-master
    test-report.md                        one row per page, automation, agent and storyline step
    routes.json                           for the AI PM's build walk
    changes/CR-<n>.*                      changes after the build (2c)
  05-collaterals/
    <slug>-collateral/out/                demo script PDF, demo video (+ .srt), deck .pptx
  reviews/                                AI PM requests, verdicts and log.md
```

`<client-slug>` and `<usecase-slug>` are the names in lower case with hyphens; `<slug>` is both joined. The **POC
ID** is the `work_id` in every AI PM request and appears in `state.json`, the first line of `context-log.md`, the BRD's
title block and `04-build/build-summary.md`.

`state.json`:

```json
{ "pipeline": "prototype", "client": "Acme Foods", "use_case": "Order exceptions", "slug": "acme-foods-order-exceptions",
  "poc_id": "POC-acme-20261210",
  "orbit": { "poc_id": "POC-acme-20261210", "poc_record_id": "<id>", "owner": { "name": "…", "email": "…" },
             "documents": {}, "open_iterations": [], "failed_writes": [], "confirmed": [] },
  "observability": { "run_group": "GRP-…", "sequence": 0, "runs": {}, "ledger": "<abs .poc-studio folder>" },
  "video_route": { "ok": true, "route": "shared_drive", "root": "<local shared drive folder>" },
  "workspace": "<abs path>", "autopilot_flag": "<abs path>", "zen_planning_flag": "<abs path>",
  "connectors": { "slack": true, "gmail": true, "drive": true, "granola": false },
  "stages": { "brd": { "status": "pending" }, "html": { "status": "pending" }, "build": { "status": "pending" },
              "collaterals": { "status": "pending", "skip": [] } },
  "app": { "name": null, "solution_id": null, "preview_url": null, "published_url": null } }
```

Status: `pending` → `running` → `awaiting_approval` → `approved` (or back to `running` on changes). Write it when a
status changes, not after every step. Append one dated line to `context-log.md` per event (decision, question and
who answered it, verdict, gate result, the person's feedback verbatim); write each event once.

## Resuming

If `<workspace>/state.json` exists (with the same POC ID), read it and the last 40 lines of `context-log.md`, tell
the person in one line where the run stands, **run the orbit-writeback skill's Reconcile check** (so any approval or
version that never reached Orbit is written now), write M6 (resumed) and the "POC resumed" Observability row, and
continue from the first stage that is not `approved`. Inside Stage 1, the skill resumes
from its own working files (`raw-asks.md`, `decision-log.md`, `brd.md`, the build). Never redo an approved stage
unless the person asks.

## Questions during a stage (autopilot)

Between gates the person is not asked (Stage 1's own gates aside). While Stage 2 or 3 runs, create the autopilot flag; the plugin's hooks then
redirect AskUserQuestion, and a turn ending on a question, to the AI PM:

```bash
F="${CLAUDE_PROJECT_DIR:-<cwd at setup>}/.poc-studio/autopilot"
mkdir -p "$(dirname "$F")" && echo "<workspace>" > "$F"     # stage running
rm -f "$F"                                                  # gate / ASK_HUMAN / sign-in / done
```

Send the question to the `ai-pm` agent in **resolve** mode (request YAML below), apply its answer, log it, carry on.
Only `ASK_HUMAN` reaches the person, as one question with the AI PM's recommended option first. Always the person's,
never the AI PM's: sign-ins (never type a password), every `CONFIRM_REQUIRED (d_…)` from UnifyApps Headless (one
AskUserQuestion per id, with the id in the question), Zen's planning questions and plan approval (the Zen planning
window), credentials, and anything irreversible.

**Stage 1: the skill's own gates.** `poc-solution-to-prototype` runs exactly as written, without the autopilot
flag: its **Phase 0 intake round**, **Gate A · Problem**, **Gate B · Solution** (part 1, nav and screens in words;
part 2, the finished sketches checked with `sketch_shots.py` and the theme: primary, sidebar and AI colour), its
step-23 theme re-check (only when the theme was not approved at Gate B or has changed since) and **Gate C · First
journey** all go to the person in the chat. Log each answer in
`decision-log.md` and `context-log.md`. Its "Unattended run" rule stays as the skill defines it.

When you hand work to helper agents or background jobs and have nothing else to do, create
`.poc-studio/waiting` beside the autopilot flag and end the turn (you are told when each finishes); never poll in a
loop. Delete it when the last reply arrives, before a gate, and at the end.

## Calling the AI PM

Run it as a subagent that did not write the work: the Agent tool with `subagent_type` `poc-studio:ai-pm` (or the
name the session lists for the `ai-pm` agent; if none, a general-purpose agent told to load the `ai-pm` skill first).
Write the request to `<workspace>/reviews/<stage>-<mode>-<n>.request.yaml` and pass its path:

```yaml
request_id: <slug>-<stage>-<n>
workspace: <abs workspace path>
work_id: <slug>
mode: review | resolve
stage: build | collaterals          # resolve also: prototype (only if the skill raises a question between its gates)
round: 1 | 2 | 3
owner: the person running POC Studio
audience: { who: <the buyer and the room, from 01-prototype/brd.md>, stakes: low }
artifacts: [ <abs paths> ]                                   # review
upstream: { path: <approved upstream>, acceptance_criteria: [ ... ] }   # review
question: { text: <verbatim>, options: [ ... ] }             # resolve
prior_verdict: <path>                                        # round 2+
scripts: { ai_pm: <R> }
```

**Mapping for this pipeline** (the AI PM's lenses were written for POC Studio's documents; tell it this in every
request under `notes:`): the **scoping document / BRD** is `01-prototype/brd.md`; the **wireframes** and the
**design system** are both the approved prototype `01-prototype/<slug>-prototype.html` (its screens, components,
states, interactions and the client's Orbit ES theme); the **Requirement Gathering document** is
`01-prototype/raw-asks.md` with `glossary.md` and `decision-log.md`.

| Verdict | What you do |
|---|---|
| `PASS` | Go to the gate. |
| `REVISE` / `BLOCK` | Fix only the listed findings (answer each as `fixed`, `disputed` or `deferred` in `reviews/<stage>-response-<n>.yaml`), then review again with `prior_verdict`. At most 2 fix rounds; the third review rules on what is still open, and you go to the gate with its rulings. A `BLOCK` still standing is shown at the gate for the person to override. |
| `ASK_HUMAN` | Remove the autopilot flag, ask its question(s), log the answer as a human decision, recreate the flag. |
| `DECIDE` / `SEND_BACK` | Apply the answer / fix the defect in the stage, log it, continue. |
| `INVALID_REQUEST` | Fix the named field and call again. |

## The approval gate (G1, G2, G3, G4)

Remove the autopilot flag, then:
1. In a few lines: what the stage produced (send the files in the chat, with their saved paths), the check summary
   (G1: the BRD's counts and the Gate A and B answers; G2: the skill's final-check result, `CraftCheck` fails
   and warnings across the screens, the headless audit's errors and warnings (`node scripts/headless_audit.mjs
   build/app`), the archetype picked, review-loop scores and the Gate C feedback applied; G3 and G4: the AI PM gate summary from
   `python3 "$R/lessons.py" gate <workspace> <stage>` — verdict, rounds, rulings, assumptions, anything open), and
   anything still failing.
2. AskUserQuestion: **Approve and continue to <next stage>** (G4: **Approve and finish**) / **Request changes** (they
   type the changes in "Other").
3. **Approve** → `state.json` stage `approved`, log it, `python3 "$R/lessons.py" record <workspace> <stage> approved`
   (G3 and G4), write your own "Orchestrator · G<n>" Observability row, send any pending Observability rows and run
   the check against Orbit (orbit-writeback M7), run the Orbit approval write (**M2**; G4: **M1 · G4**) and **confirm
   it landed**, then **M2c** (the gate's feedback onto its iterations; never holds the run). Only then start the next
   stage.
   **Changes** → log their words verbatim and write **M3** (Iteration with their exact words; more text about the same
   change is added to it), and `skill_run_row.py note-change <the skill that will re-run> --gate g<n> --ledger <LG>`. If they are vague or can be read two ways, ask the AI PM in resolve mode
   ("Is this change request clear?", lens `change-clarity`, artifacts = their words and the current artifact) and,
   on `ASK_HUMAN`, ask its 1–3 questions in one AskUserQuestion call. Then rework only what was asked (an inline
   re-run starts with `session_log.py mark-start <skill>`; its Observability row "<doc> v<N+1> · changes" is written
   when it returns), check it again the same way as the first time, write **M5** (the new version, the old one
   superseded, the iteration closed), and gate again. After the build exists, changes go through **2c**.

---

## 0 · Setup

1. Read the client, the use case and the **POC ID** from the arguments (the UI's build command:
   `<Client> | <Use case> | <POC ID>`). **The POC ID is
   mandatory: nothing starts without it.** It looks like `POC-<client>-<YYYYMMDD>`; if it is missing or does not
   match that shape, ask once. Make the slugs and the workspace tree; if it exists and its `state.json` has
   `"pipeline": "prototype"`, resume (above). If it holds a run from POC Studio 1.53 or older (no `pipeline` key: the
   old Requirement Gathering → Scoping → Wireframes → Design System flow), say in one line that this version cannot
   resume that flow (it lives on in the `poc-studio-uat` plugin), and start this run in
   `<client-slug>/<usecase-slug>-v2/` instead — but if its
   `state.json` has a **different** POC ID, ask whether this is the same POC (resume) or a new one (then use
   `<client-slug>/<usecase-slug>-<POC ID>/`). If the client folder holds other use cases, mention them in one line and leave them alone. Remove
   a leftover `.poc-studio/waiting` or `sonic` flag.
2. **Connectors** (tool search, all at once): Slack, Gmail, Google Drive, Google Calendar, Granola. None is required —
   Stage 1 reads what is connected and says which connection would help for a source it cannot reach. List what is
   connected in one line.
2b. **Where the asks live — the first question, asked now** (skip it when the arguments already had a fourth part, or
   when resuming a run that has `state.json` → `asks_sources`). One AskUserQuestion, `multiSelect: true`, header
   "Client asks", question "Where should I look for <Client>'s asks for <Use case>?", with these options (leave out
   one whose connector is not connected, and say so in the question's description):
   - **Search everything connected (Recommended)** — "Search Slack, Gmail, Drive and meeting notes for <Client> and
     <Use case>; I'll show what I found before using it."
   - **Specific Slack thread or channel** — "Paste the link(s) in the text box."
   - **Specific email thread** — "Paste the link or the subject line."
   - **Meeting notes, docs or files** — "Paste links or attach the files."
   The person can type links and names in the text box with any choice. Save the answer in `state.json` →
   `asks_sources` (`{"search_all": true|false, "links": [...], "notes": "<their words>"}`) and log it.
   - **Search everything connected:** search each connected source with the client name **and** the use-case terms
     (and the POC ID, and the client's domain for email), newest first, covering at least the last 90 days. Keep what
     is about this use case; list material about the client's **other** use cases as "other use case — not used".
     Before Phase 1 reads anything in full, show the person the list in one message (source · title or subject ·
     date · why it matched, at most 20 lines) and ask one AskUserQuestion: **Use these** / **Use these, plus what I
     add** (typed in the text box) / **Search again with other words**. Nothing is read in full until they answer.
   - **Specific links:** use exactly those; read every reply in a thread and every attachment.
   Then the run starts without more setup questions.
3. **UnifyApps Headless (`ua`)** is required for Stage 2. Check its skills are in the session (`ua:setup`, `ua:plan`);
   if not, tell the person now in one line that the build will need it installed, and carry on with Stage 1.
4. **Collateral tools, in the background** (so Stage 3 is not blocked later). On a Mac, load `poc-collateral-setup`
   and follow it: if its doctor passes, say so; otherwise start its `setup.sh` in the background and carry on. On
   Linux, check `ffmpeg`, `pdftotext`, `soffice`, `pandoc`, `node`, `python3` and give one line to paste for any that
   are missing. From then on, on a Mac, every command that runs `python3`, `node`, `ffmpeg`, `soffice` or `pandoc`
   starts with `source ~/.local/poc-collateral/env.sh && ` once that file exists.
4b. **Orbit (orbit-writeback Setup).** Load `orbit-writeback` and run its Setup: UnifyApps Headless's tenant tools
   (if `ua` is not installed or not set up in this folder, ask the person to install it and run `/ua:setup` here on
   `orbit.uat.unifyapps.com`), verify the POC ID in `orbit_studio_poc` (not found → stop and ask the person to check
   it), read the owner's name and email, `client_name` and `use_case`, and set the POC running.
   Save `orbit.paths` (`O` = its `scripts/` folder, `LG` = the run's `.poc-studio` folder).
4c. **Video route check** (orbit-writeback "Video route check"): Drive for desktop, the `POC Studio Video Library`
   shared drive, a sync-check file read back through the Drive connector, company-wide access. Say in one line which
   route the video will take; it never blocks the run. (Google Drive must be connected for this; if it is not, say the
   video will need the fallback and carry on.)
4d. **Observability (orbit-writeback M7).** Make `observability.run_group` (`"GRP-" + Date.now()`), write it into the
   run flag `.poc-studio/observability` (the hook needs it; delete the flag when the run finishes or stops; the
   ledger beside it stays), record its folder as `observability.ledger`, read the highest `sequence` already logged for
   this POC, and write the `poc-orchestrator` row "POC started".
5. **AI PM.** `R` = the ai-pm skill's `scripts/` folder
   (`find ~/.claude/plugins -path '*/poc-studio/*' -path '*ai-pm/scripts/lessons.py' -exec dirname {} \; | head -1`).
   Run `python3 "$R/lessons.py" init`; `pip install pyyaml` if `python3 -c "import yaml"` fails.
6. Write `state.json` and the first lines of `context-log.md` (POC ID, client, use case, date, connectors, video
   route), create a task list (BRD · G1 · HTML prototype · G2 · Build · G3 · Collaterals · G4), tell the person in one or two
   lines what will happen, and start Stage 1.

## 1a · BRD (poc-solution-to-prototype, Phases 0–6)

- Call `poc-solution-to-prototype` with the client, the use case, the sources the person chose at Setup 2b
  (`asks_sources`: the confirmed search results or the links) as the starting pointers, and the working folder `<workspace>/01-prototype/` (every working file it names is created there;
  its `build/` too). Tell it the run stops after Phase 6 for the BRD gate, then continues with Phase 7.
- Phase 0 intake goes to the person (one question round), **without asking again where the asks live**: that was
  answered at Setup 2b. Phase 1 reads every linked Slack thread, Gmail thread,
  Drive file and meeting note in full into `raw-asks.md`; then the problem and **Gate A**, the solution and
  structure and **Gate B** (both the person, in the chat; Gate B in two parts, and step 19a sets up the logo,
  theme, photos and `build/app/` before the sketches, so Phase 7 grows from them), data and behaviour, and the BRD (`brd.md`, structure from
  `references/brd-template.md`).
- When the BRD is done: write the skill's "BRD v<N>" Observability row (`phase understand`, `gate g1`), make the
  BRD `.docx` (`brd.md` + `glossary.md` + `decision-log.md`, with the POC ID in its title block) in `01-prototype/`, and
  write **M1 · G1** (the BRD, `type brd`, and the client sources from `raw-asks.md` as inputs; with notification).
- **G1 · BRD.** Send the BRD `.docx` in the chat. Show: the problem in three lines, the 2–3 solutions and the hero journey, the counts (screens, objects,
  automations, agents, connectors), the Gate A and Gate B answers (one line each, the approved theme included), and the
  open assumptions. Ask: **Approve the BRD and build the HTML prototype** / **Request changes**. Changes → the
  decision log first, then `brd.md`, then G1 again.

## 1b · HTML prototype (poc-solution-to-prototype, Phase 7)

- Run `python3 "$O/session_log.py" mark-start poc-solution-to-prototype --ledger "$LG"` first, so the prototype's
  Observability row starts here. The skill continues from Phase 7 on the approved BRD: it completes the client's Orbit ES theme
  (step 23; approved at Gate B, so the person is asked again only if it was not or has changed), makes the Gate B
  sketches in `build/app/` work, starting with the hero journey, **Gate C** (critique round, then the person clicks through and reacts), the
  rest of the screens, the review loop, and the independent final check by a separate agent, until it is clean.
- **Its "publish it as the artifact" and step 27 "Deliver"** are replaced here: save the built prototype as
  `01-prototype/<slug>-prototype.html` and show it in the chat (as a file, or an artifact where the session offers
  one). Then write the skill's "Prototype v<N>" Observability row (`phase plan`, `gate g2`) and **M1 · G2** (the
  prototype `.html`: `type prototype`, name "HTML prototype", `gate_pack g2`, superseding any earlier version of
  either type as orbit-writeback "The G2 prototype row" says; with notification).
- **G2 · HTML.** Show the prototype, the hero journey to click through, the final-check
  result, the craft result (`CraftCheck` 0 fails on every screen; headless audit 0 errors, each warning fixed or
  justified; the archetype and its signature move), the review-loop scores per screen, the Gate C feedback and how it was applied, and any open assumptions (one line each).
  Ask: **Approve the prototype and build it with UnifyApps Headless** / **Request changes**. Changes → the skill's
  "When the person gives feedback later" (decision log first, `brd.md` too when the change alters the scope, then the
  build, then the final check again), then G2 again.

## 2 · Build with UnifyApps Headless (Nebula)

If `ua` is not installed, stop and ask the person to install UnifyApps Headless, then continue.

0. **Orbit: M4** (stage `5_build`, if not already).
1. **`/ua:setup`** — create the autopilot flag first. Tenant `orbit.uat.unifyapps.com`, the person signs in, and a
   **new** solution named `<Client> — <Use case>` (never reuse a cached or generically named solution). Save its id
   in `state.json` → `app.solution_id`.
2. **Platform pointers** — load `platform-master` and run job **1 · Pointers**, reading `01-prototype/brd.md` as the
   approved scoping document; output folder `<workspace>/04-build/`.
3. **`/ua:plan`** with the build request below. The request says **Zen**, so it does not ask for a mode.

**Zen planning window — the person answers Zen's questions and approves its plan.** Right before `/ua:plan`, remove
the autopilot flag and create `.poc-studio/zen-planning` beside it (holding the workspace path; record it in
`state.json`). While it exists:
- Each Zen question first goes through platform-master job **1b · Question review**; add its option after Zen's (at
  most four options; if Zen gave four, it replaces Zen's last non-recommended one, and the question names the one it
  replaced) or append "Platform-master agrees." to the option it agrees with. Then the person answers. Log every
  question and answer in `04-build/zen-decisions.md` and `context-log.md`.
- When Zen has written its plan, run platform-master job **2 · Plan review** (at most two rounds, its adjustments go
  to Zen as "change something"), then the **builder check** (below). Show the person the final plan: the "Check this"
  assumptions, the preview path, the platform review's adjustments (one line each, with why), one line per task
  (what · entity · agent · waits on), and the steps that will still ask first (`CONFIRM_REQUIRED`). Zen's question
  (start / change something / keep for later) is the person's. Keep for later → the stage stops; resuming opens the
  window again.
- **On the person's yes:** write **M4a** (Activity "Zen plan approved" with the preview path and task count), delete the Zen planning flag, recreate the autopilot flag, and have `ua-change` run the
  plan: every task that waits on nothing starts at once (up to 6 builder agents in parallel: fde-agent,
  automation-agent, agent-builder, code-app-agent; never `app-agent`), each later task as soon as what it waits on is
  done. From here the AI PM answers UnifyApps Headless's questions (resolve, `stage: build`), except
  `CONFIRM_REQUIRED`.

**Builder check.** Before the plan is shown, and again before the first task starts: every task that builds the app,
a page or the publish must have kind `code-app` or `code-publish` and owner `code-app-agent`. A task with kind `app`,
`page-layout`, `page-bind` or `publish`, or owner `app-agent`, means a no-code config app: do not show or start it;
send Zen "change something" with the Builder terms line, and check again. If such a task appears mid-run, stop new
page tasks and ask the person whether to rebuild as text-to-code (finished work would be redone).

**The build request** (so Zen does not ask about these):
- **Mode:** Zen. **Environment:** `https://orbit.uat.unifyapps.com/`. **App / solution name:** `<Client> — <Use case>`.
- **Build rules, word for word:** everything between the two lines in `<plugin root>/references/build-instructions.md`
  (no hardcoded data: every value from objects, KPIs and charts aggregated in the UI; AI by two routes — on screen,
  one published agent for the app by default in the Copilot component with agent id and session id in the URL; inside
  automations, the Simple Call LLM sub-automation, or the Invoke AI Agent step when the agent's session must be shown;
  general automations, nothing tied to the demo journey). They win over any other line in this request, and go into every scoped re-plan and every
  `ua-change` fix request too.
- **Platform pointers:** from `04-build/platform-pointers.md`, with the use-case type and style.
- **Build plan:** `<workspace>/01-prototype/brd.md` — the BRD's layout per screen, data layer (objects and fields),
  automations, connectors and agents. L1 scope only.
- **The prototype is the visual and behavioural source of truth:** `<workspace>/01-prototype/<slug>-prototype.html`.
  Build every screen, drawer, modal, tab, state and interaction it shows, in its layout, with its components, the
  client's Orbit ES theme (colours, logo, type) and its navigation. Reproduce it pixel for pixel; never invent a
  component it does not have. Its numbers and texts are the values the seeded objects must produce, never literals
  to copy into the code (build rule 1); its AI conversations are examples of what the real agent should do, never a
  script (build rule 2).
- **Seed data:** `<workspace>/01-prototype/data-pack.json` — the same cast, the same "today", the same numbers on
  every page, loaded as records into the data objects (never into page code). Images: the local files the prototype uses (`01-prototype/build/`), attached through the app's own file
  fields.
- **Builder terms, word for word:** "Build the app and every page as a text-to-code app: task kinds `code-app` and
  `code-publish`, owned by `code-app-agent` with `code-builder` tools. Never use task kinds `app`, `page-layout`,
  `page-bind` or `publish`, never `app-agent`, never the no-code config builder (`application-builder`)."
- **Models:** the model UnifyApps Headless recommends for each agent and LLM task; if it recommends none, the most
  appropriate one it can select. If a step fails on credits or quota, stop that step and report it; the person
  chooses the replacement.
- **Questions:** Zen's planning questions and its plan approval go to the person; after the plan is approved, this
  session answers every question, so keep going.

**Browser fallback.** When UnifyApps Headless cannot build a platform asset (data object and seed records,
connection, workflow, agent, data source, context graph item, governance control), run platform-master job
**3 · Fallback** for it while the other tasks keep running (write **M4b** for each asset it builds). For its sign-in, remove the autopilot flag and ask the
person to sign in in the browser it opens; a connection that needs credentials is created by the person. A page or
other UI it cannot build stays with UnifyApps Headless and is shown at G3.

**Test everything, fix, then publish.** When the build reports complete, do not publish yet. UnifyApps Headless tests
the whole app with its own tools (`ua:app-verify`, `ua:app-test-author`), independent checks in parallel:
1. every page against its prototype screen: loads with seed data, every button, tab, filter and link works, every
   form submits twice without error;
2. every automation by its real trigger, with the records and statuses it should change;
3. every agent with the BRD's example prompts, opened from its one entry point, in its drawer;
4. the hero journey end to end as the demo will run; visual acceptance at 1280×800 (no horizontal scroll, nothing
   clipped, ratios as percentages); every BRD feature has a place on screen;
5. the build rules (`references/build-instructions.md`): change one seeded record and every tile, chart, count and
   list that depends on it changes; every on-screen AI journey (2a) opens a real agent in the Copilot component with
   agent id and session id in the URL, keeps the conversation on reload and answers a reworded question about another
   record; every automation run on a seeded record outside the demo journey does its job, its AI step (2b) returns a
   new result for that record, and where it uses Invoke AI Agent the agent's session opens from the record.
Failures go back as direct changes through `ua-change`, independent fixes in parallel, then re-test; at most 3 fix
rounds per item. Write `04-build/test-report.md` (one row per page, automation, agent and journey step; still-failing
items with the reason).

**2b · AI PM build walk.** Get the app's **preview link** (opens the app directly with its seed data) into
`state.json` → `app.preview_url`. Write `04-build/routes.json` from the BRD's screens in nav order
(`[{"name","route","persona","tabs","open"}]`, routes relative to the preview link, no leading `/`). Check the Orbit
session (`node "$R/orbit_signin.mjs" --check`; if expired, remove the autopilot flag and have the person sign in with
`node "$R/orbit_signin.mjs"`). Review: `stage: build`, artifacts `[<preview_url>, 04-build/test-report.md,
04-build/routes.json]`, upstream `01-prototype/brd.md` and `01-prototype/<slug>-prototype.html`. Findings go to
UnifyApps Headless as numbered fix lines through `ua-change` ("Fix exactly these, nothing else: F1 …"), then the walk
again (round 2, then the round-3 ruling). If the walk cannot run at all (`tool_failure`), tell the person the build
was not reviewed and why, and wait.

**Publish.** Have UnifyApps Headless publish on Orbit UAT and report the published URL and the preview link. Write
`04-build/build-summary.md`: app name, preview link, published URL, solution id, Zen plan id and preview path, the task
table, the platform section (pointers, plan-review adjustments, fallback assets), the test counts (passed / fixed /
still failing) and anything not built. Write the "App build · <n> tasks" Observability row (`unifyapps-headless`,
from the plan's start to publish), then **M1 · G3** (the app document with the preview link, `solution_id`; with
notification).

**G3 · Build.** Show the build summary, the test summary and anything still failing, the AI PM gate summary
and the walk's screenshots (`reviews/build-walk-<n>/shots/`), and ask the person to open the app and verify it.
Ask: **Approve the app and make the collaterals** / **Request changes** (→ 2c, then G3 again). Records the person
creates while verifying are kept.

## 2c · Changes after the build

Every change asked once the app exists (at G3, during collaterals, or after the run):
1. Log it verbatim; `lessons.py capture <workspace> build "<their words>"`. If unclear, the change-clarity check
   (as at the gate) first.
2. **Triage** with the AI PM (resolve, `stage: build`, "Triage this change request", options `small` / `big` /
   `very-big`, lens `change-triage`, artifacts: the prototype, `build-summary.md` and their words). Save to
   `04-build/changes/CR-<n>.triage.yaml`; tell the person the tier and the pages in one line.
3. **Small** → numbered fix lines to UnifyApps Headless through `ua-change`, then step 5.
4. **Big or very big → the prototype first; the app is untouched until the person approves.** Update only the
   affected screens of the prototype with `poc-solution-to-prototype` ("When the person gives feedback later"), keep
   the approved version as `01-prototype/_previous/v<N>/`, run its final check on what changed, and show the person
   the changed screens before and after. AskUserQuestion: **Approve the prototype change and update the app** /
   **Change it again** / **Drop this change** (restore `_previous/v<N>`). On approval: big → fix lines limited to
   those pages through `ua-change`; very big → a scoped `/ua:plan` on the existing solution, limited to the affected
   pages and objects, with the Zen planning window, platform-master plan review and builder check as above. Every fix
   request and scoped plan carries the build rules (`references/build-instructions.md`).
5. Re-test what was touched (same rules, at most 3 fix rounds), rows added to `test-report.md`, the AI PM walk again,
   publish, update `build-summary.md` (a "Changes" section: CR-<n>, tier, pages), write **M5** (a new app version,
   closing the iteration; an updated prototype first gets its own version as orbit-writeback M5 "Prototype updated for
   a change after the build" says), and gate again. App versions made after G3 was approved are posted as approved app
   versions (orbit-writeback M5, G3).

## 3 · Collaterals

- **Three collaterals:** the demo script (PDF), the demo video (with subtitles) and the deck (.pptx). The person may
  ask to skip one or two (`stages.collaterals.skip`, with their words); at least one is always made.
- **Tools first:** on a Mac, the `poc-collateral-setup` doctor; if it is not all `ok`, run its install now and wait.
- Create the autopilot flag. Call `poc-collateral-studio`, working in `<workspace>/05-collaterals/`, and supply:
  - the app's **preview link** (`state.json` → `app.preview_url`) as every persona's `url` and `public_url`, never
    the published Matrix URL;
  - `01-prototype/brd.md` (problem, personas, hero journey, the demo talk track) and `raw-asks.md` (the "today"
    pain in the client's words) as the truth; the prototype as the reference for the story's screens;
  - the template bundled with the skill (`assets/UnifyApps_template.pptx`), always;
  - `04-build/build-summary.md` as the source of the deck's technical blueprint (every automation and agent as built).
- **Login:** copy `~/.local/poc-studio/auth/orbit.json` to the collateral folder's `auth/<persona>.json` for each
  persona (`orbit_signin.mjs --check` first); only if it expired, remove the autopilot flag and have the person sign
  in through the skill's sign-in browser. Never type a password.
- **The video goes to Google Drive** at G4 (orbit-writeback "Uploading the video"): the shared drive `POC Studio
  Video Library`, or the fallback route; never through `upload_public_file`.
- Review: `stage: collaterals`, artifacts = everything in `out/` plus `blueprint.json` and `build/blueprint/`,
  upstream `04-build/build-summary.md` and `01-prototype/brd.md`.
- **G4 · Collaterals.** Send the script PDF, the deck and the video in the chat with their paths, plus the AI PM gate
  summary. Ask: **Approve and finish** / **Request changes** (M3, phase deliver; app changes go through 2c). On
  approval: the **Reconcile check** (G1–G3 must show approved in Orbit), then **M1 · G4** (script PDF and deck
  uploaded, the video to Google Drive, `demo_ready`), **M2c** for G4 and every gate-feedback payload still pending,
  the "Orchestrator · end" Observability row, the pending rows and the check against Orbit. Then mark the run done,
  delete the autopilot, zen-planning, waiting and observability flags, and give the person the final list —
  prototype, BRD, app links (preview and published), the three collaterals with the video's Drive link — with their
  paths, ending with the Observability report line (`skill_run_row.py report`).

## Rules for the whole run

- **Everything is saved in the workspace, shown in the chat, and mirrored to Orbit at each gate.** No stage output
  lives only in the chat.
- **Read only** in the person's Slack, Gmail, Drive and Calendar; the only writes outside the folder are the ones under
  "Orbit write-back at each gate". Never delete anything you did not create.
- **When the run is blocked or stopped** (a sign-in, a missing tool or input): write **M6** and the
  "Orchestrator · stopped" Observability row.
- **Dummy data.** The app's seed data and the collaterals use the data pack's made-up values, never real customer
  records.
- **A model runs out of credits or quota:** stop that step only, list the models that work, the person chooses,
  UnifyApps Headless switches, re-run that step. A plain rate limit is retried twice first.
- **Build rules** (`<plugin root>/references/build-instructions.md`) go to UnifyApps Headless with every build, re-plan
  and fix request; only the person can make an exception, for the item they name.
- **Quality rules** (`<plugin root>/references/anti-slop.md`) win over any "make it impressive" instruction; name the
  file in every stage call.
- **Internal records stay internal:** nothing from `state.json`, `context-log.md` or `reviews/` goes into a client file.
- Keep the task list current and say one short line when each stage finishes; no running commentary. Messages give
  the answer first, in short sentences.
