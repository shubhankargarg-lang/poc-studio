---
name: asset-run
description: Makes ONE POC Studio asset on its own — a BRD, an HTML prototype, an app, or the collaterals (demo script, deck, video; any of them) — without a POC and without running the other stages. Collects that asset's prerequisites in the chat first, then runs the pipeline's own stage (poc-solution-to-prototype for the BRD and the prototype, UnifyApps Headless for the app, poc-collateral-studio for the collaterals), checks it, writes it to Orbit as a one-off document (a new version every time), shows it in the chat and asks for approval. Loaded by the /poc-studio:brd, html, app and collaterals commands; not for the full pipeline (/poc-studio:start).
---

# One asset, end to end (`asset-run`)

A command (`/poc-studio:<asset>`) has already run its update check and names the asset. You make that one asset with
the plugin's existing parts — the stage skill, the AI PM, the autopilot hooks and orbit-writeback — and nothing else.
The full pipeline (`/poc-studio:start`, `poc-orchestrator`) is not involved and is never changed by a one-off run.

| Asset | Command | How it is made | Checked by | Orbit `type` (one row each) | Output folder |
|---|---|---|---|---|---|
| `brd` | `/poc-studio:brd` | `poc-solution-to-prototype` Phases 0–6 (orchestrator § 1a) | the skill's own step checklists; its **Gates A and B go to the person** | `brd` | `01-prototype/` |
| `html` | `/poc-studio:html` | `poc-solution-to-prototype` Phase 7 (orchestrator § 1b) | the skill's review loop and its independent final check (a separate agent); its theme re-check (only if not approved at Gate B or changed) and **Gate C go to the person** | `prototype` | `01-prototype/` |
| `app` | `/poc-studio:app` | `ua:setup`, `platform-master`, `ua:plan` (Zen) — orchestrator § 2 | the AI PM build walk (§ 2b) | `app` | `04-build/one-off/` |
| `collaterals` | `/poc-studio:collaterals` | `poc-collateral-studio` — orchestrator § 3 | the AI PM (`collaterals`) | `demo_script`, `deck`, `video` (the ones chosen) | `05-collaterals/` |

Load every skill with the Skill tool by its plugin name (`poc-studio:<skill>`). `R` below is the AI PM's scripts folder:
`R=$(dirname "$(find ~/.claude/plugins -path '*/poc-studio/*' -path '*ai-pm/scripts/lessons.py' | sort -V | tail -1)")`.
On a Mac, every Bash command that runs `python3`, `node`, `ffmpeg`, `soffice` or `pandoc` starts with
`source ~/.local/poc-collateral/env.sh && ` once that file exists.

## 1 · Prerequisites (in the chat, before anything runs)

A one-off run **asks for what it is missing before the stage starts.** Only once every required prerequisite is in
hand does the stage run.

**First, the run flags** (absolute paths under `${CLAUDE_PROJECT_DIR:-<cwd>}/.poc-studio/`):
- Create **`one-off`** (holding the asset name). While it exists, the nudge hook posts nothing to any POC's Slack thread
  (a one-off asset never posts to a POC). Remove it when the run ends — after § 6, or whenever the run stops.
- A leftover **`autopilot`**, **`zen-planning`** or **`sonic`** flag would block or misroute the questions below. Read
  the workspace path in it: if that workspace's `state.json` has a pipeline stage `running` or `awaiting_approval` (a
  pipeline may be running in another session in this folder), do not remove it — tell the person in one line and
  stop. Otherwise it is left from an interrupted run: remove it.

**Parse the arguments** (`<Client> | <Use case> [| <POC ID>]`; collaterals may add the app's preview link and the
collaterals choice). Quotes around a value are dropped. A trailing value that looks like `POC-<…>-<8 digits>` is the
POC ID. Words such as "deck only" or "script and video" are the **collaterals choice**. Anything unclear is asked in
the one question below.

**Collect each prerequisite in this order, and stop at the first source that has it:**
1. The command arguments.
2. An existing workspace for this client and use case (`<cwd>/<client-slug>/<usecase-slug>/`): `01-prototype/brd.md`
   (or the BRD `.docx`), `01-prototype/<slug>-prototype.html`, `state.json` → `app.preview_url`, earlier one-off
   outputs in `state.json` → `standalone.runs` (status `done` only). In a chain (§ 6, "Approve and make <next asset>"),
   the asset just approved is used without an offer. Otherwise offer what you find in one line ("Found the BRD from
   10 Dec — use it?"), the newest first.
3. Otherwise ask the person: **one** AskUserQuestion call (up to four questions) that lists everything still missing.
   Accept a local file path, a file dropped into the chat, a Slack or Drive link (read through that connector;
   download the file into `<workspace>/_inputs/`), or pasted text (saved as a `.md` file in `<workspace>/_inputs/`).

Never ask for a password or a token. Sign-ins are done by the person, in the window the step opens.

**Per asset** (Required must be in hand before step 2; Optional is asked once, in the same question):

| Asset | Required | Optional | When something required is missing |
|---|---|---|---|
| brd | Client name · Use case · **where the client's asks live**: asked as the orchestrator's Setup 2b question (specific Slack threads or channels, email threads, meeting notes or files, or **search everything connected**, with the search results shown for a yes before anything is read in full); pasted notes or attached files count | Client website | Nothing to read and no connector connected: ask the person to paste or attach what they have |
| html | Client name · Use case · **a BRD** (`01-prototype/brd.md` from this workspace or an earlier `/poc-studio:brd`, or an attached `.md`, `.docx` or PDF) | Client website and logo file · a reference demo or video at the level expected | Offer "Run `/poc-studio:brd` first" or "Attach a BRD" |
| app | Client name · Use case · **a BRD** · the UnifyApps Headless plugin (`ua`) installed and this folder set up on `orbit.uat.unifyapps.com` (`/ua:setup`) · the collateral tools (Playwright, for the AI PM's build walk) and a valid Orbit sign-in · not a folder whose UnifyApps Headless setup belongs to a pipeline run (below) | **the approved HTML prototype** (strongly recommended: it is the build's visual and behavioural source of truth; without it, say the build follows the BRD alone with UnifyApps Headless's default look, and offer `/poc-studio:html` first) | Plugin or setup missing: tell the person what to install or run, then check again |
| collaterals | Client name · Use case · **which collaterals** (always asked, below) · **the app's preview link** (Preview link rule) · Orbit sign-in valid · the collateral tools for the ones chosen | a BRD (strongly recommended: it drives the story and personas) · the HTML prototype · the audience: business, technical or mixed | Ask |

**Collaterals — which ones (always asked).** Unless the command already says which, ask it as a multi-select question
— "Which collaterals should I create?" with **Demo script (PDF)**, **Deck (PPT)** and **Demo video (with subtitles)**
— in the same AskUserQuestion call as anything else missing. Record the choice in the run (`"collaterals": [...]`).

**A BRD that did not come from `/poc-studio:brd`** (attached for `html` or `app`): save it as `01-prototype/brd.md`
(convert a `.docx` or PDF with `pandoc` / `pdftotext`), and keep the original in `_inputs/`. For `html`, the prototype
skill then builds the data pack, glossary and decision log it needs from the BRD (its Phases 5–6 working files) before
Phase 7, and says in one line which it had to derive. A BRD with no function table or nav derivation table (any BRD
made before v1.57.0, or one written elsewhere) gets both written from it first (steps 13 and 16), so every `nav` item
carries its `function` and `personas`: the skill's `build.py` stops without them.

**Tools, then sign-in, then the video route** (collaterals; tools and sign-in also for app; tools also for html, whose
final check takes screenshots), in this order:
- **Tools:** first remove a leftover `.poc-studio/waiting` flag. If `state.json` → `standalone.tools_checked_at` is
  less than 24 hours old, skip the doctor. Otherwise, on a Mac, run the `poc-collateral-setup` doctor (load that
  skill). If it is not all `ok`, run its install in the background, write `.poc-studio/waiting`, end the turn and wait
  for its finished notice instead of polling; then delete the flag and run the doctor once more. When all tools pass,
  save `standalone.tools_checked_at`. On Linux, check `ffmpeg`, `pdftotext`, `soffice`, `node`, `python3` and
  Playwright Chromium, and give the person the one line to paste for anything missing.
- **Orbit sign-in:** `node "$R/orbit_signin.mjs" --check`; exit 0 = valid. Otherwise run `node "$R/orbit_signin.mjs"`
  and ask the person to sign in in the window that opens (never type a password), then check again.
- **Video route** (only when the video is chosen): run orbit-writeback's **Video route check**. It never blocks the
  run; if it fails, say in one line that the video will not ship to Drive automatically, and why.

**App in a pipeline folder.** `/ua:setup` sets up the whole folder for one solution. If this folder's workspace holds a
pipeline run whose build stage is not `pending`, say so in one line and ask once: run the one-off from a separate
folder (recommended), or continue here knowing `/ua:setup` will point this folder at the one-off's solution.

**Preview link (collaterals).** Apply orbit-writeback's **Preview link rule**: a code app's
`https://orbit.uat.unifyapps.com/agent-api/preview/b/<app id>/main` or a no-code app's
`https://orbit.uat.unifyapps.com/p/0/interfaces/<app id>/preview`. A published or builder link is turned into the
preview link from the app id in it; without an id, ask for the preview link. Never record from, or save, a matrix link.

**POC ID (optional on every command).** If one is given, verify it (orbit-writeback Setup: `get_records` on
`orbit_studio_poc`, `poc_id` EQUAL). Found → the one-off row's `poc` is set. Not found → ask once to correct it or drop
it. If the check cannot run (UnifyApps Headless not installed or this folder not set up), say so in one line and ask
once: set it up and check again, or go on without the POC ID.

**Who made it (`created_by`).** Use the person running the session — their connected Slack profile name, else
`git config user.name`, else ask once. Keep their email if known. Save both in `state.json` →
`standalone.created_by` / `standalone.created_by_email` and reuse them.

**Retry earlier failed writes.** If `state.json` → `standalone.failed_writes` has entries, retry them now
(orbit-writeback, "One-off documents" → Failures) and say in one line what was written.

## 2 · Workspace and run state

1. Use the pipeline's tree: `<cwd>/<client-slug>/<usecase-slug>/` (slugs: lower case, every run of non-letters/digits
   → `-`, no `-` at the start or end). Create the folders the asset needs (`_inputs/`, `01-prototype/`, `04-build/`,
   `05-collaterals/`, `reviews/`) and `context-log.md` if it does not exist (first line: client, use case, "one-off
   runs", date).
2. **Protect what is already there.** Before the stage writes a file that already exists, copy it to
   `<folder>/_previous/<file name> <YYYYMMDD-HHMM>` (never delete). If it is an output of a pipeline run in this
   workspace (`state.json` → `stages.<stage>` not `pending`), write the one-off into `<folder>/one-off/` instead, so the
   pipeline's own file never changes.
3. Run state goes in `state.json` under **`standalone`** (create `state.json` with only this key if there is none). A
   one-off run never changes `stages`, `orbit`, `poc_id`, `app` or any gate state of a pipeline run in the same
   workspace: wherever an orchestrator section it follows says to save something in those keys, save it in this run's
   entry under `standalone.runs` instead.
   ```json
   "standalone": { "runs": [ { "asset": "brd", "started_at": "<ISO>", "status": "running | in_review | done",
       "document_id": "SA-acme__brd__invoice-matching__v2", "version": 2, "file_link": "…",
       "inputs": ["_inputs/kickoff-notes.md"], "asks_sources": { "search_all": true, "links": [] },
       "first_review": 3, "solution": "<app runs: the UnifyApps Headless solution id>",
       "collaterals": ["<collaterals runs: the ones chosen>"] } ],
     "created_by": "<name>", "created_by_email": "<email, if known>", "failed_writes": [] }
   ```
4. **Standing decisions** — append to `context-log.md` once per workspace: questions during the stage are answered by
   the AI PM, except the prototype skill's intake round, its Gates A, B (both parts) and C and its theme approval, and, in `app`,
   Zen's planning questions, its plan approval and every `CONFIRM_REQUIRED`, which are the person's; builds use
   UnifyApps Headless in Zen mode on Orbit UAT with a new solution `<Client> — <Use case>`, and model IDs follow its
   recommendation; collaterals use the bundled UnifyApps template; POC data policy — made-up seed and document values,
   so public Orbit links are approved; the person's Slack, Gmail, Drive and Calendar are read-only, and the only
   writes outside the folder are this one-off's Orbit row(s) and, for a video, the file copied into the `POC Studio
   Video Library` shared drive.
5. **AI PM setup** (app and collaterals): `python3 "$R/lessons.py" init`, and `pip install pyyaml` if
   `python3 -c "import yaml"` fails. `owner_profile` for review requests = `created_by_email` in lower case.

**Observability log.** When the command starts, make this run's `observability.run_group` (`"GRP-" + Date.now()`; a
chain from "Approve and make <next asset>" keeps the same group) and write it into the run flag
`.poc-studio/observability` (removed with the `one-off` flag when the run ends). Right after each skill run returns
(the stage skill and each re-run of it, each AI PM review round, each platform-master job, the build), write its one
row: orbit-writeback **Moment 7**, with `origin: one_off`, **no `poc` key**, `gate: none`, `triggered_by: command` (or
`iteration` for a re-run after changes). The prototype skill's row is labelled "BRD v<N>" (brd) or "Prototype v<N>"
(html). Every builder call takes `--ledger` with the run flag's folder. A failed write never holds the run; at the
approval, write one `poc-orchestrator` row "Run overhead", run the check against Orbit and end the closing message with
the `skill_run_row.py report` line. Before every re-run done inline run `session_log.py mark-start <skill>`.

## 3 · Make the asset

For **app** and **collaterals**, create the autopilot flag now (absolute path; record it in the run entry): questions
go to the AI PM (`ai-pm` agent, resolve mode), and the hooks enforce it. For **brd** and **html**, no autopilot flag:
the prototype skill asks its own intake round, Gates A, B (both parts) and C and theme approval in the chat, as the orchestrator's
"Stage 1: the skill's own gates" says.

Call the stage **exactly as the orchestrator's section does — same arguments, same output paths, same rules — with
these differences only**, and **skip every Orbit moment those sections name** (M1–M6, M4a, M4b, Reconcile, the G4
upload): a one-off writes only its own row, in § 5.

- **brd** — orchestrator § 1a: `poc-solution-to-prototype` with the client, the use case, the sources chosen in § 1
  (the confirmed search results or the links), output `<workspace>/01-prototype/`. It runs Phases 0–6 (intake, the
  sources read in full into `raw-asks.md`, problem, **Gate A**, solution and structure, **Gate B**, data and behaviour,
  the BRD) and stops there. Make the BRD `.docx` (`brd.md` + `glossary.md` + `decision-log.md`) in `01-prototype/`.
- **html** — orchestrator § 1b: `poc-solution-to-prototype` from Phase 7 on the BRD collected: the client's theme (the
  person approves it here when no Gate B approved it), the hero journey, **Gate C**, the rest of the screens, the review loop and the independent final
  check until it is clean. Save `01-prototype/<slug>-prototype.html`.
- **app** — orchestrator § 2 as written, writing its files in `04-build/one-off/`: `/ua:setup`; `platform-master`
  pointers (output folder `04-build/one-off/`); `/ua:plan` in Zen inside the Zen planning window (the person answers
  Zen's questions and approves the plan, which platform-master reviewed first); the builder check; the parallel build;
  UnifyApps Headless's own tests; the browser fallback for any platform asset it cannot build; the **§ 2b AI PM build
  walk**; publish.
  - **The build request** is § 2's, with the BRD collected as the build plan and, when collected, the prototype HTML as
    the visual and behavioural source of truth and `01-prototype/data-pack.json` as the seed data. Without a
    prototype, leave those items out and tell UnifyApps Headless to use its default look. The **build rules**
    (`<skill-base-dir>/../../references/build-instructions.md`, word for word) are always in the request, with or
    without a prototype, and in every later `ua-change` fix.
  - **Solution:** the first run of this command for this client and use case creates a **new** solution
    `<Client> — <Use case>` and records its id in the run entry (`solution`). A later run, or a change request, reuses
    it and makes changes through `ua-change` — never a second solution.
  - Finish with the app's **preview link** (Preview link rule) in `04-build/one-off/build-summary.md` and the run
    entry's `file_link` — never in `state.json` → `app`. `CONFIRM_REQUIRED` stays the person's.
- **collaterals** — orchestrator § 3 with: the preview link from § 1 as every persona's `url` and `public_url`; the BRD
  and `raw-asks.md` if collected (else the skill builds its story from the app and says so in the brief); the bundled
  template; the audience if given; for the deck's technical blueprint, `04-build/build-summary.md` or
  `04-build/one-off/build-summary.md` when the folder has one, otherwise the automations and agents read from the
  app's solution. **Build only the collaterals chosen**: skip the deck phases, the script PDF render or the recording
  as they are not chosen (the narration script is still written for a video). The Orbit session from § 1 is copied to
  the collateral folder's `auth/<persona>.json` for each persona.

Update the run's `status` to `in_review` when the asset exists.

## 4 · The check

- **brd, html:** the prototype skill's own checks are the check (brd: every step checklist ticked or the gap written
  down as an open question; html: the review-loop scores, the final check's clean result from its separate
  agent, `CraftCheck` with 0 fails on every screen and the headless audit (`node scripts/headless_audit.mjs build/app`)
  with 0 errors). Record the result in the run entry; there is no AI PM review.
- **app, collaterals:** the AI PM, as the orchestrator's "Calling the AI PM" does: the `ai-pm` agent, a request YAML
  in `<workspace>/reviews/<stage>-review-<n>.request.yaml`, `<n>` never reused (the highest number already in
  `reviews/` for that stage plus one; record this run's first `<n>` as `first_review`). `work_id` = the POC ID if
  given, else `SA-<client-slug>__<usecase-slug>`; `stage` `build` or `collaterals`; `upstream` = the BRD and the
  prototype (app), or the BRD, the app and the build summary (collaterals); for collaterals,
  `known: ["collaterals chosen: <list>; the others were not requested and are not missing"]`. Handle the verdict
  exactly as the orchestrator's table does (at most 2 fix rounds, the round-3 ruling, ASK_HUMAN).

## 5 · Write to Orbit, then show it in the chat

1. **Write first**, with status `in_review`: load `orbit-writeback` and follow **"One-off documents"** — the version
   lookup in Orbit, the upload (public URL; the prototype as `text/html`, written as `type prototype`, never
   `design_system`, its earlier versions of either type superseded; for the video, "Video to Google Drive" with
   the file name `SA - <Client> - <Use case> - Demo video v<N>.mp4`), the row, earlier versions `superseded`, the
   read-back. Collaterals: one row per collateral delivered, in one call. Record `document_id`, `version` and
   `file_link` in the run. A failed write never stops the asset.
2. **Remove the autopilot flag**, then show the person, in this order: the local file path(s) (send the BRD `.docx`
   and the prototype `.html` in the chat); the Orbit file link(s); the app row(s):
   `https://poc-build-loop-orbit.tensor-uat.unifyapps.com/assets/<type-slug>`; the check from § 4 (for app and
   collaterals the AI PM gate summary: `python3 "$R/lessons.py" gate <workspace> <stage> --since <first_review>`);
   any open assumptions.
3. Ask with AskUserQuestion. When the asset has a **next asset**, three options, in this order: **Approve and make
   <next asset>** / **Approve** / **Request changes** (they type the changes in "Other"). For collaterals only
   **Approve** / **Request changes**.

   | This asset | Next asset (its command) |
   |---|---|
   | brd | HTML prototype (`html`) |
   | html | App (`app`) |
   | app | Collaterals (`collaterals`) |
   | collaterals | — |

## 6 · The decision

- **Approve** → orbit-writeback "One-off documents" → The decision: the row's (or rows') `status` → `approved`, read
  back. For app and collaterals, `python3 "$R/lessons.py" record <workspace> <stage> approved --since <first_review>
  --work <document_id prefix>`. Run status `done`. Log it in `context-log.md`. Remove the `one-off` flag. Tell the
  person in one line that the asset is approved, with its Orbit link. The run ends here.
- **Approve and make <next asset>** → everything **Approve** does, then run the next asset as its own one-off, exactly
  as if its command had been typed with the same arguments (`<Client> | <Use case> [| <POC ID>]`; collaterals add the
  app's preview link): skip its Step 0 and start at `asset-run` § 1 for that asset. The asset just approved is its
  input without asking (the BRD for the prototype, the BRD and prototype for the app, the app's preview link for the
  collaterals). It stays a one-off with its own Orbit row; **it never starts, joins or moves a POC run** — the full
  loop is only ever `/poc-studio:start`.
- **Request changes** → log their words verbatim in `context-log.md`. If they are vague or can be read two ways, ask
  the AI PM in resolve mode ("Is this change request clear?", lens `change-clarity`) and, on `ASK_HUMAN`, ask its 1–3
  questions in one AskUserQuestion call. Then rework only what they asked: **brd, html** through the prototype skill's
  "When the person gives feedback later" (decision log first, then the BRD or the screens, then its final check
  again); **app** through the orchestrator's **2c · Changes after the build** on the recorded solution (small →
  `ua-change`; big or very big → the prototype's affected screens first, shown to the person, when this folder has a
  prototype); **collaterals** by re-running only what changed. Check again (§ 4), write the **new version** (§ 5, which
  makes v(N+1) and supersedes the older one) and ask again.

## Quality rules for the run

- **Quality rules win.** The shared writing rules (`<skill-base-dir>/../../references/anti-slop.md`) win over any
  "make it impressive" instruction; the stage call names that file's path.
- **Messages to the person** give the answer first, in sentences under 25 words, and end on the decision being asked.

## Never

- Change the full pipeline's state, files or Orbit rows: no Activity, Iteration or POC update, no `slack_notification`
  (the Observability rows of Moment 7 are the one exception: one-off skill runs are logged, without a `poc`).
- Write a matrix link to Orbit or record from one.
- Delete a file or an Orbit row (earlier versions become `superseded`; earlier files go to `_previous/`).
- Type a password, or answer a `CONFIRM_REQUIRED` or one of the prototype skill's gates for the person.
- Start the stage before its required prerequisites are in hand.
- Turn a chain of one-off assets into a POC run, or offer to (the full loop starts only with `/poc-studio:start`).
