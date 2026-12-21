/* Starter shell — built only from Orbit ES components.
   Keep the shell; replace the screens. Write one screen-<name>.js per nav item, events.js for story events
   (Store.queue with a when-guard), and finish with zz-boot.js (App.render()).
   Shell (ui-anatomy.md): cover → PlatformRail (logo, desks, updates, avatar) · bell top right of every page header · fluid page · assistant tab on the right edge.
   Parts: PageHeader, StatCard row, analysis cards, StandardTable (two-line cells), Drawer, decision cards, Toast with Undo.
   Data comes only from window.DATA_PACK through Store; state survives reloads; story events wait for "Check for updates". */
(function () {
  var D = window.DATA_PACK;
  Store.init(D);
  Store.set("entered", false);
  var DATA_VERSION = "demo-1";   // bump before a demo to send every viewer back to the clean demo data
  Store.persist((D.meta.client + "-" + D.meta.product).toLowerCase().replace(/\W+/g, "-") + "-" + DATA_VERSION);

  var KEY = (D.meta.client + "-" + D.meta.product).toLowerCase().replace(/\W+/g, "-") + "-" + DATA_VERSION;
  var ic = function (n, cls) { return '<span class="es-ic ' + (cls || "") + '" aria-hidden="true">' + n + "</span>"; };
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  // Money follows the pack: meta.locale (e.g. "en-IN", "en-US", "de-DE") and meta.currency (e.g. "INR", "USD", "EUR").
  var LOC = D.meta.locale || "en-US", CUR = D.meta.currency || "USD";
  function money(n) { return new Intl.NumberFormat(LOC, { style: "currency", currency: CUR, maximumFractionDigits: 0 }).format(Math.round(n)); }
  function moneyShort(n) { return new Intl.NumberFormat(LOC, { style: "currency", currency: CUR, notation: "compact", maximumFractionDigits: 1 }).format(n); }
  var inr = money, lakh = moneyShort;   // older names kept so screens written against them still work
  function q(s) { return "'" + String(s).replace(/\\/g, "\\\\").replace(/'/g, "\\'") + "'"; }

  var App = window.App = { ic: ic, esc: esc, money: money, moneyShort: moneyShort, inr: inr, lakh: lakh, q: q, screens: {}, ui: {}, route: { page: null }, tableCfg: {} };

  // ---------------------------------------------------------------- imagery (references/imagery.md)
  // Files live in build/app/assets and arrive as window.ASSETS[name]. Missing files fall back to initials / monogram.
  function assetFor(names) { var A = window.ASSETS || {}; for (var i = 0; i < names.length; i++) if (names[i] && A[names[i]]) return A[names[i]]; return null; }
  function slug(s) { return String(s || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }
  function inits(n) { var p = String(n || "").trim().split(/\s+/); return ((p[0] || "")[0] || "") + (p.length > 1 ? p[p.length - 1][0] : ""); }
  // person: {id, name, photo?}  ->  <img> avatar, or the DS initials avatar
  App.avatar = function (person, size) {
    size = size || 32; var src = assetFor([person.photo, "person-" + slug(person.id) + ".png", "person-" + slug(person.id) + ".jpg", "person-" + slug(person.id) + ".svg", "person-" + slug(person.name) + ".svg"]);
    return src ? '<img class="es-av" src="' + src + '" alt="' + esc(person.name) + '" style="width:' + size + "px;height:" + size + 'px;border-radius:50%;object-fit:cover;flex:none">'
      : '<span class="es-av es-av--32 es-av--grey" style="width:' + size + "px;height:" + size + 'px;flex:none">' + esc(inits(person.name).toUpperCase()) + "</span>";
  };
  // org: {id, name, logo?}  ->  logo or generated mark
  App.logo = function (org, size) {
    size = size || 24; var src = assetFor([org.logo, "org-" + slug(org.id) + ".png", "org-" + slug(org.id) + ".svg", "org-" + slug(org.name) + ".svg"]);
    return src ? '<img src="' + src + '" alt="' + esc(org.name) + '" style="width:' + size + "px;height:" + size + 'px;object-fit:contain;border-radius:6px;flex:none">'
      : '<span class="es-av es-av--32" style="width:' + size + "px;height:" + size + 'px;border-radius:6px;flex:none">' + esc(inits(org.name).toUpperCase()) + "</span>";
  };
  // thing: a record with {id, photo?}  ->  photo or category illustration, or nothing
  App.thing = function (rec, w, h) {
    var src = assetFor([rec.photo, "thing-" + slug(rec.id) + ".png", "thing-" + slug(rec.id) + ".jpg", "thing-" + slug(rec.id) + ".svg"]);
    return src ? '<img src="' + src + '" alt="' + esc(rec.name || rec.id) + '" style="width:' + (w || 120) + "px;height:" + (h || 90) + 'px;object-fit:cover;border-radius:var(--radius-lg);flex:none">' : "";
  };
  App.personById = function (id) { return (D.cast || D.personas || []).filter(function (p) { return p.id === id; })[0] || { id: id, name: id }; };

  // ---------------------------------------------------------------- persona scope
  App.persona = function () { var id = Store.get("persona"); return D.personas.filter(function (p) { return p.id === id; })[0] || D.personas[0]; };
  // two apps on one data pack: a persona belongs to an app ("app", or customer / staff from "cust"). The cover opens an app; the avatar menu switches people inside it only.
  App.appOf = function (p) { return p.app || (p.cust ? "customer" : "staff"); };
  App.apps = function () { return D.personas.map(App.appOf).filter(function (a, i, l) { return l.indexOf(a) === i; }); };
  App.hasAsk = function () { var p = App.persona(); return p.assistant != null ? !!p.assistant : !p.cust && p.device !== "phone"; };
  App.inScope = function (rec) {
    var sc = App.persona().scope; if (!sc) return true;
    if (rec.branch && rec.branch === sc.branch) return true;
    if (!rec.branch || rec.city) return rec.city === sc.city;
    return false;
  };
  

  // ---------------------------------------------------------------- routing (in memory; restored from the saved state)
  App.go = function (page, id, ui) {
    App.route = { page: page, id: id || null }; App.ui = ui || {};
    try { localStorage.setItem(KEY + "-route", JSON.stringify(App.route)); } catch (e) {}
    App.close(); var m = document.getElementById("main"); if (m) m.scrollTop = 0; render();
  };
  try { var saved = JSON.parse(localStorage.getItem(KEY + "-route") || "null"); if (saved && saved.page) App.route = saved; } catch (e) {}

  // nav per persona: an item shows for the personas it names; each persona lands on their first item
  App.nav = function () { var id = App.persona().id; return D.nav.filter(function (n) { return !n.personas || n.personas.indexOf(id) > -1; }); };
  App.fixRoute = function () {
    var root = String(App.route.page || "").split("-")[0], nav = App.nav();
    if (!nav.some(function (n) { return n.id === root; })) App.route = { page: (nav[0] || D.nav[0]).id, id: null };
  };

  // ---------------------------------------------------------------- render
  function render() {
    var s = Store.get(); App.fixRoute();
    var cover = document.getElementById("cover"), shell = document.getElementById("shell"), ask = document.getElementById("askBtn");
    if (!s.entered) { cover.innerHTML = App.cover(); cover.hidden = false; shell.hidden = true; ask.style.display = "none"; return; }
    cover.hidden = true; cover.innerHTML = ""; shell.hidden = false; ask.style.display = App.askOpen ? "none" : "";
    shell.classList.toggle("is-portal", App.persona().shell === "portal"); shell.classList.toggle("is-cust", !!App.persona().cust); shell.classList.toggle("is-phone", App.persona().device === "phone"); shell.classList.toggle("no-ask", !App.hasAsk()); shell.classList.toggle("is-labels", D.meta.rail !== "icons" && App.persona().shell !== "portal" && App.persona().device !== "phone");
    renderRail(s);
    var fn = App.screens[App.route.page] || function () { return App.title("Screen not built: " + esc(App.route.page)); };
    document.documentElement.toggleAttribute("data-home", App.route.page === "home");   // a greeting title is allowed on the agent home only (craft.md §10)
    var main = document.getElementById("main"), y = main.scrollTop;
    main.innerHTML = '<div class="ux-page' + (App.fullHeight ? " ux-fill" : "") + '">' + fn(s, App.route.id) + "</div>";
    main.scrollTop = y;
    if (window.AurelleOrbit) AurelleOrbit.init(main);
    if (window.PocDocs) PocDocs.bind(main);
    var pane = document.getElementById("pane");
    if (App.askOpen) { pane.hidden = false; pane.innerHTML = App.askHTML(); var b = document.getElementById("askBd"); if (b) b.scrollTop = b.scrollHeight; } else { pane.hidden = true; pane.innerHTML = ""; }
    var after = App.after; App.after = null; if (after) after();
    if (App.reopen) { var r = App.reopen; App.reopen = null; r(); }
  }
  App.render = render;
  Store.on(function () { render(); });

  // ---------------------------------------------------------------- rail
  App.badge = function (id, s) {      // nav item {list:"path.to.rows"} counts its "Needs you" rows in scope
    var n = D.nav.filter(function (x) { return x.id === id; })[0]; if (!n || !n.list) return 0;
    return (Store.get(n.list) || []).filter(function (r) { return r.status === "Needs you" && App.inScope(r); }).length;
  };
  function renderRail(s) {
    var cur = App.route.page.split("-")[0], unread = App.notes().filter(function (n) { return !n.read; }).length, pend = Store.pending(), p = App.persona(), lb = function (t) { return D.meta.rail === "icons" || p.shell === "portal" || p.device === "phone" ? "" : '<span class="ux-lb">' + esc(t) + "</span>"; };
    var logo = window.CLIENT_LOGO ? '<img src="' + window.CLIENT_LOGO + '" alt="' + esc(D.meta.client) + '" style="width:40px;height:40px;object-fit:contain">' : "";
    // phone: logo, updates and avatar on top; the derived items (two or more) as a bar at the bottom
    if (p.device === "phone") {
      document.getElementById("rail").innerHTML = logo + '<span class="gap"></span><button title="Check for updates" onclick="App.checkUpdates()">' + ic("sync", "lg") + (pend ? '<span class="pip" style="background:var(--icon-ai)">' + pend + "</span>" : "") + '</button><button title="' + esc(p.name) + '" onclick="App.avatarMenu(event)">' + App.avatar(p, 32) + "</button>" +
        (App.nav().length > 1 ? '<div class="ux-tabbar">' + App.nav().map(function (n) { var b = App.badge(n.id, s); return '<button class="' + (cur === n.id ? "is-active" : "") + '" onclick="App.go(\'' + n.id + '\')">' + ic(n.icon, "lg") + "<span>" + esc(n.label) + "</span>" + (b ? '<span class="pip">' + b + "</span>" : "") + "</button>"; }).join("") + "</div>" : "");
      return;
    }
    document.getElementById("rail").innerHTML =
      '<span style="width:44px;height:44px;display:flex;align-items:center;justify-content:center;margin-bottom:8px">' + logo + "</span>" +
      App.nav().map(function (n) { var b = App.badge(n.id, s);
        if (p.shell === "portal") return App.nav().length < 2 ? "" : '<button class="ux-plink' + (cur === n.id ? " is-active" : "") + '" onclick="App.go(\'' + n.id + '\')">' + esc(n.label) + "</button>";
        return '<button class="' + (cur === n.id ? "is-active" : "") + '" title="' + esc(n.label) + '" onclick="App.go(\'' + n.id + '\')">' + ic(n.icon, "lg" + (cur === n.id ? " fill" : "")) + lb(n.label) + (b ? '<span class="pip">' + b + "</span>" : "") + "</button>"; }).join("") +
      '<span class="gap"></span>' +
      '<button title="Check for updates' + (pend ? " (" + pend + " waiting)" : "") + '" onclick="App.checkUpdates()">' + ic("sync", "lg") + lb("Check for updates") + (pend ? '<span class="pip" style="background:var(--icon-ai)">' + pend + "</span>" : "") + "</button>" +
      '<button title="' + esc(p.name + " · " + p.role) + '" onclick="App.avatarMenu(event)" style="margin-top:4px">' + App.avatar(p, 32) + lb(p.name) + "</button>";
  }

  // ---------------------------------------------------------------- cover
  App.cover = function () {
    var p = App.persona(), c = D.meta.cover || {}, t = c.tip;
    return '<div class="ux-cover"><div class="ux-cover__art">' +
      (t ? '<div class="ux-cover__tip"><div class="ux-between"><span class="es-tag es-tag--error">' + esc(t.tag) + '</span><span class="ux-mono">' + esc(t.id) + "</span></div>" +
        '<div class="ux-strong" style="margin-top:8px">' + esc(t.title) + '</div><div class="ux-sub">' + esc(t.text) + "</div>" +
        '<div class="ux-row" style="margin-top:8px"><span class="es-tag es-tag--ai">' + ic("auto_awesome", "sm") + esc(t.agent) + "</span></div></div>" : "") +
      (c.tiles ? '<div class="ux-cover__tiles">' + c.tiles.map(function (x) { return "<div><small>" + esc(x[0]) + "</small><b>" + esc(x[1]) + "</b><small>" + esc(x[2]) + "</small></div>"; }).join("") + "</div>" : "") +
      "<h1>" + esc(c.promise || D.meta.product) + "</h1><p>" + esc(c.sub || "") + "</p></div>" +
      '<div class="ux-cover__side"><div class="ux-cover__box">' + (window.CLIENT_LOGO ? '<img src="' + window.CLIENT_LOGO + '" alt="' + esc(D.meta.client) + '" style="height:56px;object-fit:contain;align-self:flex-start">' : "") +
      '<div class="es-ph"><div><h1>' + esc(D.meta.product) + "</h1></div></div>" +
      (App.apps().length > 1 ? App.apps().map(function (a, i) { var x = D.personas.filter(function (y) { return App.appOf(y) === a; })[0], nm = (D.meta.apps || {})[a] || (a === "customer" ? "Customer app" : a === "staff" ? "Staff app" : a);
        return '<button class="es-btn es-btn--' + (i ? "outline" : "primary") + '" onclick="App.enter(\'' + x.id + '\')">Open the ' + esc(nm) + "</button>"; }).join("") :
      '<label class="es-field">' + ic("person", "sm") + '<input value="' + esc(c.login || p.name.toLowerCase().replace(" ", ".") + "@client.com") + '" readonly></label>' +
      '<label class="es-field">' + ic("lock", "sm") + '<input type="password" value="••••••••••" readonly></label>' +
      '<button class="es-btn es-btn--primary" onclick="App.enter()">Sign in</button>') +
      '<span class="ux-sub">' + esc(D.meta.todayLabel || "") + "</span></div></div></div>";
  };
  App.enter = function (id) { if (id) Store.set("persona", id); Store.set("entered", true); };

  // ---------------------------------------------------------------- header, KPIs, cards
  // notification bell: always the last item at the top right of the page header, never in the rail
  App.bell = function () {
    var unread = App.notes().filter(function (n) { return !n.read; }).length;
    return '<button class="es-icbtn ux-bell" title="Notifications" onclick="App.openNotes()">' + ic("notifications") + (unread ? '<span class="pip">' + unread + "</span>" : "") + "</button>";
  };
  // No breadcrumbs. A record page puts a back arrow to the left of its logo and title (back: [label, onclick js]).
  App.backBtn = function (label, js) {
    return '<button class="es-icbtn ux-back" title="Back to ' + esc(label) + '" aria-label="Back to ' + esc(label) + '" onclick="' + js + '">' + ic("arrow_back") + "</button>";
  };
  // third argument: [label, js] puts a back arrow before the title (record pages); a string is a small line above the title (home pages)
  App.title = function (title, right, back) {
    var arrow = Array.isArray(back) ? App.backBtn(back[0], back[1]) : "", above = typeof back === "string" ? back : "";
    return '<div class="es-ph" style="align-items:center"><div class="ux-col" style="gap:4px">' + above + '<h1 class="ux-row" style="gap:10px">' + arrow + title + "</h1></div>" +
      '<div class="ux-row" style="flex:none">' + (right || "") + App.bell() + "</div></div>";
  };
  function spark(vals) {
    if (!vals || !vals.length) return "";
    var mx = Math.max.apply(null, vals), mn = Math.min.apply(null, vals), r = mx - mn || 1;
    return '<svg viewBox="0 0 100 24" preserveAspectRatio="none"><polyline points="' + vals.map(function (v, i) { return (i * 100 / (vals.length - 1)).toFixed(1) + "," + (21 - (v - mn) / r * 18).toFixed(1); }).join(" ") + '"/></svg>';
  }
  // StatCard exactly: label · figure · one change line (delta + comparison) · sparkline (only when the row has a series)
  App.kpis = function (items) {
    var spark2 = items.some(function (k) { return k.spark && k.spark.length; });
    return '<div class="es-xstats" style="grid-template-columns:repeat(' + items.length + ',minmax(0,1fr))">' + items.map(function (k) {
      var d = null;
      return '<div class="es-xstat' + (k.onclick ? " is-click" : "") + (k.active ? " is-active" : "") + '"' + (k.onclick ? ' onclick="' + k.onclick + '"' : "") + ">" +
        "<small>" + esc(k.label) + "</small><b>" + k.value + "</b>" + '<span class="es-xstat__d">' + (k.delta ? '<span class="' + (k.tone || "") + '">' + esc(k.delta) + "</span>" : "") + (k.delta && k.line ? '<span class="es-xstat__sep"> · </span>' : "") + (k.line ? '<span class="es-xstat__line">' + esc(k.line) + "</span>" : "") + "</span>" +
        (spark2 ? spark(k.spark && k.spark.length ? k.spark : [1, 1]) : "") + "</div>"; }).join("") + "</div>";
  };
  App.card = function (title, sub, body, end, icon) {
    return '<div class="es-tcard"><div class="es-tcard__hd"><span class="tile">' + ic(icon || "insights", "sm") + '</span><div class="ux-grow"><h4>' + title + "</h4>" + (sub ? "<p>" + sub + "</p>" : "") + "</div>" +
      (end ? '<span class="ux-row" style="flex:none">' + end + "</span>" : "") + "</div>" + '<div class="ux-bd">' + body + "</div></div>";
  };
  App.insight = function (title, text, actions, agent) {
    return '<div class="es-tcard" style="background:var(--bg-ai)"><div class="ux-bd ux-col" style="gap:8px">' +
      '<div class="ux-row"><span class="es-tag es-tag--ai">' + ic("auto_awesome", "sm") + esc(agent || "Agents") + "</span></div>" +
      '<div class="ux-strong" style="font:500 15px/22px var(--font-sans)">' + title + "</div>" +
      '<div class="ux-sub" style="color:var(--text-secondary);font-size:13px;line-height:20px">' + text + "</div>" + (actions ? '<div class="ux-row">' + actions + "</div>" : "") + "</div></div>";
  };
  App.bars = function (items, o) {
    o = o || {}; var mx = Math.max.apply(null, items.map(function (x) { return x.value; }).concat([1]));
    return '<div class="ux-bars">' + items.map(function (x) {
      return '<div class="ux-bar' + (o.active === x.key ? " is-active" : "") + '" onclick="' + (o.onclick ? o.onclick(x) : "") + '" title="' + esc(x.tip || x.label) + '">' +
        '<span class="ux-clip">' + esc(x.label) + '</span><span class="es-xbar"><i class="' + (x.tone || "") + '" style="width:' + Math.max(4, x.value / mx * 100) + '%"></i></span><span>' + esc(x.show || x.value) + "</span></div>"; }).join("") + "</div>";
  };
  App.tag = function (t) {
    var map = { "Needs you": "neutral", "At risk": "error", "Hold": "error", "Breach": "error", "Watch": "warning", "Waiting on customer": "neutral", "Agent working": "ai", "All checks passed": "", "Handover due": "", "On track": "neutral", "Released": "neutral", "Done": "neutral", "Approved": "neutral", "Sent back": "neutral", "Rejected": "neutral" };
    var k = map[t]; return '<span class="es-tag' + (k ? " es-tag--" + k : "") + '">' + (k === "ai" ? ic("auto_awesome", "sm") : "") + esc(t) + "</span>";
  };
  App.src = function (t, i) { return '<span class="ux-src">' + ic(i || "description", "xs") + esc(t) + "</span>"; };

  // ---------------------------------------------------------------- StandardTable with two-line cells
  // cfg: {key, title, sub, icon, rows, cols:[{label, html(r), right}], search(r), tabs:[{id,label,fn}], filters:[{label,get}], sorts:[{label,fn}], onRow(r), pick(r), pageSize, end}
  App.table = function (cfg) {
    App.tableCfg[cfg.key] = cfg;
    var st = App.ui[cfg.key] = App.ui[cfg.key] || { q: "", f: {}, sort: 0, page: 0, tab: (cfg.tabs && cfg.tabs[0].id) || null };
    var base = cfg.rows.filter(function (r) { return !cfg.extra || cfg.extra(r); });
    var tabRows = function (t) { var tt = (cfg.tabs || []).filter(function (x) { return x.id === t; })[0]; return tt ? base.filter(tt.fn) : base; };
    var rows = tabRows(st.tab).filter(function (r) {
      if (st.q && cfg.search(r).toLowerCase().indexOf(st.q.toLowerCase()) < 0) return false;
      return (cfg.filters || []).every(function (fl, i) { return !st.f[i] || fl.get(r) === st.f[i]; });
    });
    if (cfg.sorts && cfg.sorts[st.sort]) rows = rows.slice().sort(cfg.sorts[st.sort].fn);
    var ps = cfg.pageSize || 8, pages = Math.max(1, Math.ceil(rows.length / ps)); if (st.page >= pages) st.page = 0;
    var view = rows.slice(st.page * ps, st.page * ps + ps), k = q(cfg.key);
    var head = '<div class="es-tcard__hd"><span class="tile">' + ic(cfg.icon || "table_rows", "sm") + '</span><div class="ux-grow"><h4>' + esc(cfg.title) + ' <span class="es-tag es-tag--neutral">' + rows.length + "</span></h4>" + (cfg.sub ? "<p>" + cfg.sub + "</p>" : "") + "</div>" +
      (cfg.end ? '<span class="ux-row" style="flex:none">' + cfg.end + "</span>" : "") + "</div>";
    var tool = '<div class="es-tcard__hd" style="justify-content:space-between"><div class="ux-row" style="gap:6px;flex-wrap:wrap">' +
      (cfg.tabs ? '<div class="es-seg">' + cfg.tabs.map(function (t) { return '<button class="' + (st.tab === t.id ? "is-active" : "") + '" onclick="App.tableTab(' + k + "," + q(t.id) + ')">' + esc(t.label) + " " + tabRows(t.id).length + "</button>"; }).join("") + "</div>" : "") +
      (cfg.filters || []).map(function (fl, i) { return '<button class="es-btn es-btn--toolbar' + (st.f[i] ? " is-active" : "") + '" onclick="App.tableMenu(event,' + k + "," + i + ')">' + esc(st.f[i] ? fl.label + ": " + st.f[i] : fl.label) + ic("expand_more", "xs") + "</button>"; }).join("") +
      (cfg.sorts ? '<button class="es-btn es-btn--toolbar" onclick="App.tableSort(event,' + k + ')">' + ic("swap_vert", "sm") + "Sorted by " + esc(cfg.sorts[st.sort].label.toLowerCase()) + "</button>" : "") +
      (Object.keys(st.f).some(function (x) { return st.f[x]; }) || st.q || (cfg.clear && cfg.clear.on) ? '<button class="es-btn es-btn--toolbar" onclick="App.tableClear(' + k + ')">' + ic("close", "sm") + "Clear" + (cfg.clear && cfg.clear.on ? " · " + esc(cfg.clear.label) : "") + "</button>" : "") +
      '</div><label class="es-field" style="width:240px;flex:none">' + ic("search", "sm") + '<input id="q-' + cfg.key + '" placeholder="' + esc(cfg.placeholder || "Search") + '" value="' + esc(st.q) + '" oninput="App.tableSearch(' + k + ',this.value)"></label></div>';
    var th = "<thead><tr>" + cfg.cols.map(function (c) { return "<th" + (c.right ? ' style="text-align:right"' : "") + (c.w ? ' width="' + c.w + '"' : "") + ">" + esc(c.label) + "</th>"; }).join("") + '<th width="40"></th></tr></thead>';
    var tb = "<tbody>" + (view.length ? view.map(function (r) {
      return '<tr class="' + (cfg.pick && cfg.pick(r) ? "is-pick" : "") + '" style="cursor:pointer" onclick="' + cfg.onRow(r) + '">' + cfg.cols.map(function (c) {
        return "<td" + (c.right ? ' style="text-align:right;font-variant-numeric:tabular-nums"' : "") + ">" + c.html(r) + "</td>"; }).join("") + "<td>" + ic("chevron_right", "sm") + "</td></tr>"; }).join("")
      : '<tr><td colspan="' + (cfg.cols.length + 1) + '"><div class="es-empty">Nothing here. Clear the search or filters.</div></td></tr>') + "</tbody>";
    var foot = '<div class="es-tfoot"><span>' + (rows.length ? (st.page * ps + 1) + "–" + Math.min(rows.length, st.page * ps + ps) + " of " + rows.length : "0 of 0") + (cfg.sorts ? " · Sorted by " + esc(cfg.sorts[st.sort].label.toLowerCase()) : "") + "</span>" +
      '<span class="es-pager"><button class="es-icbtn" ' + (st.page ? "" : "disabled") + ' onclick="App.tablePage(' + k + ',-1)">' + ic("chevron_left", "xs") + '</button><span class="ux-sub">Page ' + (st.page + 1) + " of " + pages + '</span><button class="es-icbtn" ' + (st.page < pages - 1 ? "" : "disabled") + ' onclick="App.tablePage(' + k + ',1)">' + ic("chevron_right", "xs") + "</button></span></div>";
    return '<div class="es-tcard">' + head + tool + '<div class="ux-tscroll"><table class="es-table es-table--platform" style="width:100%;table-layout:fixed">' + th + tb + "</table></div>" + foot + "</div>";
  };
  App.cell = function (a, b) { return '<div class="ux-cell"><b class="ux-clip">' + a + '</b><small class="ux-clip">' + (b || "") + "</small></div>"; };
  App.tableTab = function (key, t) { App.ui[key].tab = t; App.ui[key].page = 0; render(); };
  App.tableSearch = function (key, v) { App.ui[key].q = v; App.ui[key].page = 0; render(); var el = document.getElementById("q-" + key); if (el) { el.focus(); el.setSelectionRange(v.length, v.length); } };
  App.tablePage = function (key, d) { App.ui[key].page += d; render(); };
  App.tableClear = function (key) { var cfg = App.tableCfg[key]; App.ui[key] = { q: "", f: {}, sort: App.ui[key].sort, page: 0, tab: App.ui[key].tab }; if (cfg.clear && cfg.clear.fn) cfg.clear.fn(); render(); };
  App.tableMenu = function (ev, key, i) {
    ev.stopPropagation(); var cfg = App.tableCfg[key], fl = cfg.filters[i], st = App.ui[key], vals = [];
    cfg.rows.forEach(function (r) { var v = fl.get(r); if (v != null && vals.indexOf(v) < 0) vals.push(v); });
    menu(ev.currentTarget, [{ label: "All", on: !st.f[i], act: function () { st.f[i] = null; } }].concat(vals.sort().map(function (v) {
      return { label: v, count: cfg.rows.filter(function (r) { return fl.get(r) === v; }).length, on: st.f[i] === v, act: function () { st.f[i] = v; st.page = 0; } }; })));
  };
  App.tableSort = function (ev, key) { ev.stopPropagation(); var cfg = App.tableCfg[key], st = App.ui[key]; menu(ev.currentTarget, cfg.sorts.map(function (so, j) { return { label: so.label, on: st.sort === j, act: function () { st.sort = j; } }; })); };
  function menu(anchor, items, alignRight) {
    var r = anchor.getBoundingClientRect(), left = alignRight ? Math.max(8, r.right - 260) : r.left, top = r.bottom + 4;
    if (top + items.length * 36 > innerHeight - 16) top = Math.max(8, r.top - items.length * 36 - 12);
    document.getElementById("layer").innerHTML = '<div style="position:fixed;inset:0;z-index:1299" onclick="App.close()"></div>' +
      '<div class="es-menu" style="position:fixed;z-index:1300;left:' + left + "px;top:" + top + 'px;width:260px"><div class="es-menu__list">' + items.map(function (it, j) {
        if (it.sep) return '<div class="es-sep"></div>';
        if (it.head) return '<div class="es-menu__hdr" style="padding:6px 8px">' + it.head + "</div>";
        return '<div class="es-mi" data-j="' + j + '">' + ic(it.icon || (it.on ? "check" : ""), "") + esc(it.label) + (it.count != null ? '<span class="end es-cap">' + it.count + "</span>" : "") + "</div>"; }).join("") + "</div></div>";
    document.querySelectorAll("#layer .es-mi").forEach(function (el) { el.onclick = function () { var it = items[+el.dataset.j]; close(); it.act(); render(); }; });
  }
  App.menu = menu;

  // ---------------------------------------------------------------- avatar menu: persona, reset, appearance
  App.avatarMenu = function (ev) {
    ev.stopPropagation(); var p = App.persona();
    menu(ev.currentTarget, [{ head: '<div class="ux-strong">' + esc(p.name) + '</div><div class="ux-sub">' + esc(p.role) + "</div>" }, { sep: 1 }]
      .concat(D.personas.filter(function (x) { return App.appOf(x) === App.appOf(p); }).map(function (x) { return { label: "Switch to " + x.name + " · " + x.role.split(",")[0], icon: x.id === p.id ? "check" : "swap_horiz", act: function () { if (x.id !== p.id) { Store.set("persona", x.id); App.toast("Now viewing as " + x.name + (x.scopeLabel ? ": " + x.scopeLabel : "")); } } }; }))
      .concat([{ sep: 1 }, { label: document.documentElement.getAttribute("data-theme") === "dark" ? "Light appearance" : "Dark appearance", icon: "contrast", act: function () { var h = document.documentElement; h.setAttribute("data-theme", h.getAttribute("data-theme") === "dark" ? "light" : "dark"); } },
        { label: "Reset to start", icon: "restart_alt", act: function () { App.resetAll(); } }, { label: App.apps().length > 1 ? "Log out or open the other app" : "Log out", icon: "logout", act: function () { Store.set("entered", false); } }]), false);
    var m = document.querySelector("#layer .es-menu"); var r = ev.currentTarget.getBoundingClientRect(); var top = p.shell === "portal" || p.device === "phone";   // the portal keeps the avatar top right, so the menu opens under it
    m.style.left = (top ? Math.max(8, r.right - m.offsetWidth) : r.right + 8) + "px"; m.style.top = (top ? r.bottom + 8 : Math.max(8, r.bottom - m.offsetHeight)) + "px";
  };
  App.resetAll = function () { App.askOpen = false; App.askLog = []; App.route = { page: null }; try { localStorage.removeItem(KEY + "-route"); } catch (e) {} Store.reset(); Store.set("entered", false); };

  // ---------------------------------------------------------------- notifications
  App.notes = function () { return (Store.get("notifications") || []).filter(function (n) { return !n.retired && (!n.to || n.to === App.persona().id); }); };   // "to": persona id keeps a staff notice out of the customer app
  App.notify = function (n, silent) {
    Store.update(function (s) { n.id = n.id || "n" + Date.now() + Math.round(Math.random() * 99); n.day = n.day || "Today"; s.notifications.unshift(n); });
    if (!silent) App.toast(n.text.length > 90 ? n.text.slice(0, 88) + "…" : n.text, null, { icon: "notifications", open: n.go });
  };
  App.retire = function (match) { Store.update(function (s) { s.notifications.forEach(function (n) { if (n.go && n.go[1] === match) n.retired = true; }); }); };
  App.openNotes = function (tab) {
    App.noteTab = tab || App.noteTab || "all";
    var all = App.notes(), list = all.filter(function (n) { return App.noteTab === "all" || (App.noteTab === "unread" ? !n.read : n.assigned); });
    var days = []; list.forEach(function (n) { if (days.indexOf(n.day) < 0) days.push(n.day); });
    var body = '<div class="ux-between" style="margin-bottom:12px"><div class="es-seg">' + [["all", "All", all.length], ["unread", "Unread", all.filter(function (n) { return !n.read; }).length], ["mine", "Assigned to me", all.filter(function (n) { return n.assigned; }).length]].map(function (t) {
      return '<button class="' + (App.noteTab === t[0] ? "is-active" : "") + '" onclick="App.openNotes(\'' + t[0] + '\')">' + t[1] + " " + t[2] + "</button>"; }).join("") + "</div>" +
      '<button class="es-btn es-btn--tertiary" onclick="App.readAll()">Mark all read</button></div>' +
      (list.length ? days.map(function (d) {
        return '<div class="ux-sub" style="margin:12px 0 4px">' + esc(d) + "</div>" + list.filter(function (n) { return n.day === d; }).map(function (n) {
          var agent = /agent/i.test(n.who);
          return '<div class="ux-item" style="border-radius:var(--radius-md);border:0" onclick="App.openNote(\'' + n.id + '\')">' +
            (agent ? '<span class="es-xaiav es-xaiav--sm">' + ic("auto_awesome", "sm") + "</span>" : App.avatar((D.cast || D.personas || []).filter(function (c) { return c.name === n.who; })[0] || { id: n.who, name: n.who }, 32)) +
            '<div class="ux-grow"><div class="ux-between"><span class="ux-strong">' + esc(n.who) + '</span><span class="ux-mono ux-sub">' + esc(n.at) + "</span></div>" +
            '<div style="font:400 13px/20px var(--font-sans);color:var(--text-secondary)">' + esc(n.text) + "</div></div>" + (n.read ? "" : '<span class="ux-dot bad" style="margin-top:6px"></span>') + "</div>"; }).join(""); }).join("")
        : '<div class="es-empty">You are all caught up.</div>');
    App.drawer("Notifications", body, null, { icon: "notifications", sub: "Agents and people · newest first" });
  };
  App.openNote = function (id) {
    var n = App.notes().filter(function (x) { return x.id === id; })[0]; if (!n) return;
    Store.update(function (s) { s.notifications.forEach(function (x) { if (x.id === id) x.read = true; }); });
    if (n.go) App.go(n.go[0], n.go[1], n.go[2] ? { tab: n.go[2] } : {});
  };
  App.readAll = function () { Store.update(function (s) { s.notifications.forEach(function (x) { x.read = true; }); }); App.openNotes(); };

  // ---------------------------------------------------------------- presenter pacing
  App.checkUpdates = function () {
    var lbl = Store.advance();
    if (!lbl) App.toast("No new updates. Agents are working on everything else.", null, { icon: "sync" });
  };
  document.addEventListener("keydown", function (e) { if (e.key === "u" && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) && Store.get("entered")) App.checkUpdates(); if (e.key === "Escape") App.close(); });

  // ---------------------------------------------------------------- layers
  function close() { document.getElementById("layer").innerHTML = ""; }
  App.close = close;
  App.drawer = function (title, body, foot, o) {
    o = o || {};
    var again = !!document.querySelector("#layer .es-drawer");
    document.getElementById("layer").innerHTML = '<div class="es-scrim" style="position:fixed;inset:0;z-index:1000;background:rgba(22,20,19,.18)" onclick="App.close()"></div>' +
      '<aside class="es-drawer" style="position:fixed;right:0;top:0;bottom:0;z-index:1001;width:' + (o.width || 560) + 'px">' +
      '<div class="es-drawer__hd">' +
      '<div class="ux-grow"><h3>' + esc(title) + "</h3>" + (o.sub ? '<div class="ux-sub">' + o.sub + "</div>" : "") + '</div><button class="es-icbtn" onclick="App.close()">' + ic("close") + "</button></div>" +
      '<div class="es-drawer__bd" id="drawerBd">' + body + "</div>" + (foot ? '<div class="es-drawer__ft">' + foot + "</div>" : "") + "</aside>";
    if (again) document.querySelector("#layer .es-drawer").style.animation = "none";
    if (window.PocDocs) PocDocs.bind(document.getElementById("layer"));
  };
  App.modal = function (title, body, foot, o) {
    o = o || {};
    document.getElementById("layer").innerHTML = '<div class="es-scrim" style="position:fixed;inset:0;z-index:1000;display:flex;align-items:center;justify-content:center;background:rgba(22,20,19,.25)">' +
      '<div class="es-modal" style="width:' + (o.width || 520) + 'px;max-height:calc(100vh - 48px);display:flex;flex-direction:column" onclick="event.stopPropagation()">' +
      '<div class="es-modal__hd"><div class="ux-grow"><h3>' + esc(title) + "</h3>" + (o.sub ? '<div class="ux-sub">' + o.sub + "</div>" : "") + '</div><button class="es-icbtn" onclick="App.close()">' + ic("close") + "</button></div>" +
      '<div class="es-modal__bd" style="overflow:auto">' + body + (foot ? '<div class="es-modal__ft">' + foot + "</div>" : "") + "</div></div></div>";
  };
  App.toast = function (text, undo, o) {
    o = o || {};
    var el = document.createElement("div"); el.className = "es-toast";
    el.innerHTML = ic(o.icon || "check_circle") + "<span>" + esc(text) + "</span>" + (o.open ? ' <button class="es-btn es-btn--tertiary" data-open style="color:inherit">Open</button>' : "") + (undo ? ' <button class="es-btn es-btn--tertiary" data-undo style="color:inherit">Undo</button>' : "");
    if (undo) el.querySelector("[data-undo]").onclick = function () { undo(); el.remove(); };
    if (o.open) el.querySelector("[data-open]").onclick = function () { App.go(o.open[0], o.open[1]); el.remove(); };
    var box = document.getElementById("toasts"); while (box.children.length >= 2) box.removeChild(box.firstChild); // at most 2 toasts
    box.appendChild(el); setTimeout(function () { el.remove(); }, 7000);
  };

  // ---------------------------------------------------------------- decision cards (situations.md)
  // o.sendBack and o.reject hold the options of App.sendBack / App.reject and add those buttons to the footer (action-surfaces.md).
  // o: {title, sub, terms, numbers:[[label,value,limit,tone]], recommendation, conditions:[...], attest, button, onOk, note}
  App.decision = function (o) {
    var body = (o.terms ? '<div class="ux-terms">' + o.terms + "</div>" : "") +
      (o.recommendation ? '<div class="es-xalert es-xalert--ai" style="margin-top:12px">' + ic("auto_awesome") + "<div><b>" + esc(o.recommendation[0]) + "</b><p>" + esc(o.recommendation[1]) + "</p></div></div>" : "") +
      (o.numbers && o.numbers.length ? '<div class="ux-num3" style="margin-top:12px">' + o.numbers.map(function (n) {
        return "<div><small>" + esc(n[0]) + '</small><b class="' + (n[3] === "bad" ? "ux-bad" : n[3] === "ok" ? "ux-good" : n[3] === "watch" ? "ux-warn" : "") + '">' + esc(n[1]) + '</b><small>' + esc(n[2]) + "</small></div>"; }).join("") + "</div>" : "") +
      (o.extra || "") +
      (o.conditions && o.conditions.length ? '<div class="ux-sub" style="margin:16px 0 6px">Conditions</div><div class="ux-col">' + o.conditions.map(function (c, i) {
        return '<label class="es-checkrow"><input type="checkbox" class="es-check dc-cond" onchange="App.dcCheck()"><b style="font-weight:400">' + esc(c) + "</b></label>"; }).join("") + "</div>" : "") +
      '<div class="ux-sub" style="margin:16px 0 6px">Note (optional)</div><label class="es-field es-field--area" style="height:64px"><textarea id="dcNote" placeholder="Add a note for the record" style="width:100%;height:100%;border:0;resize:none;background:transparent;font:inherit"></textarea></label>' +
      '<label class="es-checkrow" style="margin-top:14px"><input type="checkbox" class="es-check" id="dcAttest" onchange="App.dcCheck()"><b>' + esc(o.attest || "I have reviewed the documents and the checks above") + "</b></label>";
    var foot = (o.reject ? '<button class="es-btn es-btn--outline" id="dcRej">Reject</button>' : "") + (o.sendBack ? '<button class="es-btn es-btn--outline" id="dcBack">Send back</button>' : "") + (o.reject || o.sendBack ? "" : '<button class="es-btn es-btn--outline" onclick="App.close()">Cancel</button>') + '<button class="es-btn es-btn--primary" id="dcOk" disabled>' + esc(o.button) + "</button>";
    App.modal(o.title, body, foot, { width: o.width || 540, sub: o.sub });
    if (o.reject) document.getElementById("dcRej").onclick = function () { App.reject(o.reject); };
    if (o.sendBack) document.getElementById("dcBack").onclick = function () { App.sendBack(o.sendBack); };
    App.dcCheck = function () {
      var ok = document.getElementById("dcAttest").checked && Array.prototype.every.call(document.querySelectorAll(".dc-cond"), function (c) { return c.checked; });
      document.getElementById("dcOk").disabled = !ok;
    };
    document.getElementById("dcOk").onclick = function () { var note = document.getElementById("dcNote").value; close(); o.onOk(note); };
  };
  // Send back: {id, to:[who], contact:{who:text}, ask:{who:text}, items:{who:[...]}, by, sub, onOk(who, message)}; parts left out are not drawn
  App.sendBack = function (o) {
    var who = o.default || o.to[0];
    function paint() {
      var body = (o.to.length > 1 ? '<div class="ux-sub" style="margin-bottom:6px">Send back to</div><div class="es-seg" style="margin-bottom:12px">' + o.to.map(function (t) { return '<button class="' + (t === who ? "is-active" : "") + '" data-who="' + esc(t) + '">' + esc(t) + "</button>"; }).join("") + "</div>" : "") +
        ((o.contact || {})[who] ? '<div class="ux-terms">' + ic("person", "sm") + esc(o.contact[who]) + "</div>" : "") +
        '<div class="ux-sub" style="margin:12px 0 6px">Message, drafted for you</div><label class="es-field es-field--area" style="height:112px"><textarea id="sbMsg" style="width:100%;height:100%;border:0;resize:none;background:transparent;font:inherit">' + esc((o.ask || {})[who] || "") + "</textarea></label>" +
        ((o.items || {})[who] ? '<div class="ux-sub" style="margin:12px 0 6px">Asked for</div><div class="ux-row" style="flex-wrap:wrap">' : "<div>") + ((o.items || {})[who] || []).map(function (x) { return '<span class="es-tag es-tag--neutral">' + ic("attach_file", "sm") + esc(x) + "</span>"; }).join("") + "</div>" +
        (o.by ? '<div class="ux-num3" style="margin-top:12px"><div><small>Reply by</small><b>' + esc(o.by) + "</b></div><div><small>SLA while waiting</small><b>Paused</b></div><div><small>Nudge</small><b>After 24 h</b></div></div>" : "");
      App.modal(o.id ? "Send back " + o.id : "Send back", body, '<button class="es-btn es-btn--outline" onclick="App.close()">Cancel</button><button class="es-btn es-btn--primary" id="sbOk">Send to ' + esc(who.toLowerCase()) + "</button>", { width: 540, sub: o.sub });
      document.querySelectorAll("[data-who]").forEach(function (b) { b.onclick = function () { who = b.dataset.who; paint(); }; });
      document.getElementById("sbOk").onclick = function () { var msg = document.getElementById("sbMsg").value; close(); o.onOk(who, msg); };
    }
    paint();
  };
  // Reject: {id, reasons:[...], note, noteLabel, onOk(reason)}
  App.reject = function (o) {
    var body = '<div class="ux-sub" style="margin-bottom:6px">Reason (required)</div><div class="ux-col">' + o.reasons.map(function (r, i) {
      return '<label class="es-checkrow"><input type="radio" name="rj" class="es-check" value="' + esc(r) + '" onchange="document.getElementById(\'rjOk\').disabled=false"><b style="font-weight:400">' + esc(r) + "</b></label>"; }).join("") + "</div>" +
      '<div class="ux-sub" style="margin:12px 0 6px">' + esc(o.noteLabel || "Note") + '</div><label class="es-field es-field--area" style="height:72px"><textarea style="width:100%;height:100%;border:0;resize:none;background:transparent;font:inherit">' + esc(o.note || "") + "</textarea></label>";
    App.modal(o.id ? "Reject " + o.id : "Reject", body, '<button class="es-btn es-btn--outline" onclick="App.close()">Cancel</button><button class="es-btn es-btn--primary" id="rjOk" disabled>Reject</button>', { width: 500 });
    document.getElementById("rjOk").onclick = function () { var v = document.querySelector("input[name=rj]:checked").value; close(); o.onOk(v); };
  };

  // ---------------------------------------------------------------- assistant (CopilotPane)
  App.askLog = [];
  var askB = document.getElementById("askBtn");
  askB.onclick = function () { App.askOpen = true; render(); };
  // The assistant tab sits on the right edge (LGI final demo): "Ask <product> Assist  ⌘J"
  var askName = (D.meta && (D.meta.assistant || (D.meta.client && D.meta.client !== "Client name" ? D.meta.client + " Assist" : ""))) || "the assistant";
  askB.querySelector(".ux-ask__t").textContent = "Ask " + askName; askB.setAttribute("aria-label", "Ask " + askName);
  document.addEventListener("keydown", function (e) { if ((e.metaKey || e.ctrlKey) && (e.key === "j" || e.key === "J")) { e.preventDefault(); App.askOpen = !App.askOpen; render(); } });
  App.askHTML = function () {
    var starters = App.askStarters ? App.askStarters() : [];
    var log = App.askLog.map(function (m) { return m.me ? '<div class="es-umsg" style="align-self:flex-end"><div>' + esc(m.text) + "</div></div>" : '<div class="es-amsg"><span class="es-xaiav es-xaiav--sm">' + ic("smart_toy", "sm") + '</span><div class="es-amsg__body">' + m.html + "</div></div>"; }).join("");
    return '<aside class="es-copilot" style="width:100%"><div class="es-copilot__hd"><span class="ux-strong ux-grow" style="padding-left:8px">Ask ' + esc(D.meta.product) + '</span><button class="es-icbtn" onclick="App.askLog=[];App.render()">' + ic("add_comment") + '</button><button class="es-icbtn" onclick="App.askOpen=false;App.render()">' + ic("close") + "</button></div>" +
      '<div class="es-copilot__bd" id="askBd" style="overflow:auto;display:flex;flex-direction:column;gap:12px;align-items:stretch;justify-content:flex-start;padding:12px">' +
      (log || '<div class="ux-col" style="margin-top:24px"><div style="font:400 24px/32px var(--font-serif)">What do you need to know?</div><div class="ux-sub">I can see the screen you are on.</div></div>') +
      (starters.length ? '<div class="ux-col" style="margin-top:auto">' + starters.map(function (s, i) { return '<button class="es-btn es-btn--outline" style="justify-content:flex-start;height:auto;padding:8px 10px;white-space:normal;text-align:left" onclick="App.ask(' + i + ')">' + esc(s.q) + "</button>"; }).join("") + "</div>" : "") + "</div>" +
      '<div class="es-copilot__ft"><label class="es-pill-input es-pill-input--sm" style="width:100%">' + ic("add") + '<input id="askIn" placeholder="Ask anything about the desk" style="flex:1;border:0;background:transparent;font:inherit" onkeydown="if(event.key===\'Enter\')App.askFree(this.value)"></label></div></aside>';
  };
  App.ask = function (i) { var s = App.askStarters()[i]; App.askLog.push({ me: 1, text: s.q }); App.askLog.push({ html: s.a() }); render(); };
  App.askFree = function (v) {
    if (!v.trim()) return; App.askLog.push({ me: 1, text: v });
    var hit = (App.askStarters() || []).filter(function (s) { return s.k && s.k.some(function (w) { return v.toLowerCase().indexOf(w) >= 0; }); })[0];
    App.askLog.push({ html: hit ? hit.a() : "I can answer from the records on this desk: what is at risk, why, what a plan would cost, and what changed since this morning. Try one of the questions below." });
    render();
  };
})();
