#!/usr/bin/env python3
"""Print an Orbit ES component's notes and working markup.

  python3 scripts/component.py Drawer            # README + preview.html
  python3 scripts/component.py Drawer --html     # markup only
  python3 scripts/component.py --list            # all component names
"""
import json, os, re, sys
C = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "assets", "orbit-base", "components")
prev = json.load(open(os.path.join(C, "previews.json")))
if len(sys.argv) < 2 or sys.argv[1] == "--list":
    print("\n".join(sorted(prev))); sys.exit(0)
name = sys.argv[1]
if name not in prev:
    m = [k for k in prev if k.lower() == name.lower()]
    if not m: sys.exit(f"No component {name}. Use --list.")
    name = m[0]
if "--html" not in sys.argv:
    cat = open(os.path.join(C, "catalog.md")).read()
    sec = re.search(r"<!-- component: %s -->\n(.*?)(?=\n---\n\n<!-- component:|\Z)" % re.escape(name), cat, re.S)
    print(sec.group(1).strip() if sec else "(no notes)"); print("\n===== preview.html =====\n")
print(prev[name])
