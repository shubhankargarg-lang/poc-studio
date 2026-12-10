#!/usr/bin/env python3
"""Fetch a client's logo from the internet.

Usage:
  python3 scripts/fetch_logo.py --url <image url found on Google> --out build/logo   (preferred)
  python3 scripts/fetch_logo.py --domain mccain.com --out build/logo                 (fallback)

Preferred route: search Google Images for "<client> logo svg" in a browser, open the official
result (client site, Wikimedia Commons, press kit) and download it directly, or pass its URL here.
--domain:
Tries, in order, and keeps every candidate it gets so you can pick:
  1. the site's HTML: <img> whose src/alt/class mentions "logo", inline <svg> in the header,
     <link rel="apple-touch-icon">, <link rel="icon">, <meta property="og:image">
  2. Google's favicon service at 256 px (small mark only — a last resort)
Writes candidates to OUT/ and OUT/candidates.json, and picks the best into OUT/logo.<ext>
(vector first, then the largest raster that is not a photo).

Exit code 2 = no network from this machine. Then use the browser route described in
references/design-system.md (download in a browser, stage the file, re-run theme.py with "logo").
Always LOOK at the chosen file before using it, and prefer an official vector from the client.
"""
import argparse, json, os, re, sys, urllib.parse, urllib.request

UA = {"User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 14_0) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36"}

def get(url, timeout=15):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.read(), r.headers.get("Content-Type", "")

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--domain")
    ap.add_argument("--url", help="direct image URL (e.g. found via Google Images)")
    ap.add_argument("--out", required=True)
    a = ap.parse_args()
    if not (a.domain or a.url): ap.error("give --url or --domain")
    os.makedirs(a.out, exist_ok=True)
    if a.url:
        try:
            data, ct = get(a.url)
        except Exception as e:
            print(f"Cannot download {a.url}: {e}\nNo network here — download it in the browser and stage it.", file=sys.stderr)
            sys.exit(2)
        path = urllib.parse.urlparse(a.url).path.lower()
        ext = "svg" if ("svg" in ct or path.endswith(".svg") or data.lstrip()[:200].find(b"<svg") >= 0) else \
              "png" if ("png" in ct or path.endswith(".png")) else "webp" if "webp" in ct else "jpg"
        out = os.path.join(a.out, "logo." + ext)
        open(out, "wb").write(data)
        print(f"Saved {out} ({len(data)} bytes). Look at it before using it.")
        return
    base = a.domain if a.domain.startswith("http") else "https://" + a.domain
    cands = []
    try:
        html, _ = get(base)
        html = html.decode("utf8", "ignore")
    except Exception as e:
        print(f"Cannot reach {base}: {e}\nNo network here — use the browser route.", file=sys.stderr)
        sys.exit(2)

    def add(u, kind):
        if not u or u.startswith("data:"): return
        cands.append({"url": urllib.parse.urljoin(base, u.strip()), "kind": kind})

    for m in re.finditer(r"<img[^>]+>", html, re.I):
        tag = m.group(0)
        if re.search(r"logo", tag, re.I):
            s = re.search(r'\b(?:src|data-src)=["\']([^"\']+)', tag, re.I)
            if s: add(s.group(1), "img-logo")
    for rel, kind in (("apple-touch-icon", "touch-icon"), ("icon", "favicon")):
        for m in re.finditer(r'<link[^>]+rel=["\'][^"\']*%s[^"\']*["\'][^>]*>' % rel, html, re.I):
            h = re.search(r'href=["\']([^"\']+)', m.group(0), re.I)
            if h: add(h.group(1), kind)
    og = re.search(r'<meta[^>]+property=["\']og:image["\'][^>]+content=["\']([^"\']+)', html, re.I)
    if og: add(og.group(1), "og-image")
    svg = re.search(r"<header[\s\S]{0,4000}?(<svg[\s\S]+?</svg>)", html, re.I)
    if svg:
        p = os.path.join(a.out, "inline-header.svg"); open(p, "w").write(svg.group(1))
        cands.append({"url": "inline", "kind": "inline-svg", "file": p, "bytes": len(svg.group(1))})
    host = urllib.parse.urlparse(base).netloc
    add(f"https://www.google.com/s2/favicons?domain={host}&sz=256", "favicon-service")

    rank = {"img-logo": 0, "inline-svg": 1, "touch-icon": 2, "og-image": 4, "favicon": 3, "favicon-service": 5}
    for i, c in enumerate(cands):
        if c.get("file"): continue
        try:
            data, ct = get(c["url"])
            ext = ".svg" if "svg" in ct or c["url"].lower().endswith(".svg") else \
                  ".png" if "png" in ct else ".jpg" if "jpeg" in ct else ".webp" if "webp" in ct else \
                  ".ico" if "icon" in ct else os.path.splitext(urllib.parse.urlparse(c["url"]).path)[1] or ".bin"
            p = os.path.join(a.out, f"cand-{i:02d}-{c['kind']}{ext}")
            open(p, "wb").write(data)
            c.update(file=p, bytes=len(data), type=ct)
        except Exception as e:
            c["error"] = str(e)
    ok = [c for c in cands if c.get("file")]
    ok.sort(key=lambda c: (not c["file"].endswith(".svg"), rank.get(c["kind"], 9), -c.get("bytes", 0)))
    json.dump(cands, open(os.path.join(a.out, "candidates.json"), "w"), indent=1)
    if not ok:
        print("No logo candidates downloaded — use the browser route.", file=sys.stderr); sys.exit(3)
    best = ok[0]
    ext = os.path.splitext(best["file"])[1]
    dest = os.path.join(a.out, "logo" + ext)
    with open(best["file"], "rb") as s, open(dest, "wb") as d: d.write(s.read())
    print(f"Picked {best['kind']} → {dest} ({best.get('bytes')} bytes). {len(ok)} candidates in {a.out}. LOOK at it before use.")

if __name__ == "__main__":
    main()
