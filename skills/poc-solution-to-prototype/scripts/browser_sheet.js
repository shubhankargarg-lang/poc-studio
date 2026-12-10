/* Real photos into the workspace through the person's own browser (Claude in Chrome), as a contact sheet.
   The cloud workspace cannot reach image hosts and page downloads are often blocked; a screenshot always comes back
   as a file in this workspace. So: lay the chosen images out in a fixed grid on the image host's own page, take ONE
   screenshot with save_to_disk, and cut the tiles out with scripts/sheet_cut.py. See references/imagery.md.

   1. Open a page on the site that serves the images (the library's own site, or the client's site for its product
      images): a site's content policy allows its own image host.
   2. Set window.POC_SHEET, then run this file's text with the javascript tool:
        window.POC_SHEET = { w: 256, h: 256, items: [ { name: "person-<cast id>.jpg", url: "<direct image URL>", pos: "50% 30%" }, … ] }
      One sheet = one tile size (people 256×256; things 480×360; logos 240×120 with fit "contain").
      Give each URL at about twice the tile size (use the host's own width/crop parameters). pos sets the focal point
      (default "50% 30%", which keeps faces in frame). The page is replaced by the grid; reload it afterwards.
   3. Screenshot the tab with save_to_disk: true; the result names the saved file.
   4. python3 scripts/sheet_cut.py <saved file> --layout '<the JSON this returned>' --out build/app/assets
   Returns the layout JSON (names and CSS positions only). More items than fit in one screen come back as "rest";
   run again with those. */
(async () => {
  const S = window.POC_SHEET; if (!S || !S.items) return "Set window.POC_SHEET first";
  const gap = 8, pad = 8, W = innerWidth, H = innerHeight;
  const cols = Math.max(1, Math.floor((W - 2 * pad + gap) / (S.w + gap))), rows = Math.max(1, Math.floor((H - 2 * pad + gap) / (S.h + gap)));
  const fit = S.items.slice(0, cols * rows), rest = S.items.slice(cols * rows).map(x => x.name);
  document.documentElement.style.cssText = "margin:0;background:#fff"; document.body.style.cssText = "margin:0;background:#fff;overflow:hidden";
  document.body.innerHTML = ""; const g = document.createElement("div");
  g.style.cssText = `position:fixed;inset:0;z-index:2147483647;background:#fff;display:grid;grid-template-columns:repeat(${cols},${S.w}px);grid-auto-rows:${S.h}px;gap:${gap}px;padding:${pad}px`;
  document.body.appendChild(g);
  const tiles = fit.map((it, i) => {
    const url = it.url;
    const d = document.createElement("div"); d.style.cssText = `width:${S.w}px;height:${S.h}px;overflow:hidden;background:${(it.fit || S.fit) === "contain" ? "#fff" : "#eee"}`;
    const im = new Image(); im.style.cssText = `width:100%;height:100%;object-fit:${it.fit || S.fit || "cover"};object-position:${it.pos || "50% 30%"}`; im.src = url;
    d.appendChild(im); g.appendChild(d);
    return { name: it.name, x: pad + (i % cols) * (S.w + gap), y: pad + Math.floor(i / cols) * (S.h + gap), w: S.w, h: S.h, im };
  });
  await Promise.all(tiles.map(t => t.im.decode().catch(() => (t.failed = true))));
  return JSON.stringify({ cssWidth: W, tiles: tiles.map(t => ({ name: t.name, x: t.x, y: t.y, w: t.w, h: t.h, failed: !!t.failed })), rest });
})();
