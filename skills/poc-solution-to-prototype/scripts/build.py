#!/usr/bin/env python3
"""Build one self-contained HTML prototype.

Usage:
  python3 scripts/build.py --ds build/ds --app build/app --out build/dist/index.html

--ds   folder written by theme.py (tokens.css, fonts.css, fonts/, bundle.css, bundle.js, logo.*)
--app  folder with index.html (body markup), app.js, data-pack.json, optional app.css, regions.geo.json (scripts/fetch_regions.py),
       assets/ (images -> window.ASSETS[name] as data URLs) and more *.js
       (start from templates/app/). app.js (the framework) loads first, then every other *.js in name order (one file per screen is the convention).
Output: one HTML file. Everything is inlined: fonts, logo, and (when the root div has data-uses-map="true") Leaflet,
markercluster and the vector basemaps. No network is needed, so it works inside Claude artifacts. Publish that file as the artifact.
"""
import argparse, base64, glob, json, os, re

HERE = os.path.dirname(os.path.abspath(__file__))
RUNTIME = os.path.join(HERE, "..", "assets", "runtime")
VENDOR = os.path.join(RUNTIME, "vendor")
def leaflet():
    """Leaflet 1.9.4 + markercluster 1.5.3, inlined from assets/runtime/vendor (no CDN dependency)."""
    css = "".join(read(os.path.join(VENDOR, f)) for f in ("leaflet.css", "MarkerCluster.css", "MarkerCluster.Default.css"))
    js = (read(os.path.join(VENDOR, "leaflet.js")) + "\n" + read(os.path.join(VENDOR, "leaflet.markercluster.js")) + "\n"
          + read(os.path.join(VENDOR, "topojson-client.min.js")) + "\nwindow.POCMAP_ATLAS={world:"
          + read(os.path.join(VENDOR, "world-countries-50m.json")) + ",us:" + read(os.path.join(VENDOR, "us-states-10m.json")) + "};")
    return "<style>" + css + "</style>\n<script>" + js + "</script>"
MIME = {".png": "image/png", ".svg": "image/svg+xml", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".pdf": "application/pdf", ".xlsx": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", ".csv": "text/csv", ".docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document"}

def read(p): return open(p, encoding="utf8").read()

def check_nav(pack, app):
    """The nav comes from the nav derivation table (SKILL.md step 16), never from the template."""
    nav, people, bad = pack.get("nav") or [], [p.get("id") for p in pack.get("personas") or []], []
    if not nav: bad.append("nav is empty")
    code = "".join(read(p) for p in glob.glob(os.path.join(app, "*.js")) if os.path.basename(p) != "screen-example.js")
    for n in nav:
        name = n.get("label") or n.get("id")
        if "REPLACE" in json.dumps(n): bad.append(f"'{name}' is still the template placeholder"); continue
        if not n.get("function"): bad.append(f"'{name}' has no function: which row of the function table does it serve?")
        if not n.get("personas"): bad.append(f"'{name}' names no personas")
        for x in n.get("personas") or []:
            if x not in people: bad.append(f"'{name}' names unknown persona '{x}'")
        if n["id"] not in re.findall(r"screens(?:\.|\[['\"])([\w-]+)", code): bad.append(f"'{name}' has no screen")
    for x in people:
        mine = [n for n in nav if x in (n.get("personas") or [])]
        if not mine: bad.append(f"persona '{x}' has nowhere to land")
        if len(mine) > 5: print(f"[nav] warning: persona '{x}' has {len(mine)} items; the target is 5 or fewer")
    if bad: raise SystemExit("Build stopped, nav not derived from the requirement (SKILL.md step 16):\n  - " + "\n  - ".join(bad))

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--ds", required=True); ap.add_argument("--app", required=True); ap.add_argument("--out", required=True)
    ap.add_argument("--title", default=None)
    a = ap.parse_args()
    fonts = read(os.path.join(a.ds, "fonts.css"))
    def inline_font(m):
        p = os.path.join(a.ds, m.group(1))
        return "url(data:font/woff2;base64," + base64.b64encode(open(p, "rb").read()).decode() + ")"
    fonts = re.sub(r"url\('([^']+)'\)", inline_font, fonts)
    tokens, bcss, bjs = read(os.path.join(a.ds, "tokens.css")), read(os.path.join(a.ds, "bundle.css")), read(os.path.join(a.ds, "bundle.js"))
    body = read(os.path.join(a.app, "index.html"))
    pack = json.load(open(os.path.join(a.app, "data-pack.json")))
    check_nav(pack, a.app)
    appcss = read(os.path.join(a.app, "app.css")) if os.path.exists(os.path.join(a.app, "app.css")) else ""
    extra = [p for p in sorted(glob.glob(os.path.join(a.app, "*.js"))) if os.path.basename(p) not in ("app.js", "screen-example.js")]
    logo = ""
    for p in glob.glob(os.path.join(a.ds, "logo.*")):
        ext = os.path.splitext(p)[1].lower()
        if ext in MIME: logo = f"data:{MIME[ext]};base64," + base64.b64encode(open(p, "rb").read()).decode()
    regions = os.path.join(a.app, "regions.geo.json")
    regions_js = ("window.POCMAP_REGIONS=" + read(regions) + ";") if os.path.exists(regions) else ""
    assets = {}
    for p in sorted(glob.glob(os.path.join(a.app, "assets", "*"))):
        ext = os.path.splitext(p)[1].lower()
        if ext in MIME: assets[os.path.basename(p)] = f"data:{MIME[ext]};base64," + base64.b64encode(open(p, "rb").read()).decode()
    docsjs = read(os.path.join(RUNTIME, "docs.js")) if os.path.exists(os.path.join(RUNTIME, "docs.js")) else ""
    uses_map = bool(re.search(r'<div[^>]*data-uses-map="true"', body))
    title = a.title or pack.get("meta", {}).get("product") or "Prototype"
    html = f"""<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title}</title>
<style>{fonts}</style>
<style>{tokens}</style>
<style>{bcss}</style>
<style>html,body{{margin:0;background:var(--bg-workspace);color:var(--text-primary);font-family:var(--font-sans)}}
.es-logo img{{width:100%;height:100%;object-fit:contain}} a.es-nav{{text-decoration:none;color:inherit}} .es-layout__main{{padding:24px 32px;box-sizing:border-box}} .leaflet-container{{font-family:var(--font-sans);background:var(--bg-secondary)}} .leaflet-bar{{border:0!important;box-shadow:var(--shadow-menu)!important;border-radius:var(--radius-md)!important;overflow:hidden}} .leaflet-bar a{{color:var(--text-secondary)!important;background:var(--bg-primary)!important;border-bottom:var(--hair) solid var(--border-secondary)!important}} .leaflet-tooltip{{font:500 12px/16px var(--font-sans);color:var(--text-primary);border:0;box-shadow:var(--shadow-menu);border-radius:var(--radius-sm)}} .pocmap-pin{{background:none;border:0}} .leaflet-tooltip.pocmap-card{{background:var(--bg-inverse,#1f1f1f);color:var(--text-inverse,#fff);padding:10px 12px;border-radius:var(--radius-md)}} .leaflet-tooltip.pocmap-card:before{{display:none}} .pocmap-views{{box-shadow:var(--shadow-menu);background:var(--bg-primary)}}
{appcss}</style>
{leaflet() if uses_map else ""}
</head><body>
{body}
<script>window.DATA_PACK={json.dumps(pack)};window.CLIENT_LOGO={json.dumps(logo)};window.ASSETS={json.dumps(assets)};{regions_js}</script>
<script>{read(os.path.join(RUNTIME, "store.js"))}</script>
{"<script>" + read(os.path.join(RUNTIME, "map.js")) + "</script>" if uses_map else ""}
<script>{bjs}</script>
<script>{docsjs}</script>
<script>{read(os.path.join(a.app, "app.js"))}</script>
{"".join("<script>" + read(p) + "</script>" for p in extra)}
</body></html>"""
    os.makedirs(os.path.dirname(os.path.abspath(a.out)), exist_ok=True)
    open(a.out, "w", encoding="utf8").write(html)
    print(f"Built {a.out} ({len(html)//1024} KB){' with Leaflet' if uses_map else ''}")

if __name__ == "__main__":
    main()
