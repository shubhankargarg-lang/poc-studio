#!/usr/bin/env python3
"""Logos for fictional customer, supplier or partner companies.

Each company gets a square mark: its own brand colour and a Material Symbols glyph for what it does
(burger chain -> lunch_dining, grocer -> shopping_basket, hospital -> local_hospital ...). Never a look-alike of a real logo.
App.logo() picks up build/app/assets/org-<id>.png automatically, in lists, record headers and drawers.

Usage:
  python3 scripts/make_org_logos.py --ds build/ds --app build/app --marks marks.json
marks.json: {"<org id>": ["<material symbol name>", "#RRGGBB"], ...}   pick colours that differ from each other and from the client brand.
"""
import argparse, asyncio, json, os
from playwright.async_api import async_playwright

def main():
    ap = argparse.ArgumentParser(); ap.add_argument("--ds", required=True); ap.add_argument("--app", required=True); ap.add_argument("--marks", required=True)
    a = ap.parse_args()
    marks = json.load(open(a.marks))
    font = os.path.abspath(os.path.join(a.ds, "fonts", "MaterialSymbolsOutlined-300.woff2"))
    html = ("<html><head><style>@font-face{font-family:M;src:url('file://%s') format('woff2')}"
            "body{margin:0;display:flex;flex-wrap:wrap;gap:8px}"
            ".l{width:128px;height:128px;display:grid;place-items:center;color:#fff;font-family:M;font-size:84px;"
            "font-variation-settings:'FILL' 1,'wght' 500;background-image:linear-gradient(145deg,rgba(255,255,255,.16),rgba(0,0,0,.12))}"
            "</style></head><body>%s</body></html>") % (font, "".join('<div class="l" id="o-%s" style="background-color:%s">%s</div>' % (k, v[1], v[0]) for k, v in marks.items()))
    tmp = os.path.abspath(os.path.join(a.app, "..", "org-logos.html")); open(tmp, "w").write(html)
    async def shoot():
        async with async_playwright() as p:
            b = await p.chromium.launch(); pg = await b.new_page(viewport={"width": 1400, "height": 900})
            await pg.goto("file://" + tmp); await pg.wait_for_timeout(800)
            for k in marks: await pg.locator("#o-" + k).screenshot(path=os.path.join(a.app, "assets", "org-%s.png" % k))
            await b.close()
    asyncio.run(shoot()); os.remove(tmp)
    print("wrote %d logos to %s/assets (look at them: every glyph must render, no empty squares)" % (len(marks), a.app))

if __name__ == "__main__": main()
