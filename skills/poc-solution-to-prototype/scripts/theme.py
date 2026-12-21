#!/usr/bin/env python3
"""Re-theme the base Orbit ES design system to a client.

Usage:
  python3 scripts/theme.py --client client.json --out build/ds

client.json:
  {
    "name": "McCain",              # display name
    "primary": "#FCE502",          # brand colour (required)
    "neutral": "#4B5851",          # optional: tints the greys toward this hue
    "ai": "champagne",             # "champagne" (house default) | "brand" | "#hex"
    "sidebar": "light",            # "light" (white sidebar) | "dark" (ink sidebar)
    "logo": "build/logo.png"       # optional: copied into the DS folder
  }

What it does (rules carried over from the McCain / Heineken / SHU re-themes):
- navy brand family -> client hue, lightness kept, chroma scaled to the client's;
- cool greys -> client neutral hue (very low chroma) if "neutral" is given;
- champagne stays the AI colour unless "ai" says otherwise; AI colour is used only for AI;
- status colours (error, warning, success, blue/info) are never touched;
- the primary button is the exact brand colour, with white or ink text, whichever passes 4.5:1;
- solid brand fills, brand text and selected-nav text are darkened until they pass 4.5:1;
- writes tokens.css (light + [data-theme=dark]), fonts.css, audit.md; copies fonts, bundle.css, bundle.js.
No third-party packages.
"""
import argparse, json, math, os, re, shutil, sys

HERE = os.path.dirname(os.path.abspath(__file__))
BASE = os.path.join(HERE, "..", "assets", "orbit-base")
CRAFT = os.path.join(HERE, "..", "assets", "craft")
CRAFT_KEEP_ORBIT_FONTS = False

# ---------- colour maths (sRGB <-> OKLCH) ----------
def hex2rgb(h):
    h = h.strip().lstrip("#")
    if len(h) == 3: h = "".join(c * 2 for c in h)
    a = 1.0
    if len(h) == 8: a = int(h[6:8], 16) / 255; h = h[:6]
    return tuple(int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)), a

def rgb2hex(rgb, a=1.0):
    s = "#" + "".join(f"{max(0, min(255, round(c * 255))):02x}" for c in rgb)
    if a < 0.999: s += f"{round(a * 255):02x}"
    return s

def _lin(c): return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
def _gam(c): return 12.92 * c if c <= 0.0031308 else 1.055 * (c ** (1 / 2.4)) - 0.055

def rgb2oklch(rgb):
    r, g, b = (_lin(c) for c in rgb)
    l = 0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b
    m = 0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b
    s = 0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b
    l, m, s = (math.copysign(abs(x) ** (1 / 3), x) for x in (l, m, s))
    L = 0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s
    A = 1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s
    B = 0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s
    return L, math.hypot(A, B), (math.degrees(math.atan2(B, A)) % 360)

def oklch2rgb(L, C, H):
    A, B = C * math.cos(math.radians(H)), C * math.sin(math.radians(H))
    l = (L + 0.3963377774 * A + 0.2158037573 * B) ** 3
    m = (L - 0.1055613458 * A - 0.0638541728 * B) ** 3
    s = (L - 0.0894841775 * A - 1.2914855480 * B) ** 3
    r = 4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s
    g = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s
    b = -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
    return tuple(_gam(max(0.0, min(1.0, x))) for x in (r, g, b))

def in_gamut(L, C, H):
    A, B = C * math.cos(math.radians(H)), C * math.sin(math.radians(H))
    l = (L + 0.3963377774 * A + 0.2158037573 * B) ** 3
    m = (L - 0.1055613458 * A - 0.0638541728 * B) ** 3
    s = (L - 0.0894841775 * A - 1.2914855480 * B) ** 3
    vals = (4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
            -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
            -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s)
    return all(-0.0005 <= v <= 1.0005 for v in vals)

def fit(L, C, H):
    while C > 0 and not in_gamut(L, C, H): C -= 0.002
    return oklch2rgb(L, max(C, 0), H)

def lum(rgb):
    r, g, b = (_lin(c) for c in rgb)
    return 0.2126 * r + 0.7152 * g + 0.0722 * b

def contrast(a, b):
    la, lb = lum(hex2rgb(a)[0]), lum(hex2rgb(b)[0])
    hi, lo = max(la, lb), min(la, lb)
    return (hi + 0.05) / (lo + 0.05)

def darken_until(hexc, bg, target=4.5, step=0.01):
    L, C, H = rgb2oklch(hex2rgb(hexc)[0])
    out = hexc
    while contrast(out, bg) < target and L > 0.05:
        L -= step; out = rgb2hex(fit(L, C, H))
    return out

def lighten_until(hexc, bg, target=4.5, step=0.01):
    L, C, H = rgb2oklch(hex2rgb(hexc)[0])
    out = hexc
    while contrast(out, bg) < target and L < 0.98:
        L += step; out = rgb2hex(fit(L, C, H))
    return out

# ---------- classification ----------
PROTECT = re.compile(r"(error|warning|success|palette-blue|-blue-|utility|chip-|status)")
AI_NAMES = re.compile(r"(^|-)ai($|-|_)|brand-secondary|logo-ink")
NAVY_HUE = (230, 300)

def shift(hexv, name, cfg, theme):
    if not isinstance(hexv, str) or not hexv.startswith("#"):
        return hexv
    rgb, a = hex2rgb(hexv)
    L, C, H = rgb2oklch(rgb)
    if PROTECT.search(name):
        return hexv
    if AI_NAMES.search(name):
        if cfg["ai_hue"] is None:
            return hexv
        return rgb2hex(fit(L, min(C * cfg["ai_cscale"], 0.2), cfg["ai_hue"]), a)
    if C >= 0.015 and NAVY_HUE[0] <= H <= NAVY_HUE[1]:
        return rgb2hex(fit(L, min(C * cfg["cscale"], 0.26), cfg["hue"]), a)
    if C < 0.015 and cfg["neutral_hue"] is not None:
        return rgb2hex(fit(L, min(C, cfg["neutral_c"]), cfg["neutral_hue"]), a)
    return hexv

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--client", required=True)
    ap.add_argument("--out", required=True)
    args = ap.parse_args()
    client = json.load(open(args.client))
    tokens = json.load(open(os.path.join(BASE, "tokens.json")))

    prim = client["primary"]
    pL, pC, pH = rgb2oklch(hex2rgb(prim)[0])
    baseL, baseC, baseH = rgb2oklch(hex2rgb("#18233f")[0])
    cfg = {"hue": pH, "cscale": max(pC, 0.02) / baseC,
           "neutral_hue": None, "neutral_c": 0.0, "ai_hue": None, "ai_cscale": 1.0}
    if client.get("neutral"):
        nL, nC, nH = rgb2oklch(hex2rgb(client["neutral"])[0])
        cfg["neutral_hue"], cfg["neutral_c"] = nH, min(max(nC * 0.25, 0.004), 0.012)
    ai = client.get("ai", "champagne")
    if ai == "brand":
        cfg["ai_hue"] = pH
    elif isinstance(ai, str) and ai.startswith("#"):
        cfg["ai_hue"] = rgb2oklch(hex2rgb(ai)[0])[2]

    themes = {"light": {}, "dark": {}}
    for t in tokens["color"]["tokens"]:
        v = t["value"]
        for th in ("light", "dark"):
            val = v.get(th) if isinstance(v, dict) else v
            if val is None: continue
            themes[th][t["name"]] = shift(val, t["name"], cfg, th)

    lt, dk = themes["light"], themes["dark"]
    white, ink = "#ffffff", lt.get("text-primary", "#1d2022")
    # primary button = exact brand colour, best-contrast text
    lt["button-brand-primary-bg"] = prim
    fg = white if contrast(white, prim) >= 4.5 else ink
    lt["button-brand-primary-fg"] = lt["button-brand-primary-fg_hover"] = fg
    hL, hC, hH = rgb2oklch(hex2rgb(prim)[0])
    lt["button-brand-primary-bg_hover"] = rgb2hex(fit(hL - 0.05, hC, hH))
    # solid brand fills carry white marks
    solid = darken_until(prim, white) if fg == white else ink
    for k in ("bg-brand-solid", "bg-brand-primary", "border-brand-solid"):
        if k in lt: lt[k] = solid
    # brand text and selected nav text must read on white and on their tints
    for k in [n for n in lt if n.startswith("text-brand") or "selected-text" in n or "selected-icon" in n
              or n == "text-navigation-selected" or n == "logo-ink"]:
        if PROTECT.search(k) or AI_NAMES.search(k) and k != "logo-ink": continue
        bg = lt.get("bg-navigation-selected", white) if "nav" in k else white
        if k == "logo-ink": bg = white
        lt[k] = darken_until(lt[k], bg)
    # sidebar
    if client.get("sidebar") == "dark":
        side = rgb2hex(fit(0.225, min(pC, 0.07), pH))      # a deep shade of the brand, not a neutral black
        lt.update({"bg-navigation": side, "text-navigation-primary": "#ffffff",
                   "text-navigation-secondary": "#ffffffcc", "text-navigation-tertiary": "#ffffff99",
                   "text-navigation-quaternary": "#ffffff66", "bg-navigation-hover": "#ffffff14",
                   "border-navigation_10": "#ffffff1a", "border-navigation_5": "#ffffff0d",
                   "navbar-main-default-text": "#ffffffb3", "navbar-main-default-icon": "#ffffffb3",
                   "secondary-nav-main-default-text": "#ffffffb3", "secondary-nav-main-default-icon": "#ffffffb3"})
        sel = prim if contrast(prim, side) >= 3 else lighten_until(prim, side, 3)
        selfg = ink if contrast(ink, sel) >= 4.5 else "#ffffff"
        for k in ("bg-navigation-selected", "secondary-nav-main-selected-bg"):
            lt[k] = sel
        for k in ("text-navigation-selected", "navbar-main-selected-text", "navbar-main-selected-icon",
                  "secondary-nav-main-selected-text", "secondary-nav-main-selected-icon"):
            lt[k] = selfg
        lt["logo-ink"] = "#ffffff"

    # ---------- craft layer (since 1.8.0): headless-design neutrals, inks and rail ----------
    # Neutrals and inks are tinted from the client (neutral hue if given, else brand hue), as LGI's were from
    # Liberty Blue. Three inks only. The rail carries the brand; its selected item is a wash, never an accent fill.
    tH = cfg["neutral_hue"] if cfg["neutral_hue"] is not None else pH
    def tint(L, C): return rgb2hex(fit(L, C, tH))
    lt.update({
        "text-primary": tint(0.225, 0.028), "text-secondary": tint(0.435, 0.026), "text-tertiary": tint(0.545, 0.022),
        "text-quaternary": tint(0.645, 0.018), "text-placeholder": tint(0.63, 0.018),
        "bg-primary": "#ffffff", "bg-primary_hover": tint(0.978, 0.004), "bg-workspace": tint(0.958, 0.005),
        "bg-secondary": tint(0.97, 0.004), "bg-tertiary": tint(0.938, 0.007), "bg-quaternary": tint(0.905, 0.009),
        "border-primary": tint(0.83, 0.010), "border-secondary": tint(0.905, 0.007), "border-tertiary": tint(0.94, 0.005),
        "avatar-bg": tint(0.915, 0.012), "avatar-fg": tint(0.40, 0.03),
    })
    lt["ai-dot"] = lt.get("icon-ai", lt.get("text-ai", "#C99A1E"))
    aH = cfg["ai_hue"] if cfg["ai_hue"] is not None else rgb2oklch(hex2rgb(lt["ai-dot"])[0])[2]
    lt["ai-mark"] = rgb2hex(fit(0.935, 0.055, aH))      # the AI logo's muted circle (LGI: #F5E9B8)
    lt["bg-ai"] = lt["bg-secondary"]
    # the AI card is a brand-solid block, except where the brand is red, orange or too light for white text: there it would read as an alarm or not read at all, so it takes a deep ink
    if (pC > 0.06 and (pH < 60 or pH > 345)) or contrast("#ffffff", prim) < 4.5: lt["kt-ai-bg"] = tint(0.30, 0.035)
    if client.get("sidebar") == "dark":
        lt["rail-sel"] = "#ffffff1f"
        for k in ("bg-navigation-selected", "secondary-nav-main-selected-bg"): lt[k] = "#ffffff1f"
        for k in ("text-navigation-selected", "navbar-main-selected-text", "navbar-main-selected-icon",
                  "secondary-nav-main-selected-text", "secondary-nav-main-selected-icon"): lt[k] = "#ffffff"
    else:
        lt["bg-navigation"] = tint(0.925, 0.012)
        lt["rail-sel"] = "#ffffff"
        for k in ("bg-navigation-selected", "secondary-nav-main-selected-bg"): lt[k] = "#ffffff"
        for k in ("text-navigation-selected", "navbar-main-selected-text", "navbar-main-selected-icon",
                  "secondary-nav-main-selected-text", "secondary-nav-main-selected-icon"): lt[k] = lt["text-primary"]

    # ---------- audit ----------
    pairs = [("text-primary", "bg-primary"), ("text-primary", "bg-workspace"),
             ("text-secondary", "bg-primary"), ("text-tertiary", "bg-primary"),
             ("text-brand-primary", "bg-primary"), ("button-brand-primary-fg", "button-brand-primary-bg"),
             ("text-primary_on-brand", "bg-brand-solid"), ("text-ai", "bg-primary"), ("text-ai", "bg-ai"),
             ("text-navigation-selected", "bg-navigation-selected"),
             ("secondary-nav-main-selected-text", "secondary-nav-main-selected-bg"),
             ("text-navigation-primary", "bg-navigation")]
    rows, fails = [], 0
    for th, tbl in (("light", lt), ("dark", dk)):
        for f, b in pairs:
            if f in tbl and b in tbl and len(tbl[f].lstrip("#")) == 6 and len(tbl[b].lstrip("#")) == 6:
                r = contrast(tbl[f], tbl[b]); ok = r >= 4.5
                fails += 0 if ok else 1
                rows.append(f"| {th} | {f} | {b} | {tbl[f]} on {tbl[b]} | {r:.2f} | {'pass' if ok else 'FAIL'} |")

    # ---------- write ----------
    out = args.out
    os.makedirs(os.path.join(out, "fonts"), exist_ok=True)
    def block(sel, tbl, extra=""):
        return sel + " {\n" + "".join(f"  --{k}: {v};\n" for k, v in tbl.items()) + extra + "}\n"
    other = ""
    ty = tokens["type"]["families"]
    other += "".join(f"  --font-{k}: {v};\n" for k, v in ty.items())
    for grp in ("spacing", "radius", "duration", "easing"):
        for t in tokens.get(grp, {}).get("tokens", []):
            if isinstance(t.get("value"), str): other += f"  --{t['name']}: {t['value']};\n"
    sh_light, sh_dark = "", ""
    for t in tokens.get("shadow", {}).get("tokens", []):
        v = t["value"]
        if isinstance(v, dict):
            sh_light += f"  --{t['name']}: {v.get('light')};\n"
            if v.get("dark"): sh_dark += f"  --{t['name']}: {v['dark']};\n"
        else:
            sh_light += f"  --{t['name']}: {v};\n"
    css = f"/* {client.get('name','Client')} · Orbit ES — generated by theme.py from Maison Aurelle · Orbit ES */\n"
    css += block(":root", lt, other + sh_light)
    css += block('[data-theme="dark"]', dk, sh_dark)
    open(os.path.join(out, "tokens.css"), "w").write(css)

    faces = ""
    for f in tokens["type"]["fonts"]:
        if not CRAFT_KEEP_ORBIT_FONTS: continue   # Orbit's Geist/Spectral/JetBrains/Material are replaced by the craft pair
        shutil.copy(os.path.join(BASE, f["file"]), os.path.join(out, f["file"]))
        faces += (f"@font-face{{font-family:'{f['family']}';src:url('{f['file']}') format('woff2');"
                  f"font-weight:{f['weight']};font-style:{f['style']};font-display:swap}}\n")
    # craft fonts (since 1.8.0): Figtree for text, Azeret Mono Light for ids — the LGI final-demo pair
    for fam, fn, w in (("Figtree", "Figtree-Variable.woff2", "300 800"), ("Figtree", "Figtree-Variable-ext.woff2", "300 800"),
                       ("Azeret Mono", "AzeretMono-300.woff2", "300"), ("Azeret Mono", "AzeretMono-400.woff2", "400")):
        shutil.copy(os.path.join(CRAFT, "fonts", fn), os.path.join(out, "fonts", fn))
        faces += f"@font-face{{font-family:'{fam}';src:url('fonts/{fn}') format('woff2');font-weight:{w};font-style:normal;font-display:swap}}\n"
    open(os.path.join(out, "fonts.css"), "w").write(faces)
    # bundle = Orbit components + craft layer; Material Symbols replaced by Lucide line icons
    bcss = open(os.path.join(BASE, "components", "bundle.css")).read()
    bcss = re.sub(r"@import url\('https://fonts\.googleapis\.com/css2\?family=Material\+Symbols[^)]*\);", "", bcss)
    open(os.path.join(out, "bundle.css"), "w").write(bcss + "\n" + open(os.path.join(CRAFT, "craft.css")).read())
    open(os.path.join(out, "bundle.js"), "w").write(open(os.path.join(BASE, "components", "bundle.js")).read()
                                                    + "\n" + open(os.path.join(CRAFT, "icons.js")).read()
                                                    + "\n" + open(os.path.join(CRAFT, "craft-check.js")).read()
                                                    + "\n" + open(os.path.join(CRAFT, "assist-tab.js")).read()
                                                    + "\n" + open(os.path.join(CRAFT, "unslop.js")).read()
                                                    + "\n" + "(function(){var h=document.documentElement;h.dataset.surface=%s;h.dataset.archetype=%s;h.dataset.client=%s;})();"
                                                    % (json.dumps(client.get("surface", "tone")), json.dumps(client.get("archetype", "")), json.dumps(client.get("name", ""))))
    if client.get("logo") and os.path.exists(client["logo"]):
        ext = os.path.splitext(client["logo"])[1] or ".png"
        shutil.copy(client["logo"], os.path.join(out, "logo" + ext))
    json.dump({"client": client, "light": lt, "dark": dk}, open(os.path.join(out, "theme.json"), "w"), indent=1)
    open(os.path.join(out, "audit.md"), "w").write(
        f"# Contrast audit — {client.get('name','')}\n\n| theme | text | on | colours | ratio | result |\n|---|---|---|---|---|---|\n"
        + "\n".join(rows) + f"\n\n{fails} fail(s).\n")
    print(f"tokens.css, fonts.css, bundle.css/js, audit.md written to {out} — {fails} contrast fail(s)")
    sys.exit(1 if fails else 0)

if __name__ == "__main__":
    main()
