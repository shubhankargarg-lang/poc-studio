/* CraftCheck — in-page audit of the headless-design craft rules (since skill 1.8.0).
   Run in the page on every screen:  CraftCheck.run()  → { fails: [...], warns: [...] }
   Fails: drop shadow on an in-page surface, weight above 500, a serif face, uppercase text above 11.5px, a coloured edge (2px+ coloured side border), a tinted pill (saturated fill behind same-hue text).
   Also fails (headless self-review): separate stat cards in a row, an empty titled panel, a rail too close in tone
   to the content, menu rows not inset, placeholder data.
   Fails also: exclamation marks, full stops on labels and buttons, uppercase stat labels or headers, sparklines in stat cards. Warns: more than 7 text sizes on screen, more than 3 red status chips, long placeholders, hype words, a greeting as a page title off the home, more than 6 accent-coloured fills, more than 2 red count bubbles. */
(function () {
  function rgb(s) { var m = (s || "").match(/rgba?\(([^)]+)\)/); if (!m) return null; var p = m[1].split(",").map(parseFloat);
    return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 }; }
  function hsl(c) { var r = c.r / 255, g = c.g / 255, b = c.b / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, s = 0, h = 0;
    if (mx !== mn) { var d = mx - mn; s = l > .5 ? d / (2 - mx - mn) : d / (mx + mn);
      h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; }
    return { h: h, s: s, l: l }; }
  function sat(c) { if (!c || c.a < .2) return false; var x = hsl(c); return x.s > .28 && x.l > .12 && x.l < .93; }
  function name(e) { var c = (e.getAttribute("class") || "").split(/\s+/).filter(Boolean).slice(0, 2).join("."); return e.tagName.toLowerCase() + (c ? "." + c : ""); }
  function visible(e) { var r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < innerHeight * 3; }
  function ownText(e) { for (var n = e.firstChild; n; n = n.nextSibling) if (n.nodeType === 3 && n.textContent.trim()) return true; return false; }
  function run(root) {
    root = root || document.body; var fails = [], warns = [], sizes = {}, accents = 0, seen = {};
    function add(list, rule, e) { var k = rule + "|" + name(e); if (seen[k]) return; seen[k] = 1; list.push(rule + ": " + name(e)); }
    var skip = ".leaflet-container, .es-viewer__page, svg, .es-av, img, iframe";
    root.querySelectorAll("*").forEach(function (e) {
      if (!visible(e) || e.closest(skip)) return;
      var s = getComputedStyle(e), txt = ownText(e);
      if (txt) {
        var w = parseInt(s.fontWeight, 10); if (w > 500) add(fails, "weight " + w, e);
        var ff = s.fontFamily.split(",")[0].replace(/["']/g, "").trim().toLowerCase();
        if (/spectral|georgia|serif$|times/.test(ff) && ff !== "sans-serif") add(fails, "serif face", e);
        if (s.textTransform === "uppercase" && parseFloat(s.fontSize) > 11.5) add(fails, "uppercase above 11.5px", e);
        if (!(e.offsetWidth < 22 && (e.textContent || "").trim().length <= 3)) sizes[s.fontSize] = 1;   // count badges and pips are not text sizes
        var bg = rgb(s.backgroundColor), fg = rgb(s.color);
        if (sat(bg) && sat(fg) && Math.abs(hsl(bg).h - hsl(fg).h) < 25 && hsl(bg).l > .7) add(fails, "tinted pill", e);
      }
      ["Top", "Right", "Bottom", "Left"].forEach(function (side) {
        var bw = parseFloat(s["border" + side + "Width"]), st = s["border" + side + "Style"], bc = rgb(s["border" + side + "Color"]);
        if (st === "none" || !bw || !bc || bc.a < .05) return;
        if (bw >= 2 && sat(bc) && !/input|textarea|select/i.test(e.tagName)) add(fails, "coloured edge (" + side.toLowerCase() + ")", e);
      });
      var b = rgb(s.backgroundColor); if (sat(b) && (e.offsetWidth * e.offsetHeight) > 300) accents++;
    });
    // --- self-review rules (headless-design) ---
    function lumOf(c) { if (!c) return 1; function f(v) { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); } return .2126 * f(c.r) + .7152 * f(c.g) + .0722 * f(c.b); }
    function boxy(e) { var s = getComputedStyle(e); return (s.boxShadow !== "none" || parseFloat(s.borderTopWidth) > 0) && parseFloat(s.borderTopLeftRadius) >= 8; }
    // separate stat cards in a row
    root.querySelectorAll("*").forEach(function (p) {
      if (!visible(p) || p.children.length < 3 || p.closest(skip)) return;
      var kids = Array.prototype.slice.call(p.children).filter(visible);
      if (kids.length < 3 || kids.length > 6) return;
      var stat = kids.filter(function (k) { if (!boxy(k)) return false; var big = false;
        k.querySelectorAll("*").forEach(function (x) { if (ownText(x) && parseFloat(getComputedStyle(x).fontSize) >= 20 && /[0-9]/.test(x.textContent)) big = true; });
        return big && k.textContent.trim().length < 120; });
      if (stat.length >= 3 && stat.length === kids.length) add(fails, "separate stat cards (use one strip)", p);
    });
    // empty titled panels
    root.querySelectorAll("*").forEach(function (e) {
      if (!visible(e) || !boxy(e) || e.closest(skip) || e.offsetHeight < 60) return;
      var t = e.textContent.replace(/\s+/g, " ").trim();
      var h = e.querySelector("h1,h2,h3,h4,[class*='__hd']"); if (!h) return;
      var rest = t.replace(h.textContent.replace(/\s+/g, " ").trim(), "").trim();
      if (rest === "" || rest === "0") add(fails, "empty titled panel", e);
    });
    // rail tone vs content
    var rail = root.querySelector(".es-rail"), main = root.querySelector(".es-layout__main, .ux-main");
    if (rail && main && visible(rail)) { var d = Math.abs(lumOf(rgb(getComputedStyle(rail).backgroundColor)) - lumOf(rgb(getComputedStyle(main).backgroundColor)));
      if (d < .04) add(fails, "rail tone too close to the content", rail); }
    // menu rows inset from the popover edge
    root.querySelectorAll(".es-menu .es-mi").forEach(function (mi) { if (!visible(mi)) return; var m = mi.closest(".es-menu").getBoundingClientRect(), r = mi.getBoundingClientRect();
      if (r.left - m.left < 3) add(fails, "menu row not inset", mi); });
    // placeholder data
    var filler = /\b(Lorem ipsum|Company [A-D]|Acme|John Doe|Jane Doe|Test User|Item \d+|Task \d+)\b/i;
    root.querySelectorAll("*").forEach(function (e) { if (visible(e) && ownText(e) && filler.test(e.textContent)) add(fails, "placeholder data", e); });
    // assistant entry must be the right-edge tab, never a floating round button
    root.querySelectorAll("button, a, [role=button]").forEach(function (e) {
      if (!visible(e)) return; var cs = getComputedStyle(e), r = e.getBoundingClientRect();
      if (cs.position === "fixed" && r.width < 72 && Math.abs(r.width - r.height) < 6 && parseFloat(cs.borderRadius) >= r.width / 3 &&
          r.right > innerWidth - 120 && r.bottom > innerHeight - 120) add(fails, "floating assistant button (use the right-edge tab)", e);
    });
    // the assistant pane overlays the page; it never pushes it
    root.querySelectorAll(".ux-pane, .es-copilot").forEach(function (e) {
      if (!visible(e) || e.offsetWidth < 100) return; var q = e.closest(".ux-pane") || e, cs = getComputedStyle(q);
      if (cs.position !== "fixed" && cs.position !== "absolute") add(fails, "assistant pane pushes the page (make it an overlay)", q);
    });
    // in the default "tone" surface, a card or pane in the page has no outline: tone separates it, lines live inside it
    if (document.documentElement.getAttribute("data-surface") !== "hairline") {
      root.querySelectorAll(".es-layout__main, .ux-main, .es-tcard, .es-card, .es-pane, .es-details, .es-xstats, .es-acard, .es-pcard, .ux-card, .es-xsug, [class*=card]:not(.es-tag):not(button)").forEach(function (e) {
        if (!visible(e) || e.offsetWidth < 120 || e.offsetHeight < 48) return;
        var cs = getComputedStyle(e), pos = cs.position; if (pos === "fixed" || pos === "absolute") return;
        var ring = cs.boxShadow.split(/,(?![^(]*\))/).some(function (q) { return /inset/.test(q) && /(^|\s)0px 0px 0px [0-9.]+px/.test(q) && !/rgba\([^)]*,\s*0\)/.test(q) && !/transparent/.test(q); });
        var bw = ["Top", "Right", "Bottom", "Left"].filter(function (k) { return parseFloat(cs["border" + k + "Width"]) > 0 && cs["border" + k + "Style"] !== "none" && (rgb(cs["border" + k + "Color"]) || { a: 0 }).a !== 0; }).length;
        if (ring || bw >= 3) add(fails, "outlined card or pane (separate it from the page by tone; keep lines inside it)", e);
      });
    }
    // drop shadows on in-page surfaces (LGI flat finish: hairline rings and 0.5px separators only)
    root.querySelectorAll("*").forEach(function (e) {
      if (!visible(e)) return; var cs = getComputedStyle(e), bs = cs.boxShadow;
      if (!bs || bs === "none" || cs.position === "fixed" || cs.position === "absolute") return;
      if (e.closest(".es-menu,.es-popover,.es-tooltip,.es-modal,.es-pmodal,.es-fmodal,.es-cmodal,.es-drawer,.es-copilot,.ux-pane,[role=dialog],[role=menu]")) return;
      var parts = bs.split(/,(?![^(]*\))/);
      for (var k = 0; k < parts.length; k++) { var q = parts[k]; if (/inset/.test(q)) continue;
        var nums = (q.replace(/rgba?\([^)]*\)/g, "").match(/-?[\d.]+px/g) || []).map(parseFloat);
        if (nums.length >= 3 && nums[2] > 0.5) { add(fails, "drop shadow on a surface", e); break; } }
    });
    // ---- copy and status rules adopted from unslop (Damir Sokolovsky, CC BY 4.0) ----
    var CHROME = "button, th, label, h1, h2, h3, h4, .es-tag, .es-xstat small, .es-btn, [class*=__title], [class*=__hd] b";
    root.querySelectorAll(CHROME).forEach(function (e) {
      if (!visible(e)) return; var t = (e.innerText || "").trim(); if (!t || t.length > 80) return;
      if (/!/.test(t)) add(fails, "exclamation mark in interface text", e);
      if (/[^.]\.$/.test(t) && !/\.\s/.test(t) && !/\b(etc|inc|ltd|co|no|vs)\.$/i.test(t)) add(fails, "full stop at the end of a label or button", e);
    });
    root.querySelectorAll(".es-xstat small, th").forEach(function (e) {
      if (visible(e) && getComputedStyle(e).textTransform === "uppercase") add(fails, "uppercase stat label or table header (use sentence case)", e);
    });
    var upperN = 0;
    root.querySelectorAll("body *").forEach(function (e) {
      if (!visible(e) || e.children.length || !(e.textContent || "").trim() || getComputedStyle(e).textTransform !== "uppercase") return;
      if (e.closest("td, [role=row], .es-xrow")) add(fails, "uppercase meta in a table or list row (use sentence case)", e); else upperN++;
    });
    if (upperN > 4) warns.push(upperN + " uppercase labels on screen (keep small caps for a rare section label; use sentence case)");
    root.querySelectorAll("[class*=stat] svg, [class*=kpi] svg").forEach(function (e) {
      if (visible(e) && e.getBoundingClientRect().width > 40 && !e.classList.contains("is-trend")) add(fails, "sparkline in a stat card (stat cards are numbers; put the trend in one chart)", e);
    });
    // AI chat: both sides in message bubbles, the AI left and the person right
    root.querySelectorAll(".es-amsg__body, .kt-ans, .es-umsg, .kt-say").forEach(function (e) {
      if (!visible(e)) return; var c = getComputedStyle(e), r = e.getBoundingClientRect(), box = (e.closest(".in, .es-copilot__bd, .th, .es-convo") || e.parentElement.parentElement).getBoundingClientRect();
      if (/rgba\(0, 0, 0, 0\)|transparent/.test(c.backgroundColor) || parseFloat(c.borderTopLeftRadius) < 8) add(fails, "chat message without a bubble", e);
      if (box.width > r.width + 60) { var left = r.left - box.left < box.right - r.right, me = /umsg|kt-say/.test(e.className);
        if (left === me) add(fails, me ? "the person's message is not on the right" : "the AI's message is not on the left", e); }
    });
    var redTags = [].filter.call(root.querySelectorAll(".es-tag--error"), visible).length;
    if (redTags > 3) warns.push(redTags + " red status chips (red only for real risk or errors; to-do states are neutral)");
    root.querySelectorAll("input[placeholder]").forEach(function (e) {   // search fields only; an assistant prompt may carry a longer hint
      var ph = e.placeholder.trim(), isSearch = e.type === "search" || /^search\b/i.test(ph) || !!(e.closest(".es-field") && /search/.test((e.closest(".es-field").textContent || "") + (e.closest(".es-field").innerHTML || "")));
      if (visible(e) && isSearch && !e.closest(".es-copilot, .ux-pane, .es-pill-input, .es-composer, .es-xcomposer") && ph.split(/\s+/).length > 3) warns.push('long search placeholder "' + ph + '" (keep it to "Search")');
    });
    var body = (root.innerText || "");
    var hype = body.match(/\b(supercharge\w*|seamless\w*|unlock\w*|magic(al)?|revolutioni[sz]\w*|game[- ]chang\w*|effortless\w*|cutting[- ]edge|AI[- ]powered|next[- ]gen)\b/gi);
    if (hype) warns.push("hype words: " + Array.from(new Set(hype.map(function (h) { return h.toLowerCase(); }))).join(", ") + " (say what the thing does)");
    root.querySelectorAll("h1").forEach(function (e) {
      if (visible(e) && /^(good (morning|afternoon|evening)|welcome( back)?|hello|hi|hey)\b/i.test((e.innerText || "").trim()) && !document.documentElement.hasAttribute("data-home") && !(window.App && App.route && /^(home|today)$/.test(App.route.page || App.route)))
        warns.push('greeting as the page title "' + e.innerText.trim() + '" (fine on the agent home only; elsewhere name the page)');
    });
    // red bubbles
    var reds = 0; root.querySelectorAll("*").forEach(function (e) { if (!visible(e) || e.offsetWidth > 24) return; var c = rgb(getComputedStyle(e).backgroundColor); if (c && c.a > .5) { var x = hsl(c); if ((x.h < 12 || x.h > 345) && x.s > .5) reds++; } });
    if (reds > 2) warns.push(reds + " red count bubbles (keep red for true unread counts)");
    var n = Object.keys(sizes).length;
    if (n > 7) warns.push(n + " text sizes on screen (keep to 7 or fewer: 11, 12, 13, 14, 15, 28 and one display size)");
    if (accents > 6) warns.push(accents + " saturated fills on screen (keep to about 6)");
    return { fails: fails, warns: warns };
  }
  window.CraftCheck = { run: run };
})();
