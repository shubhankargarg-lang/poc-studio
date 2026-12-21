/* Layout kit: the neat, finished look used from the first Gate B sketch to the final build (references/sketch-standard.md).
   Parts only, no pages. The layout is decided first, from the need (SKILL.md step 19); these parts then draw it.
   Icons are Material names mapped to Lucide in assets/craft/icons.js; an unmapped name fails scripts/sketch_shots.py. */
(function () {
  var A = App, ic = A.ic, K = A.kit = {};
  K.btn = function (label, js, kind) { return '<button class="es-btn es-btn--' + (kind || "outline") + '" onclick="' + (js || "") + '">' + label + "</button>"; };
  K.chip = function (icon) { return '<span class="kt-ic">' + ic(icon) + "</span>"; };                       // for things: a product, document, quick action
  K.person = function (p, size) { return A.avatar(typeof p === "string" ? A.personById(p) : p, size || 32); };
  K.none = function (t) { return '<p class="kt-none">' + t + "</p>"; };
  // a white pane: small muted icon, title, optional count and one sub line
  K.pane = function (icon, title, body, o) { o = o || {}; return '<section class="kt-pane"><h4>' + (icon ? '<span class="kt-i">' + ic(icon, "sm") + "</span>" : "") + title + (o.count != null ? '<span class="kt-n">' + o.count + "</span>" : "") + "</h4>" + (o.sub ? '<div class="ux-sub">' + o.sub + "</div>" : "") + body + "</section>"; };
  // the one AI card on a page: brand-solid, so it never reads as another white card
  K.ai = function (who, head, text, actions) { return '<section class="kt-ai"><small><i></i>' + who + "</small><b>" + head + "</b>" + (text ? "<p>" + text + "</p>" : "") + (actions ? '<div class="ux-row">' + actions + "</div>" : "") + "</section>"; };
  K.row = function (lead, title, sub, right) { return '<div class="kt-row">' + lead + '<div class="ux-grow">' + A.cell(title, sub || "") + "</div>" + (right || "") + "</div>"; };
  K.kv = function (rows) { return "<div>" + rows.map(function (r) { return '<div class="kt-kv"><span>' + (r[2] ? '<span class="kt-i">' + ic(r[2], "sm") + "</span>" : "") + r[0] + "</span><b>" + r[1] + "</b></div>"; }).join("") + "</div>"; };   // [label, value, icon]
  var mark = function (i, now) { return i < now ? "done" : i === now ? "now" : ""; };
  K.steps = function (list, now) { return '<div class="kt-steps">' + list.map(function (x, i) { return '<span class="' + mark(i, now) + '"><i></i>' + x + "</span>"; }).join("") + "</div>"; };
  K.vsteps = function (list, now, note) { return '<div class="kt-v">' + list.map(function (x, i) { return '<div class="' + mark(i, now) + '"><i></i><div><b>' + x + "</b>" + (i === now && note ? "<span>" + note + "</span>" : "") + "</div></div>"; }).join("") + "</div>"; };
  // a document as it was read: [field, value, "hit" | "bad"]
  K.doc = function (title, rows) { return '<div class="kt-doc"><div><div class="ux-sub">' + title + "</div>" + rows.map(function (r) { return '<div class="kt-f ' + (r[2] || "") + '"><span>' + r[0] + "</span>" + r[1] + "</div>"; }).join("") + "</div></div>"; };
  K.grow = function (html) { return html.replace(/class="/, 'class="kt-grow '); };   // the card in a column that takes the spare height and scrolls inside (default: the last one)
  K.two = function (a, b, even) { return '<div data-panes class="kt-two' + (even ? " is-even" : "") + '"><div class="ux-col">' + a + '</div><div class="ux-col">' + b + "</div></div>"; };

  // ---- phone, for a persona with "device":"phone": one column, the action fixed at the foot, 60 px targets
  K.big = function (label, js, icon, main) { return '<button class="kt-big' + (main ? " main" : "") + '" onclick="' + (js || "") + '">' + (icon ? ic(icon) : "") + label + "</button>"; };
  K.phone = function (body, foot) { return '<div class="kt-phone">' + body + (foot ? '<div class="foot">' + foot + "</div>" : "") + "</div>"; };

  // ---- chat, centred; the canvas opens beside it
  K.composer = function (ph) { return '<div class="es-composer"><textarea rows="1" placeholder="' + (ph || "Ask for anything") + '"></textarea><div class="es-composer__bar"><button class="es-icbtn es-icbtn--round" aria-label="Add a file">' + ic("add") + '</button><span class="grow"></span><button class="es-icbtn es-icbtn--round es-send is-ready" aria-label="Send">' + ic("arrow_upward") + "</button></div></div>"; };
  // chat home: moving client mark, greeting, composer, up to three quick actions {icon,title,sub,js}; the first is the main one
  K.start = function (o) { return '<div class="kt-start"><div class="kt-hero"><div class="kt-orb"><i></i><i></i>' + (window.CLIENT_LOGO ? '<img src="' + window.CLIENT_LOGO + '" alt="">' : "") + '</div><h1 class="kt-hi">' + o.hello + "</h1><p>" + (o.line || "How can I help you today?") + "</p></div>" + K.composer(o.placeholder) +
    '<div class="kt-qa">' + (o.actions || []).slice(0, 3).map(function (q, i) { return '<button class="' + (i ? "" : "main") + '" onclick="' + (q.js || "") + '">' + K.chip(q.icon) + "<b>" + q.title + "</b><span>" + (q.sub || "") + "</span></button>"; }).join("") + "</div>" + (o.below || "") + "</div>"; };
  // messages: {me:"text"} | {ai:"text"} | {note:"text"} | {html:"..."}
  K.thread = function (list, ph) { return '<section class="kt-chat"><div class="th"><div class="in">' + list.map(function (m) {
      return m.me ? '<div class="kt-turn me"><div class="kt-say">' + m.me + "</div>" + A.avatar(A.persona(), 28) + "</div>" : m.ai ? '<div class="kt-turn"><span class="kt-mark">' + ic("smart_toy", "sm") + '</span><div class="kt-ans">' + m.ai + "</div></div>" : m.note ? '<div class="kt-note">' + m.note + "</div>" : m.html; }).join("") +
    '</div></div><div class="in">' + K.composer(ph || "Ask or change something") + "</div></section>"; };
  K.solo = function (list, ph) { return '<div class="kt-solo">' + K.thread(list, ph) + "</div>"; };
  K.canvas = function (list, c) { return '<div class="kt-cc">' + K.thread(list, c.placeholder) + '<section class="kt-canvas"><header><h2>' + K.chip(c.icon) + c.title + "</h2>" + (c.steps ? K.steps(c.steps, c.now) : "") + '</header><div class="bd">' + c.body + "</div>" + (c.foot ? "<footer>" + c.foot + "</footer>" : "") + "</section></div>"; };

  // columns of any number and width, as the screen brief asks: cols("264px 1fr 360px", [html, html, html])
  K.cols = function (widths, list) { return '<div data-panes class="kt-cols" style="grid-template-columns:' + widths.replace(/(^|\s)([\d.]*fr)/g, "$1minmax(0,$2)") + '">' + list.map(function (h) { return '<div class="ux-col">' + h + "</div>"; }).join("") + "</div>"; };
  // who this record is about: {person, line, actions, facts: [[icon, label, value]]}
  K.who = function (p) { return '<aside class="kt-pane kt-id"><div class="who">' + A.avatar(p.person, 96) + "<h2>" + p.person.name + "</h2><span>" + (p.line || "") + '</span><div class="ux-row">' + (p.actions || "") + "</div></div>" +
      (p.facts || []).map(function (f) { return '<div class="kt-idl">' + ic(f[0], "sm") + "<div><small>" + f[1] + "</small>" + f[2] + "</div></div>"; }).join("") + "</aside>"; };
  K.tiles = function (list) { return '<div class="kt-tiles">' + list.map(function (t) { return "<div>" + K.chip(t[0]) + "<b>" + t[1] + "</b><span>" + t[2] + '</span><div style="margin-top:6px">' + A.cell(t[3], t[4] || "") + "</div></div>"; }).join("") + "</div>"; };   // [icon, figure, label, name, sub]
})();
