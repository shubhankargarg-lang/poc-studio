#!/usr/bin/env python3
"""Shoot every sketch (or built screen), check it, and tile the pictures into boards to show at Gate B.

  python3 scripts/sketch_shots.py --html build/dist/index.html --jobs build/shots.json --out build/shots

shots.json: [{"name": "home-new", "persona": "customer", "page": "home", "id": "", "tab": "", "js": "", "board": "Customer app",
              "why": "She comes with one question and does not know the product names, so asking leads"}]
  size (optional, "390x844" for a phone) overrides --size for that screen; give phone screens their own board.
  why is the layout reason from the screen brief (SKILL.md step 19). Screens of the same page may repeat it.
  js runs after the page opens (open a drawer, a modal, a step). Screens with the same "board" are tiled together, in order.

Fails (exit 1): a screen with no layout reason, two different pages with the same reason, page errors, unmapped icons, broken images (map tiles excepted: they are often blocked), text or buttons too faint to read, chat without
bubbles, a desktop page that scrolls (panes must fill the window and scroll inside; "scroll": "<reason>" on a screen that is one long read), the page wider than the window, any CraftCheck fail, people shown as initials
when --people is on (default). Warnings are printed and do not stop. Needs: pip install playwright pillow; a Chromium."""
import argparse, json, os, re, sys

CHECK = r"""(people)=>{const m=document.getElementById('main');const vis=e=>e.getBoundingClientRect().width>0;
const rgb=s=>{const c=document.createElement('canvas').getContext('2d');c.fillStyle='#fff';c.fillRect(0,0,1,1);c.fillStyle=s;c.fillRect(0,0,1,1);return [...c.getImageData(0,0,1,1).data].slice(0,3)};
const lum=c=>{const f=c.map(v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4});return .2126*f[0]+.7152*f[1]+.0722*f[2]};
const back=e=>{for(;e;e=e.parentElement){if(getComputedStyle(e).backgroundImage!=='none')return null;const b=getComputedStyle(e).backgroundColor;const a=b.match(/rgba?\(([^)]+)\)/);const p=a?a[1].split(',').map(Number):null;if(p&&(p.length<4||p[3]>.9)||(!a&&b!=='transparent'))return b}return '#fff'};
const faint=[...document.querySelectorAll('#main button,#rail button,#layer button,#main b,#main p,#main h1,#main h2')].filter(e=>vis(e)&&!e.disabled&&e.innerText.trim()&&!e.closest('[class*=leaflet],.off')).filter(e=>{if(!back(e))return false;const a=lum(rgb(getComputedStyle(e).color)),b=lum(rgb(back(e)));return (Math.max(a,b)+.05)/(Math.min(a,b)+.05)<2.8}).map(e=>e.innerText.trim().slice(0,40));
let c={fails:[],warns:[]};try{c=CraftCheck.run()}catch(e){c.fails=['CraftCheck did not run: '+e]}
return {x:m.scrollWidth-m.clientWidth,y:m.scrollHeight-m.clientHeight,
short:[...m.querySelectorAll('.ux-page>[data-panes]')].flatMap(g=>[...g.children].filter(vis).filter(c=>{if(c.tagName==='NAV')return false;const l=[...c.children].filter(vis).pop()||c;const b=Math.max(c.classList.contains('ux-col')?0:c.getBoundingClientRect().bottom,l.getBoundingClientRect().bottom);return m.getBoundingClientRect().bottom-b>60}).map(c=>c.innerText.trim().slice(0,30))),
loose:(()=>{const l=[...m.querySelectorAll('.ux-page>*')].filter(vis).pop();if(!l||l.hasAttribute('data-panes'))return false;const s=getComputedStyle(l);return /grid|flex/.test(s.display)&&[...l.children].filter(vis).some((c,i,a)=>i&&c.getBoundingClientRect().left>a[i-1].getBoundingClientRect().right-2&&c.getBoundingClientRect().height>150)&&m.getBoundingClientRect().bottom-l.getBoundingClientRect().bottom>60})(),
squeezed:[...m.querySelectorAll('[data-panes] *')].filter(e=>vis(e)&&/auto|scroll/.test(getComputedStyle(e).overflowY)&&e.scrollHeight>e.clientHeight+4&&e.clientHeight<140).map(e=>e.innerText.trim().slice(0,30)),c:c,text:m.innerText.length,faint:faint,
broken:[...document.images].filter(i=>i.src&&!i.classList.contains('leaflet-tile')&&vis(i)&&i.complete&&!i.naturalWidth).map(i=>i.alt||'image'),
initials:people?[...document.querySelectorAll('#main .es-av,#rail .es-av,#layer .es-av')].filter(e=>vis(e)&&!e.querySelector('img')&&e.tagName!=='IMG').map(e=>e.title||e.innerText.trim()):[]}}"""

def main():
    p = argparse.ArgumentParser(); p.add_argument("--html", required=True); p.add_argument("--jobs", required=True); p.add_argument("--out", required=True)
    p.add_argument("--size", default="1440x900"); p.add_argument("--no-people", action="store_true", help="skip the photo check (an app with no people in it)")
    a = p.parse_args(); w, h = map(int, a.size.split("x")); jobs = json.load(open(a.jobs)); os.makedirs(a.out, exist_ok=True)
    from playwright.sync_api import sync_playwright
    bad = 0; log = []; seen = {}
    with sync_playwright() as pw:
        b = pw.chromium.launch(); g = b.new_page(viewport={"width": w, "height": h})
        g.on("pageerror", lambda e: log.append("page error: " + str(e)))
        g.on("console", lambda m: log.append(m.text) if (m.type == "error" and not re.search(r"Failed to load resource", m.text)) or re.search(r"no (lucide )?icon|lucide", m.text, re.I) else None)
        g.goto("file://" + os.path.abspath(a.html)); g.wait_for_timeout(300)
        for j in jobs:
            n0 = len(log); jw, jh = map(int, j.get("size", a.size).split("x")); g.set_viewport_size({"width": jw, "height": jh})
            g.evaluate("""j=>{App.close&&App.close();Store.set('entered',true);if(j.persona)Store.set('persona',j.persona);App.go(j.page,j.id||null,{tab:j.tab||''});}""", j)
            if j.get("js"): g.evaluate(j["js"])
            g.wait_for_timeout(700); r = g.evaluate(CHECK, not a.no_people); f = ["craft: " + str(x) for x in r["c"].get("fails", [])] + log[n0:]
            why = j.get("why", "").strip().lower()
            if len(why) < 20: f.append("no layout reason (why): decide the layout from the need first, step 19")
            elif seen.setdefault(why, j["page"]) != j["page"]: f.append(f"same layout reason as page '{seen[why]}': think this screen through on its own")
            if r["x"] > 0: f.append(f"{r['x']}px wider than the window")
            if r["y"] > 4 and jw >= 1000 and not j.get("scroll"): f.append(f"the page scrolls by {r['y']}px: let the panes fill the window and scroll inside (data-panes)")
            if jw >= 1000 and r["loose"]: f.append("side-by-side panes do not fill the window: put data-panes on their grid")
            if jw >= 1000: f += ["pane stops short of the window: " + x for x in r["short"]] + ["pane too small to scroll in: " + x for x in r["squeezed"]]
            if r["text"] < 20 or g.evaluate("document.getElementById('main').innerText.includes('Screen not built')"): f.append("screen is empty or not built")
            f += ["broken image: " + x for x in r["broken"]] + ["person without a photo: " + x for x in sorted(set(r["initials"]))] + ["text too faint to read: " + x for x in sorted(set(r["faint"]))]
            warn = [str(x) for x in r["c"].get("warns", [])] 
            print(("FAIL " if f else "ok   ") + j["name"] + "".join("\n       - " + x for x in f) + "".join("\n       · " + x for x in warn)); bad += bool(f)
            g.screenshot(path=os.path.join(a.out, j["name"] + ".png"))
        if log and not bad: print("\n".join(sorted(set(log)))); bad = 1
        b.close()
    from PIL import Image
    boards = {}
    for j in jobs:
        if j.get("board"): boards.setdefault(j["board"], []).append(j["name"])
    for t, names in boards.items():
        im = [Image.open(os.path.join(a.out, n + ".png")).convert("RGB") for n in names]; k = 30; w = max(x.width for x in im); h = max(x.height for x in im); c = min(len(im), 5 if w < 600 else 2); rows = (len(im) + c - 1) // c
        s = Image.new("RGB", (c * w + (c + 1) * k, rows * h + (rows + 1) * k), (205, 211, 220))
        for i, x in enumerate(im): s.paste(x, (k + i % c * (w + k), k + i // c * (h + k)))
        s.save(os.path.join(a.out, t + ".jpg"), quality=87); print("board", t + ".jpg", len(im), "screens")
    print(f"{len(jobs)} screens, {bad} with fails"); sys.exit(1 if bad else 0)

if __name__ == "__main__": main()
