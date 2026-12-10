/* PocDocs — documents as data. A document in the data pack is rendered as a real-looking page
   (letterhead, fields, table, stamp/signature line) inside the DS viewer, and fields the agent checked
   are marked. Never show a document only as a file card: the audience must be able to open it.

   Document shape (data-pack.json):
     { id, title, issuer, kind:'receipt'|'statement'|'report'|'form'|'letter', date, ref,
       logo:'client'|null, pages:1,
       fields: [[label, value, mark?]],        // mark: 'ok' | 'bad' | 'check' (agent-checked)
       table:  { cols:[...], rows:[[...]] , total? },
       body:   ["paragraph", ...],
       sign:   "Signed · Site manager" }

   API
     PocDocs.page(doc, {focus: label})  -> HTML for one page (the field named in focus is outlined)
     PocDocs.viewer(docs, {active: id, focus, legend})  -> viewer with a document picker, page count and zoom
     PocDocs.bind(root)                 // wires picker and zoom inside root (call after render)
*/
(function () {
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function ic(n) { return '<span class="es-ic sm" aria-hidden="true">' + n + "</span>"; }
  var MARK = { ok: ["check_circle", "var(--text-success-primary)"], bad: ["cancel", "var(--text-error-primary)"], check: ["auto_awesome", "var(--icon-ai)"] };
  function page(d, o) {
    o = o || {};
    var logo = d.logo === "client" && window.CLIENT_LOGO ? '<img src="' + window.CLIENT_LOGO + '" alt="" style="height:22px">' : '<b style="font:500 13px/20px var(--font-sans)">' + esc(d.issuer || "") + "</b>";
    var f = (d.fields || []).map(function (r) {
      var m = MARK[r[2]], foc = o.focus && o.focus === r[0];
      return '<div style="display:grid;grid-template-columns:44% 1fr 18px;gap:8px;padding:4px 6px;border-radius:4px;' +
        (foc ? "outline:2px solid " + (m ? m[1] : "var(--border-brand)") + ";background:var(--bg-secondary)" : "") + '">' +
        '<span style="color:var(--text-tertiary)">' + esc(r[0]) + '</span><span class="' + (/\d/.test(r[1]) ? "es-mono-v" : "") + '">' + esc(r[1]) + "</span>" +
        (m ? '<span style="color:' + m[1] + '">' + ic(m[0]) + "</span>" : "<span></span>") + "</div>";
    }).join("");
    var t = d.table ? '<table style="width:100%;border-collapse:collapse;margin-top:12px"><tr>' + d.table.cols.map(function (c) { return '<th style="text-align:left;font:500 11px/14px var(--font-sans);color:var(--text-tertiary);border-bottom:1px solid var(--border-secondary);padding:4px 6px">' + esc(c) + "</th>"; }).join("") + "</tr>" +
      d.table.rows.map(function (r) { return "<tr>" + r.map(function (c) { return '<td style="padding:4px 6px;border-bottom:1px solid var(--border-tertiary)">' + esc(c) + "</td>"; }).join("") + "</tr>"; }).join("") +
      (d.table.total ? '<tr><td colspan="' + (d.table.cols.length - 1) + '" style="padding:6px;text-align:right;color:var(--text-tertiary)">Total</td><td style="padding:6px"><b>' + esc(d.table.total) + "</b></td></tr>" : "") + "</table>" : "";
    var b = (d.body || []).map(function (p) { return '<p style="margin:8px 0">' + esc(p) + "</p>"; }).join("");
    return '<div class="es-viewer__page pocdoc" style="text-align:left;font:400 12px/16px var(--font-sans);color:var(--text-primary);transform-origin:top center">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid var(--border-secondary);padding-bottom:8px;margin-bottom:12px">' + logo +
      '<span style="color:var(--text-tertiary)">' + esc(d.ref || "") + (d.date ? " · " + esc(d.date) : "") + "</span></div>" +
      '<div style="font:500 17px/20px var(--font-serif);margin-bottom:8px">' + esc(d.title) + "</div>" + b + f + t +
      (d.sign ? '<div style="margin-top:24px;padding-top:8px;border-top:1px dashed var(--border-secondary);color:var(--text-tertiary)">' + esc(d.sign) + "</div>" : "") + "</div>";
  }
  function viewer(docs, o) {
    o = o || {}; var act = docs.filter(function (d) { return d.id === o.active; })[0] || docs[0];
    if (!act) return '<div class="es-empty">No documents on this record</div>';
    var marks = (act.fields || []).filter(function (r) { return r[2]; }), bad = marks.filter(function (r) { return r[2] === "bad"; }).length;
    return '<div class="es-viewer pocdocs" data-zoom="1">' +
      '<div class="es-viewer__hd"><label class="es-field es-select" style="width:auto;max-width:60%;height:32px">' + ic("description") + '<select data-doc-pick style="all:unset;font:inherit;cursor:pointer;flex:1;min-width:0">' + docs.map(function (d) { return '<option value="' + esc(d.id) + '"' + (d === act ? " selected" : "") + ">" + esc(d.title) + "</option>"; }).join("") + "</select>" + ic("expand_more") + "</label>" +
      '<span class="es-row" style="gap:4px;margin-left:auto"><span class="es-cap">Page 1 of ' + (act.pages || 1) + '</span><button class="es-icbtn" data-zoom-d="-1" title="Zoom out">' + ic("zoom_out") + '</button><button class="es-icbtn" data-zoom-d="1" title="Zoom in">' + ic("zoom_in") + "</button></span></div>" +
      (marks.length ? '<div class="es-row es-cap" style="gap:12px;padding:8px 12px">' + ic("verified") + "Extracted and verified · " + marks.length + " fields" + (bad ? ' · <span style="color:var(--text-error-primary)">' + bad + " flagged</span>" : "") + "</div>" : "") +
      '<div class="es-viewer__doc">' + page(act, o) + "</div></div>";
  }
  function bind(root) {
    (root || document).querySelectorAll(".pocdocs").forEach(function (v) {
      var z = 1, pg = v.querySelector(".pocdoc");
      v.querySelectorAll("[data-zoom-d]").forEach(function (b) { b.onclick = function () { z = Math.max(.7, Math.min(1.6, z + .15 * b.dataset.zoomD)); pg.style.transform = "scale(" + z + ")"; }; });
      var sel = v.querySelector("[data-doc-pick]"); if (sel) sel.onchange = function () { v.dispatchEvent(new CustomEvent("docpick", { bubbles: true, detail: sel.value })); };
    });
  }
  window.PocDocs = { page: page, viewer: viewer, bind: bind };
})();
