#!/usr/bin/env python3
"""Unpack the JSON that scripts/browser_sheet.js (or a download) downloaded into build/app/assets/, with a credits manifest.

Usage:
  python3 scripts/import_images.py /mnt/user-data/uploads/Downloads/<poc>-images.json --out build/app/assets

Writes each image as its own file (name from the JSON key), and merges source + credit into assets/manifest.json,
so the BRD's "what is real / what is represented" table can list every photo and where it came from.
"""
import argparse, base64, json, os

ap = argparse.ArgumentParser(); ap.add_argument("json"); ap.add_argument("--out", required=True)
a = ap.parse_args(); os.makedirs(a.out, exist_ok=True)
data = json.load(open(a.json))
mp = os.path.join(a.out, "manifest.json"); mf = json.load(open(mp)) if os.path.exists(mp) else {}
for name, v in data.items():
    b64 = v["data"].split(",", 1)[1]
    open(os.path.join(a.out, name), "wb").write(base64.b64decode(b64))
    mf[name] = {"kind": "photo", "source": v.get("source", ""), "credit": v.get("credit", ""), "size": [v.get("w"), v.get("h")]}
json.dump(mf, open(mp, "w"), indent=1)
total = sum(os.path.getsize(os.path.join(a.out, n)) for n in data)
print(f"{len(data)} images -> {a.out} ({total // 1024} KB)")
