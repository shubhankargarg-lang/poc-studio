# POC Studio

A Claude Code plugin that runs a UnifyApps POC end to end for one client:

**The client's asks (Slack, Gmail, Drive, meeting notes) → BRD → HTML prototype → UnifyApps Headless build → Collaterals**

Four approval gates — **G1 BRD · G2 HTML prototype · G3 Build · G4 Collaterals** — each written back to Orbit · POC
Studio. The BRD and the prototype are made by one skill (`poc-solution-to-prototype`), which also asks you three
checks along the way: **Gate A** (the problem), **Gate B** (the solution) and **Gate C** (the first journey). An
**AI PM** answers the build's and the collaterals' questions and reviews both, so between gates you are asked only for
those checks, Zen's build plan, sign-ins and confirmations.

> **POC Studio 1.54 changed the flow.** The earlier Requirement Gathering → Connector discovery → Scoping →
> Wireframes → Design System flow, and its `/requirements`, `/wireframes` and `/design` commands, are no longer in this
> plugin. They live on unchanged in the testing copy `shubhankargarg-lang/poc-studio-uat` (`/poc-studio-uat:start`),
> which can also resume POCs started on 1.53 or earlier.

## Install

In Claude Code:

```
/plugin marketplace add shubhankargarg-lang/poc-studio
/plugin install poc-studio@unifyapps-poc
```

On Claude Code 2.1.275 or later, one line also works:

```
/plugin install poc-studio --marketplace shubhankargarg-lang/poc-studio
```

**Staying on the latest version:** every `/poc-studio:start` first checks GitHub for a newer release. If one exists it
updates the plugin and asks you to type `/reload-plugins` and run the same command again, so every POC runs on the
latest version. To also get updates in the background, turn on auto-update once: `/plugin` → **Marketplaces** →
`unifyapps-poc` → **Enable auto-update**. If the update check cannot run (for example an SSL error), the command stops and shows the reinstall steps: `/plugin` → **+** (top right) → **Manage marketplaces** → **Remove marketplace** (`unifyapps-poc`) → **Add marketplace** (`shubhankargarg-lang/poc-studio`) → **POC Studio** → **Add to computer**, then a new chat. Manual update at any time:
`/plugin marketplace update unifyapps-poc`, `/plugin update poc-studio@unifyapps-poc`, then `/reload-plugins`.

## Releasing a change (maintainers)

The update check compares versions, so **every change pushed to `main` needs a new version number**. Use:

```
scripts/release.sh 1.4.0 "what changed"
```

It bumps the version in `.claude-plugin/plugin.json`, `.claude-plugin/marketplace.json` and `commands/start.md`,
then commits and pushes to `main`.

Requires the **UnifyApps Headless** plugin (`/ua:setup` on `orbit.uat.unifyapps.com`: the build and the Orbit write-back use it).
Connect **Slack**, **Gmail** and **Google Drive** (and Granola if you use it) so the run can find the client's asks. Drive also hosts the demo video (always,
whatever its size), so it opens straight from Orbit.

### Collateral tools (Mac)

The first run installs every tool the collaterals need, once per Mac, in the background: about 1 GB into
`~/.local/poc-collateral`, no admin password and no Homebrew. Every later POC reuses it, so the collateral stage
starts in seconds. To check it any time: `bash ~/.local/poc-collateral/doctor.sh` (every line should read `ok`).

### Demo video on Google Drive

Every demo video goes to one company **shared drive, `POC Studio Video Library`**, which everyone at UnifyApps already
belongs to (`allemployees@unifyapps.com`), so every video opens for anyone in the company and you do not create or
share any folder yourself. The video goes through **Google Drive for desktop**: the plugin copies it into the shared
drive's local folder (Finder → Google Drive → Shared drives → POC Studio Video Library), the Drive app uploads it, and
the Drive connector finds it and puts its link in Orbit. Setup checks this at the start and flags it if it will not
work. To pass the check:

1. Install Google Drive for desktop and sign in with your company Google account. It must be running (it sits in the
   menu bar; it does not need a window open). Check that **Shared drives → POC Studio Video Library** shows in Finder.
2. Sign the **Google Drive connector** in Claude in to the **same** account.
3. Approve the two one-time prompts the first time: Claude Code's "write outside this folder" and macOS's "access
   files on Google Drive". To skip Claude Code's prompt in future, add the Drive folder to your Claude Code settings
   (`~/.claude/settings.json`):
   ```json
   { "permissions": { "additionalDirectories": ["~/Library/CloudStorage"] } }
   ```

If the shared drive is not available, the run falls back to your own `My Drive/POC Studio` folder (the old route,
which needs that folder shared with UnifyApps once). If neither works, the run still goes ahead; at the end you are
asked to drop the video into the shared drive.

## Use

Open Claude Code in the folder where the POC files should live. On the POC's page in POC Build Loop, click **Copy build
command** and paste it:

```
/poc-studio:start <Client> | <Use case> | <POC ID>
```

For example `/poc-studio:start Acme Foods | Order exceptions | POC-acme-20261210`. (`/poc-studio:prototype` does the
same.) **The POC ID is required** and must exist in Orbit (`orbit_studio_poc`); the run stops and asks you to check it
if it is not found.

The **first question** asks where the client's asks are: specific Slack threads or channels, email threads, meeting
notes or files, or **search everything connected** for the client and use case (you see what was found and say yes
before anything is read in full). Then:

| # | Stage | Skill | You are asked | Output (in `<client-slug>/<usecase-slug>/`) | Orbit |
|---|---|---|---|---|---|
| 0 | Setup: connectors, UnifyApps Headless, collateral tools in the background, POC ID check, video route, Observability | `poc-orchestrator` | where the asks are | `state.json`, `context-log.md` | POC set running |
| 1a | The asks read in full, the problem, the solutions, the hero journey, data and behaviour, the BRD | `poc-solution-to-prototype` (Phases 0–6) | intake round, **Gate A**, **Gate B**, then **G1 BRD** | `01-prototype/` raw-asks, glossary, decision log, `brd.md`, the BRD `.docx` | BRD under **Understand** (G1) + the sources as Inputs |
| 1b | The client's Orbit ES theme with the headless-design craft layer (archetype, Figtree, CraftCheck), the hero journey, the rest of the screens, scored review rounds, an independent final check | `poc-solution-to-prototype` (Phase 7) | theme, **Gate C**, then **G2 HTML** | `01-prototype/<slug>-prototype.html` | "Prototype · HTML prototype" under **Plan** (G2) |
| 2 | Build in UnifyApps Headless on Orbit UAT: platform-master pointers, Zen plan (reviewed by platform-master), parallel text-to-code build, its own tests, the AI PM's browser walk, publish | `/ua:setup`, `platform-master`, `/ua:plan` (Zen), `ai-pm` | Zen's questions and plan, every `CONFIRM_REQUIRED`, then **G3 Build** | the app, `04-build/build-summary.md`, `test-report.md` | the app under **Build** (G3) |
| 3 | Demo script, demo video, deck (UnifyApps template, technical blueprint from the build), reviewed by the AI PM | `poc-collateral-studio`, `ai-pm` | **G4 Collaterals** | `05-collaterals/<slug>-collateral/out/` | script and deck under **Deliver** (G4), the video on the shared drive; POC demo-ready |

Run the same command again to resume: progress is kept in `<client-slug>/<usecase-slug>/state.json`. The prototype is
the build's visual and behavioural source of truth; changes after the build are triaged by the AI PM (small → fixed in
the app; big or very big → the prototype's affected screens are updated and shown to you first). In Orbit, the BRD
shows under Understand and the prototype under Plan with no UI change (documents are placed by gate).

## Make one asset

Any one asset can be made on its own, without a POC:

```
/poc-studio:brd <Client> | <Use case> [| <POC ID>]           # the asks → BRD (Gates A and B)
/poc-studio:html <Client> | <Use case> [| <POC ID>]          # a BRD → the HTML prototype (Gate C)
/poc-studio:app <Client> | <Use case> [| <POC ID>]           # BRD + prototype → the app on Orbit UAT
/poc-studio:collaterals <Client> | <Use case> [| <POC ID>]   # the app → script, video, deck (any of them)
```

Each one asks for what it is missing first, makes the asset, writes it to Orbit as a one-off document under
**Assets** (a new version every time), and asks you to approve, request changes, or **approve and make the next
asset** (BRD → HTML → app → collaterals).

## Observability

Every skill run is logged to Orbit (`orbit_studio_skill_run`), in full runs and one-off runs alike, and shows in POC
Build Loop's **Observability** view: one row per stage skill run, AI PM review round, platform-master job, build, plus a "POC started" row. Each row has the inputs, 3–6 lines of reasoning, the output and its decisions,
the verdict for reviews, timing, and tokens (measured for AI PM reviews, estimated elsewhere, never empty). Every
re-run (after an AI PM REVISE or your change request) gets its own row, and a review is never logged ahead of the run
it checked. Rows are kept in a local ledger (`.poc-studio/skill-runs/`): one that fails to save is sent again at the
next step, the log is checked against Orbit at every gate and at the end, and the run ends with one line saying every
run was saved (or which were not). Logging never blocks a run.

## Feedback

```
/poc-studio:feedback <what went well or wrong, what should change>
/poc-studio:feedback status FB-<n>
```

Files one piece of feedback as a ticket (`FB-<n>`) on POC Build Loop's Feedback page
(https://poc-build-loop-orbit.tensor-uat.unifyapps.com/feedback) and gives back its ID and link. It can be about a POC,
a one-off asset, or POC Studio in general (no POC needed). Screenshots, logs or other files given with it (up to 10,
20 MB each) are attached to the ticket. Tickets start as To be Assigned and are triaged there: assignee, priority, status (To be Assigned, Research, In-Progress, Blocked, In QA, QA Rejected, Done). `/poc-studio:feedback` checks for a newer POC Studio first and asks you to update before filing.
`status FB-<n>` shows a ticket's status, priority, assignee and latest activity from Orbit. Feedback does not move a
POC or post to Slack, and skill proposals now come from iterations (change requests at gates) only. (Plain `/feedback`
is Claude Code's own bug-report command, so use the `poc-studio:` prefix.)

## Contents

```
.claude-plugin/plugin.json, marketplace.json
commands/start.md                  /poc-studio:start (prototype.md: the same, as an alias)
commands/brd.md, html.md, app.md, collaterals.md
                                   /poc-studio:<asset> — make one asset on its own
commands/feedback.md               /poc-studio:feedback
agents/ai-pm.md                    the AI PM, run as an independent subagent
hooks/                             route stage questions to the AI PM, nudge the POC owner in Slack, log skill runs
scripts/release.sh                 bump the version everywhere, commit, push
skills/poc-orchestrator/           the pipeline: setup, the four gates, the build request, changes after the build
skills/poc-solution-to-prototype/  asks → problem → solution → BRD → HTML prototype on the client's Orbit ES theme + craft layer, finished Gate B sketches (v1.14.0)
skills/platform-master/            UnifyApps platform expert for the build: pointers, Zen question and plan review, browser fallback
skills/poc-collateral-studio/      demo script, video, deck (+ assets/UnifyApps_template.pptx); tools: poc-collateral-setup
skills/ai-pm/                      the AI PM: build walk, collaterals review, change clarity and triage, lessons
skills/orbit-writeback/            Orbit · POC Studio write-back at each gate, one-off documents, Observability, /feedback
skills/asset-run/                  one asset end to end: prerequisites, stage, check, one-off Orbit row, approval
lessons/lessons.md                 the AI PM's seed lessons
references/anti-slop.md            the shared writing rules
references/build-instructions.md    the build rules sent to UnifyApps Headless with every build and fix
```
