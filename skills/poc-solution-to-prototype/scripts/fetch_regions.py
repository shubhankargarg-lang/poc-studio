#!/usr/bin/env python3
"""Region shapes (states / provinces) for any country, as plain GeoJSON, for PocMap.regions().

Usage:  python3 scripts/fetch_regions.py India  [--out build/app/regions.geo.json]
        python3 scripts/fetch_regions.py USA

Source: npm package `echarts-countries-js` (ISC licence, 213 countries). The package stores
coordinates in ECharts' compact UTF-8 encoding; this script decodes them to longitude/latitude
and rounds to 3 decimals (about 100 m), which is plenty for a shaded overview map.
India and USA are bundled in assets/runtime/vendor/regions/ so most runs need no network.
"""
import argparse, json, os, subprocess, sys, tarfile, tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
BUNDLED = os.path.join(HERE, "..", "assets", "runtime", "vendor", "regions")


def ring(s, off, scale=1024):
    px, py = off
    out = []
    for i in range(0, len(s), 2):
        x = ord(s[i]) - 64
        y = ord(s[i + 1]) - 64
        x = (x >> 1) ^ (-(x & 1))
        y = (y >> 1) ^ (-(y & 1))
        x += px; y += py; px, py = x, y
        out.append([round(x / scale, 3), round(y / scale, 3)])
    return out


def decode(d):
    if not d.get("UTF8Encoding"):
        return d
    scale = d.get("UTF8Scale", 1024)
    for f in d["features"]:
        g = f["geometry"]; offs = g.pop("encodeOffsets")
        if g["type"] == "Polygon":
            g["coordinates"] = [ring(c, offs[i], scale) for i, c in enumerate(g["coordinates"])]
        elif g["type"] == "MultiPolygon":
            g["coordinates"] = [[ring(c, offs[i][j], scale) for j, c in enumerate(poly)] for i, poly in enumerate(g["coordinates"])]
    d.pop("UTF8Encoding", None); d.pop("UTF8Scale", None)
    return d


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("country", help="Country file name in echarts-countries-js, e.g. India, USA, United_Kingdom")
    ap.add_argument("--out", default=None)
    a = ap.parse_args()
    out = a.out or f"{a.country}.geo.json"
    bundled = os.path.join(BUNDLED, f"{a.country}.geo.json")
    if os.path.exists(bundled):
        data = json.load(open(bundled))
    else:
        tmp = tempfile.mkdtemp()
        subprocess.run(["npm", "pack", "echarts-countries-js", "--silent"], cwd=tmp, check=True, capture_output=True)
        tgz = [f for f in os.listdir(tmp) if f.endswith(".tgz")][0]
        with tarfile.open(os.path.join(tmp, tgz)) as t:
            name = f"package/starbucks/json/{a.country}.json"
            try:
                data = json.load(t.extractfile(name))
            except KeyError:
                names = sorted(m.name.split("/")[-1][:-5] for m in t.getmembers() if m.name.startswith("package/starbucks/json/"))
                sys.exit(f"No shapes for {a.country}. Available: {', '.join(names)}")
        data = decode(data)
    json.dump(data, open(out, "w"), separators=(",", ":"))
    print(f"{out}: {len(data['features'])} regions ({os.path.getsize(out)//1024} KB)")


if __name__ == "__main__":
    main()
