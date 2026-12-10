#!/usr/bin/env python3
"""LAST RESORT drawn imagery: illustrated people, company marks and thing illustrations.
Prototypes use real photos (references/imagery.md). Use this only when no browser can reach an image library, log it in
the decision log, and replace the files with real photos as soon as one can.

Usage:
  python3 scripts/make_assets.py people  --pack build/app/data-pack.json --path cast --out build/app/assets
  python3 scripts/make_assets.py people  --names "<Full Name>,<Full Name>" --out build/app/assets
  python3 scripts/make_assets.py orgs    --names "Northwind Tech,Crestline Solutions" --out build/app/assets
  python3 scripts/make_assets.py things  --items "<category>:<record id>,<category>:<record id>" --out build/app/assets

people: one SVG per person, "person-<id>.svg" (id = the record's id, or a slug of the name). Head-and-shoulders
        illustration; skin tone, hair, clothing colour and background vary deterministically by id, so the same
        person always gets the same picture. --tones can bias skin tones to the client's region (0 lightest … 5 deepest).
orgs:   "org-<slug>.svg": a rounded mark with a shape and a monogram, in colours kept away from the client brand.
things: "thing-<id>.svg": a flat illustration by category: jewellery, apartment, house, vehicle, truck, package,
        machine, document, device, apparel, shoe, food, crop, medicine, store, warehouse, generic.
Writes/updates manifest.json in --out. Deterministic: the same input gives the same files.
"""
import argparse, hashlib, json, os, re

def slug(s): return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")
def h(s, n): return int(hashlib.sha1(s.encode()).hexdigest(), 16) % n
def initials(name): p = [w for w in re.split(r"\s+", name) if w]; return (p[0][0] + (p[-1][0] if len(p) > 1 else "")).upper()

SKIN = ["#f6d7c3", "#eac0a0", "#d9a27c", "#b97f57", "#8d5a3b", "#5e3b26"]
HAIR = ["#1f1a17", "#2e2420", "#4a3426", "#6b4a32", "#8a6a4a", "#b9b2a8"]
CLOTH = ["#3d5a80", "#4f6d5a", "#7a4e6d", "#8a6d3b", "#55606e", "#2f4858", "#6d5d8c", "#7b5e57"]
BG = ["#e8eef4", "#eef1ea", "#f3ece6", "#ece9f3", "#e9f0f0", "#f2ede4"]

def person_svg(pid, name, tones=None):
    tones = tones or list(range(6))
    skin = SKIN[tones[h(pid + "s", len(tones))]]; hair = HAIR[h(pid + "h", len(HAIR))]
    cloth = CLOTH[h(pid + "c", len(CLOTH))]; bg = BG[h(pid + "b", len(BG))]
    style = h(pid + "y", 5)       # 0 short, 1 side part, 2 long, 3 bun, 4 covered (scarf)
    hair_back = {2: '<path d="M30 46c0-22 14-32 34-32s34 10 34 32v34H30z" fill="%s"/>' % hair,
                 3: '<circle cx="64" cy="20" r="11" fill="%s"/>' % hair,
                 4: '<path d="M26 52c0-26 16-38 38-38s38 12 38 38v40H26z" fill="%s"/>' % cloth}.get(style, "")
    hair_front = {0: '<path d="M40 44c2-14 12-20 24-20s22 6 24 20c-6-6-14-8-24-8s-18 2-24 8z" fill="%s"/>' % hair,
                  1: '<path d="M40 46c0-16 10-22 24-22s24 6 24 22c-10-2-20-10-26-14-4 6-12 12-22 14z" fill="%s"/>' % hair,
                  2: '<path d="M40 46c2-14 12-21 24-21s22 7 24 21c-8-8-16-10-24-10s-16 2-24 10z" fill="%s"/>' % hair,
                  3: '<path d="M41 44c2-12 11-18 23-18s21 6 23 18c-7-5-14-7-23-7s-16 2-23 7z" fill="%s"/>' % hair,
                  4: '<path d="M38 50c0-18 11-28 26-28s26 10 26 28c-6-10-16-14-26-14s-20 4-26 14z" fill="%s"/>' % cloth}[style]
    glasses = '<g fill="none" stroke="#2b2b2b" stroke-width="1.6"><circle cx="55" cy="52" r="5.5"/><circle cx="73" cy="52" r="5.5"/><path d="M60.5 52h7"/></g>' if h(pid + "g", 4) == 0 else ""
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" role="img" aria-label="{name}">
<rect width="128" height="128" fill="{bg}"/>{hair_back}
<path d="M22 128c2-26 20-38 42-38s40 12 42 38z" fill="{cloth}"/>
<path d="M54 82h20v12c-3 4-7 6-10 6s-7-2-10-6z" fill="{skin}"/>
<ellipse cx="64" cy="54" rx="22" ry="25" fill="{skin}"/>{hair_front}
<circle cx="56" cy="54" r="2" fill="#2b2b2b"/><circle cx="72" cy="54" r="2" fill="#2b2b2b"/>{glasses}
<path d="M58 66c3 3 9 3 12 0" stroke="#7a4a3a" stroke-width="2" fill="none" stroke-linecap="round"/>
</svg>'''

ORG = ["#2f4858", "#33658a", "#55606e", "#6d5d8c", "#4f6d5a", "#8a6d3b", "#7b5e57", "#3d5a80", "#5c6b73", "#46494c"]
def org_svg(oid, name):
    c = ORG[h(oid, len(ORG))]; shape = h(oid + "x", 4); ini = initials(name)
    mark = ['<rect x="8" y="8" width="112" height="112" rx="28" fill="%s"/>' % c,
            '<circle cx="64" cy="64" r="56" fill="%s"/>' % c,
            '<path d="M64 6l54 31v54l-54 31-54-31V37z" fill="%s"/>' % c,
            '<rect x="8" y="8" width="112" height="112" rx="10" fill="%s"/><path d="M8 92h112v18a10 10 0 0 1-10 10H18a10 10 0 0 1-10-10z" fill="#ffffff" opacity=".18"/>' % c][shape]
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" role="img" aria-label="{name}">{mark}
<text x="64" y="76" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="{40 if len(ini) > 1 else 52}" font-weight="700" fill="#ffffff" letter-spacing="1">{ini}</text></svg>'''

T = {  # flat illustrations, 160x120, neutral palette
  "jewellery": '<circle cx="62" cy="64" r="26" fill="none" stroke="#c9a227" stroke-width="9"/><circle cx="98" cy="64" r="22" fill="none" stroke="#d8b543" stroke-width="8"/><path d="M40 30c20 22 60 22 80 0" fill="none" stroke="#c9a227" stroke-width="3" stroke-dasharray="2 4"/>',
  "apartment": '<rect x="46" y="20" width="68" height="88" rx="3" fill="#b8c4cf"/>' + "".join('<rect x="%d" y="%d" width="10" height="10" fill="#eef3f7"/>' % (54 + 18 * (i % 3), 28 + 16 * (i // 3)) for i in range(15)) + '<rect x="72" y="92" width="16" height="16" fill="#7d8a96"/>',
  "house": '<path d="M30 62l50-36 50 36" fill="#9aa8b5"/><rect x="40" y="60" width="80" height="46" fill="#c9d3dc"/><rect x="72" y="78" width="16" height="28" fill="#7d8a96"/><rect x="48" y="70" width="16" height="12" fill="#eef3f7"/><rect x="96" y="70" width="16" height="12" fill="#eef3f7"/>',
  "vehicle": '<path d="M26 78l14-24h66l20 24v16H26z" fill="#7d8fa3"/><path d="M48 58h22v16H42zM76 58h26l10 16H76z" fill="#e3ebf2"/><circle cx="50" cy="96" r="10" fill="#2f3a44"/><circle cx="110" cy="96" r="10" fill="#2f3a44"/>',
  "truck": '<rect x="18" y="44" width="80" height="44" fill="#9aa8b5"/><path d="M98 58h22l16 16v14H98z" fill="#7d8fa3"/><circle cx="42" cy="94" r="9" fill="#2f3a44"/><circle cx="118" cy="94" r="9" fill="#2f3a44"/>',
  "package": '<path d="M80 22l44 20v48l-44 20-44-20V42z" fill="#c8a97e"/><path d="M36 42l44 20 44-20M80 62v48" fill="none" stroke="#9c7f57" stroke-width="2"/>',
  "machine": '<rect x="32" y="38" width="96" height="58" rx="6" fill="#8796a5"/><circle cx="62" cy="67" r="16" fill="#d7dee5"/><circle cx="62" cy="67" r="6" fill="#55606e"/><rect x="88" y="52" width="28" height="8" fill="#d7dee5"/><rect x="88" y="68" width="20" height="8" fill="#d7dee5"/>',
  "document": '<rect x="52" y="16" width="62" height="88" rx="4" fill="#ffffff" stroke="#c3ccd5"/>' + "".join('<rect x="60" y="%d" width="%d" height="4" fill="#d5dce3"/>' % (30 + 10 * i, 46 - 8 * (i % 3)) for i in range(7)),
  "device": '<rect x="40" y="28" width="80" height="54" rx="4" fill="#55606e"/><rect x="46" y="34" width="68" height="42" fill="#cfe0ee"/><path d="M30 88h100l-8 8H38z" fill="#8796a5"/>',
  "apparel": '<path d="M58 22l-28 16 10 18 10-6v52h60V50l10 6 10-18-28-16c-4 8-12 12-22 12s-18-4-22-12z" fill="#7a8fb0"/>',
  "shoe": '<path d="M24 86c0-10 6-22 14-28l20 8c10 4 22 2 32-2l20 10c12 6 26 8 26 14v8H24z" fill="#8a6d57"/><rect x="24" y="92" width="112" height="8" fill="#3c3c3c"/>',
  "food": '<ellipse cx="80" cy="76" rx="52" ry="20" fill="#e6e9ec"/><circle cx="66" cy="68" r="12" fill="#d9822b"/><circle cx="90" cy="66" r="10" fill="#6aa84f"/><circle cx="80" cy="78" r="9" fill="#c0392b"/>',
  "crop": '<rect x="20" y="86" width="120" height="14" fill="#8a6d3b"/>' + "".join('<path d="M%d 86c0-20 6-34 12-40M%d 70c-6-4-10-4-14-2" stroke="#4f7d3a" stroke-width="3" fill="none"/>' % (34 + 22 * i, 40 + 22 * i) for i in range(5)),
  "medicine": '<rect x="40" y="40" width="80" height="34" rx="17" fill="#e3ebf2"/><path d="M80 40h23a17 17 0 0 1 0 34H80z" fill="#c0392b"/><circle cx="60" cy="96" r="10" fill="#f1c40f"/>',
  "store": '<rect x="30" y="50" width="100" height="54" fill="#c9d3dc"/><path d="M26 50l8-22h92l8 22z" fill="#c0392b"/><rect x="44" y="64" width="32" height="40" fill="#eef3f7"/><rect x="88" y="64" width="30" height="20" fill="#eef3f7"/>',
  "warehouse": '<path d="M20 54l60-28 60 28v50H20z" fill="#9aa8b5"/><rect x="48" y="66" width="64" height="38" fill="#e3ebf2"/>' + "".join('<rect x="48" y="%d" width="64" height="2" fill="#9aa8b5"/>' % (72 + 8 * i) for i in range(4)),
  "generic": '<rect x="44" y="28" width="72" height="64" rx="8" fill="#c9d3dc"/><circle cx="66" cy="52" r="8" fill="#eef3f7"/><path d="M48 88l20-20 14 12 10-8 20 16z" fill="#8796a5"/>',
}
def thing_svg(tid, kind):
    body = T.get(kind, T["generic"])
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 120" role="img" aria-label="{kind}"><rect width="160" height="120" rx="10" fill="#f3f5f7"/>{body}</svg>'

def main():
    ap = argparse.ArgumentParser(); ap.add_argument("kind", choices=["people", "orgs", "things"])
    ap.add_argument("--pack"); ap.add_argument("--path", help="dot path to a list in the pack, e.g. cast or <desk>.records")
    ap.add_argument("--limit", type=int, default=0); ap.add_argument("--names"); ap.add_argument("--items")
    ap.add_argument("--tones", help="comma list of skin-tone indexes 0-5 to draw from, e.g. 1,2,3,4")
    ap.add_argument("--out", required=True)
    a = ap.parse_args(); os.makedirs(a.out, exist_ok=True)
    mf_path = os.path.join(a.out, "manifest.json")
    mf = json.load(open(mf_path)) if os.path.exists(mf_path) else {}
    tones = [int(x) for x in a.tones.split(",")] if a.tones else None
    made = []
    if a.kind in ("people", "orgs"):
        rows = []
        if a.pack and a.path:
            node = json.load(open(a.pack))
            for k in a.path.split("."): node = node[k]
            rows = [(r.get("id") or slug(r["name"]), r["name"]) for r in node]
        if a.names: rows += [(slug(n), n.strip()) for n in a.names.split(",")]
        if a.limit: rows = rows[:a.limit]
        for rid, name in rows:
            fn = ("person-" if a.kind == "people" else "org-") + slug(rid) + ".svg"
            open(os.path.join(a.out, fn), "w").write(person_svg(rid, name, tones) if a.kind == "people" else org_svg(rid, name))
            mf[fn] = {"kind": a.kind, "id": rid, "name": name}; made.append(fn)
    else:
        for it in (a.items or "").split(","):
            if not it.strip(): continue
            kind, tid = it.split(":", 1)
            fn = "thing-" + slug(tid) + ".svg"
            open(os.path.join(a.out, fn), "w").write(thing_svg(tid, kind.strip()))
            mf[fn] = {"kind": "things", "id": tid, "category": kind.strip()}; made.append(fn)
    json.dump(mf, open(mf_path, "w"), indent=1)
    print(f"{len(made)} files -> {a.out}")

if __name__ == "__main__":
    main()
