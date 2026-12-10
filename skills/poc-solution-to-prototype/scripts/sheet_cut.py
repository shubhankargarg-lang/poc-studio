#!/usr/bin/env python3
"""Cut the tiles of a browser contact sheet (scripts/browser_sheet.js) into image files.

Usage:
  python3 scripts/sheet_cut.py <screenshot.jpg> --layout '<JSON returned by browser_sheet.js>' --out build/app/assets
         [--credits '{"<file name>": ["<photo page URL>", "<author, licence>"], …}']

The screenshot can be scaled against CSS pixels; the scale is read from cssWidth. Each tile is saved at its CSS size
(JPEG q85, PNG when the name ends in .png), and its source and credit are merged into assets/manifest.json.
Failed tiles are skipped and listed. Always LOOK at the saved files before using them.
"""
import argparse, json, os
from PIL import Image

ap = argparse.ArgumentParser(); ap.add_argument("shot"); ap.add_argument("--layout", required=True)
ap.add_argument("--out", required=True); ap.add_argument("--credits", default="{}"); ap.add_argument("--inset", type=int, default=1)
a = ap.parse_args(); os.makedirs(a.out, exist_ok=True)
L = json.loads(a.layout); credits = json.loads(a.credits)
im = Image.open(a.shot).convert("RGB"); k = im.width / L["cssWidth"]
mp = os.path.join(a.out, "manifest.json"); mf = json.load(open(mp)) if os.path.exists(mp) else {}
done, failed = [], []
for t in L["tiles"]:
    if t.get("failed"): failed.append(t["name"]); continue
    i = a.inset
    box = (round((t["x"] + i) * k), round((t["y"] + i) * k), round((t["x"] + t["w"] - i) * k), round((t["y"] + t["h"] - i) * k))
    tile = im.crop(box).resize((t["w"], t["h"]), Image.LANCZOS)
    p = os.path.join(a.out, t["name"])
    tile.save(p, "PNG") if p.lower().endswith(".png") else tile.save(p, "JPEG", quality=85)
    c = credits.get(t["name"], ["", ""])
    mf[t["name"]] = {"kind": "photo", "source": c[0], "credit": c[1], "size": [t["w"], t["h"]]}
    done.append(t["name"])
json.dump(mf, open(mp, "w"), indent=1)
print(f"{len(done)} cut -> {a.out}" + (f"; failed: {', '.join(failed)}" if failed else "") + (f"; not on this sheet: {', '.join(L.get('rest', []))}" if L.get("rest") else ""))
