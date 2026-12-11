#!/usr/bin/env python3
"""Upload one run's redacted session log to Orbit with a SIGNED-IN link (never public).

usage: upload_log.py --slice <slice.json> --name "<client> - <skill> - <label> - log.jsonl" [--orbit-dir <folder>]

- Reads the slice JSON printed by `session_log.py slice` and refuses unless it says "sample_text_left": false.
- Copies the log file to $TMPDIR under the display name (".gz" kept when the slice was compressed).
- Runs `orbit agent-builder upload_file` (UnifyApps Headless's CLI) from the Orbit folder (the folder set up with
  /ua:setup; default: $CLAUDE_PROJECT_DIR, else the current folder). The link opens only for people signed in to
  orbit.uat, so no public-link confirmation is asked.
- Writes the link into the slice JSON as "link" (so `skill_run_row.py --slice` / `attach-log --slice` pick it up) and
  prints {"ok": true, "link": ...}. On any failure prints {"ok": false, "error": ...} and exits 1: build the row
  without the log and retry later (orbit-writeback Moment 7, "Retry, never drop"). Never fall back to a public upload.
"""
import json, os, shutil, subprocess, sys, tempfile

HOST = "orbit.uat.unifyapps.com"


def fail(msg):
    print(json.dumps({"ok": False, "error": msg[:400]})); sys.exit(1)


def find_url(o):
    if isinstance(o, dict):
        f = o.get("file")
        if isinstance(f, dict) and isinstance(f.get("url"), str): return f["url"]
        for k in ("url", "fileUrl", "downloadUrl"):
            if isinstance(o.get(k), str): return o[k]
        for v in o.values():
            u = find_url(v)
            if u: return u
    if isinstance(o, list):
        for v in o:
            u = find_url(v)
            if u: return u
    return None


def main(a):
    if "--slice" not in a or "--name" not in a: fail(__doc__.strip().splitlines()[2])
    sp = a[a.index("--slice") + 1]; name = a[a.index("--name") + 1]
    odir = a[a.index("--orbit-dir") + 1] if "--orbit-dir" in a else os.environ.get("CLAUDE_PROJECT_DIR") or os.getcwd()
    try: sl = json.load(open(sp))
    except Exception as e: fail(f"cannot read the slice JSON: {e}")
    if sl.get("sample_text_left") is not False: fail("the slice does not say sample_text_left: false; cut it again, never upload it")
    src, mime = sl.get("file"), sl.get("mime") or "text/plain"
    if not src or not os.path.isfile(src): fail("the slice has no log file")
    if src.endswith(".gz") and not name.endswith(".gz"): name += ".gz"
    name = name.replace("/", "-")
    tmp = os.path.join(os.environ.get("TMPDIR") or tempfile.gettempdir(), "poc-studio-logs"); os.makedirs(tmp, exist_ok=True)
    dst = os.path.join(tmp, name); shutil.copyfile(src, dst)
    if not shutil.which("orbit"): fail("the `orbit` CLI was not found: run /ua:setup on orbit.uat.unifyapps.com in this folder")
    req = json.dumps({"host": HOST, "filePath": dst, "contentType": mime})
    try:
        r = subprocess.run(["orbit", "agent-builder", "upload_file", req], cwd=odir, capture_output=True, text=True, timeout=300)
    except Exception as e: fail(f"orbit upload_file did not run: {e}")
    out = (r.stdout or "").strip()
    try: reply = json.loads(out[out.index("{"):]) if "{" in out else {}
    except Exception: reply = {}
    url = find_url(reply)
    if r.returncode != 0 or not url: fail(f"orbit upload_file failed (exit {r.returncode}): {(r.stderr or out)[-300:]}")
    link = url if url.startswith("http") else f"https://{HOST}{url if url.startswith('/') else '/' + url}"
    sl["link"] = link; sl["link_kind"] = "signed_in"
    json.dump(sl, open(sp, "w"), ensure_ascii=False)
    print(json.dumps({"ok": True, "link": link, "name": name}))


if __name__ == "__main__":
    main(sys.argv[1:])
