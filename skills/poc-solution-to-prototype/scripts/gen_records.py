#!/usr/bin/env python3
"""Seeded record generator: hundreds of credible rows for a list, so every list has real scale.

Usage:
  python3 scripts/gen_records.py spec.json --out build/app/gen-<list>.json

spec.json:
{
  "seed": 7, "count": 240, "locale": "us",            # a locale in scripts/name_pools.json (or "pools": "<your file>")
  "id": "REC-{n:05d}", "start": 31000,                  # n counts up from start
  "fields": {
    "name":   {"person": true},                        # full name from the locale pool
    "site":   {"pick": ["north","south"], "weights": [3,1]},
    "amount": {"int": [40000, 420000], "round": 500},
    "weight": {"float": [8, 120], "dp": 1},
    "daysLeft": {"int": [0, 7]},
    "risk":   {"pick": ["On track","At risk"], "weights": [9,1]},
    "phone":  {"pattern": "+1 555 ### ####"},          # # -> random digit
    "note":   {"template": "{name} · {site}"}       # filled from fields already generated (order matters)
  },
  "derive": {"exposure": "max(0, 2 - daysLeft) * 5000 if risk == 'At risk' else 0"}   # python expression over the row
}

Rules this enforces (final-check.md): ids unique; the same seed gives the same rows; numbers stay in range,
so totals recomputed from the output always match. Archetype and hero rows are written by hand in
data-pack.json and merged in front of the generated rows by app code; never generate a hero.
"""
import argparse, json, random

# Name pools are data, not code: scripts/name_pools.json holds locales, each a list of regions [[first names], [last names]];
# a name always takes its first and last name from the same region. Add a locale (or pass "pools": "<file>" in the spec)
# for any country the POC needs.
HERE = __import__("os").path.dirname(__import__("os").path.abspath(__file__))
def load_pools(path=None): return json.load(open(path or __import__("os").path.join(HERE, "name_pools.json"), encoding="utf8"))
USED = set()                    # shared across lists in one run, so no person appears on two lists

def gen(spec):
    rnd = random.Random(spec.get("seed", 1))
    regions = load_pools(spec.get("pools"))[spec.get("locale", "generic")]["regions"]
    used_names, rows = set(), []
    n0 = spec.get("start", 1)
    for i in range(spec["count"]):
        row = {}
        if spec.get("id"): row["id"] = spec["id"].format(n=n0 + i)
        for k, f in spec.get("fields", {}).items():
            if f.get("person"):
                for _ in range(80):
                    fp, lp = rnd.choice(regions); nm = rnd.choice(fp) + " " + rnd.choice(lp)
                    if nm not in used_names and nm not in USED: break
                used_names.add(nm); USED.add(nm); row[k] = nm
            elif "pick" in f:
                row[k] = rnd.choices(f["pick"], weights=f.get("weights"))[0]
            elif "int" in f:
                v = rnd.randint(*f["int"]); r = f.get("round"); row[k] = (v // r) * r if r else v
            elif "float" in f:
                row[k] = round(rnd.uniform(*f["float"]), f.get("dp", 1))
            elif "pattern" in f:
                row[k] = "".join(str(rnd.randint(0, 9)) if c == "#" else c for c in f["pattern"])
            elif "template" in f:
                row[k] = f["template"].format(**row)
        for k, expr in spec.get("derive", {}).items():
            row[k] = eval(expr, {"max": max, "min": min, "round": round}, dict(row))
        rows.append(row)
    ids = [r.get("id") for r in rows if r.get("id")]
    assert len(ids) == len(set(ids)), "duplicate ids"
    return rows

if __name__ == "__main__":
    ap = argparse.ArgumentParser(); ap.add_argument("spec"); ap.add_argument("--out", required=True)
    a = ap.parse_args()
    rows = gen(json.load(open(a.spec)))
    json.dump(rows, open(a.out, "w"), ensure_ascii=False, indent=0)
    print(f"{len(rows)} rows -> {a.out}")
