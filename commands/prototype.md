---
description: Run a POC with the POC Prototype pipeline — client asks from Slack, Gmail, Drive and meetings → G1 BRD → G2 HTML prototype → G3 UnifyApps Headless build → G4 collaterals, every gate written back to Orbit
argument-hint: <Client> | <Use case> | <POC ID>
---

Start (or resume) a POC with the **POC Prototype** pipeline: **$ARGUMENTS**

The arguments are `<Client> | <Use case> | <POC ID>`, the same three parts as the **Copy build command** button
on the POC's page in POC Build Loop (it copies `/poc-studio:start <Client> | <Use case> | <POC ID>`: paste
it and change `start` to `prototype`), e.g. `/poc-studio:prototype Acme Foods | Order exceptions | POC-acme-20261210`.
**The POC ID is mandatory** (it must exist in Orbit · POC Studio): if it is missing, ask once and wait.

Where the client's asks live is **not** an argument: the run asks for it as its first question (prototype-orchestrator
Setup, "Where the asks live"), with the choice to give specific Slack threads, email threads, meetings or files, or to
search everything connected (Slack, Gmail, Drive, meeting notes) for this client and use case. If anything is typed
after the POC ID, use it as the answer to that question and do not ask it.

## Step 0 — make sure this is the latest POC Studio (always first)

This command was loaded from **POC Studio v1.53.1**. Before anything else, run this check with the Bash tool:

```bash
LOADED="1.53.1"
python3 - "$LOADED" <<'PY'
import json, subprocess, sys, urllib.request
loaded = sys.argv[1]
url = "https://raw.githubusercontent.com/shubhankargarg-lang/poc-studio/main/.claude-plugin/plugin.json"
try:
    latest = json.load(urllib.request.urlopen(url, timeout=10))["version"]
except Exception as e:
    print(f"UPDATE_CHECK_FAILED {e}"); sys.exit(0)
v = lambda s: tuple(int(x) for x in s.split("."))
if v(latest) <= v(loaded):
    print(f"UP_TO_DATE {loaded}"); sys.exit(0)
def run(*cmd):
    r = subprocess.run(cmd, capture_output=True, text=True)
    print("$", " ".join(cmd)); print((r.stdout + r.stderr).strip()); return r.returncode
ok = run("claude", "plugin", "marketplace", "update", "unifyapps-poc") == 0
for scope in ("user", "project", "local"):
    if ok and run("claude", "plugin", "update", "poc-studio@unifyapps-poc", "-s", scope) == 0:
        print(f"UPDATED {loaded} -> {latest}"); sys.exit(0)
print(f"UPDATE_FAILED {loaded} -> {latest}")
PY
```

Then act on the last line it printed:

- **`UP_TO_DATE`** → carry on with the run below.
- **`UPDATED <old> -> <new>`** → the new version is on disk, but this session is still running the old one, and only
  the person can switch it. **Stop here and do not start the pipeline.** Tell the person, in two lines:
  "POC Studio was updated from <old> to <new>. Type `/reload-plugins`, then run the same command again:
  `/poc-studio:prototype $ARGUMENTS`".
- **`UPDATE_FAILED` or `UPDATE_CHECK_FAILED`** (the update could not run, or GitHub could not be reached, for example
  an SSL error) → **stop here; do not continue on this version.** Tell the person, in these words, then wait:
  "POC Studio could not update itself. Please reinstall it (2 minutes):
  1. Type `/plugin` and press Enter.
  2. Click the **+** (Add) button at the top right.
  3. Choose **Manage marketplaces**.
  4. Next to **unifyapps-poc**, click **Remove marketplace**.
  5. Click **Add marketplace** and enter `shubhankargarg-lang/poc-studio`.
  6. Find **POC Studio** and click **Add to computer**.
  7. Open a **new chat** and run: `/poc-studio:prototype $ARGUMENTS`"
  Only if the person says they have already done these steps and the check still fails, carry on, and say in one
  line which version you are continuing on.

## Step 1 — run the pipeline

Load the `prototype-orchestrator` skill (Skill tool: `poc-studio:prototype-orchestrator`) and follow it from
**0 · Setup**, with the arguments above. If a POC Prototype workspace for this client and use case already exists, it
resumes from there.

The pipeline: the asks from Slack, Gmail, Drive and meeting notes → problem (**Gate A**) → solution (**Gate B**) →
BRD → **G1 BRD** → first journey (**Gate C**) → HTML prototype → **G2 HTML** → build with UnifyApps Headless (Nebula)
→ **G3 Build** → demo script, demo video and deck → **G4 Collaterals**. Gates A, B and C are asked in the chat; G1–G4
are written back to Orbit like every POC Studio gate (the BRD shows under Understand, the prototype under Plan), with
Observability rows, gate feedback, and the video on the `POC Studio Video Library` shared drive.
