/* Document viewer: attachments open as the real file. PDFs show every page (rendered from the PDF) with Download;
   spreadsheets show the sheet as a grid with Download (.xlsx). It sits on its own layer above drawers and modals,
   so closing it returns to whatever was open. Registry: App.DOCS (gen/docs.py). */
(function () {
  var A = App, esc = A.esc, ic = A.ic, q = A.q;
  function doc(name) { return (A.DOCS || {})[name]; }
  // a real file-type badge (document with folded corner and a coloured type label), used everywhere a file is shown
  A.fileBadge = function (name, h) {
    h = h || 36; var ext = ((name || "").match(/\.(\w+)$/) || [, "file"])[1].toLowerCase();
    var col = { pdf: "#D92D20", xlsx: "#079455", xls: "#079455", csv: "#079455", docx: "#1570EF", doc: "#1570EF", pptx: "#E04F16", png: "#7A5AF8", jpg: "#7A5AF8" }[ext] || "#667085";
    var lab = ext.toUpperCase().slice(0, 4), w = Math.round(h * 0.8);
    return '<span class="ux-fbadge" style="width:' + w + 'px;height:' + h + 'px"><svg viewBox="0 0 32 40" width="' + w + '" height="' + h + '" aria-hidden="true">' +
      '<path d="M4 1.5h16.5L30.5 11.5V36a2.5 2.5 0 0 1-2.5 2.5H4A2.5 2.5 0 0 1 1.5 36V4A2.5 2.5 0 0 1 4 1.5z" fill="#fff" stroke="#D0D5DD" stroke-width="1.5"/>' +
      '<path d="M20.5 1.5V9a2.5 2.5 0 0 0 2.5 2.5h7.5" fill="none" stroke="#D0D5DD" stroke-width="1.5"/>' +
      '<rect x="0" y="19" width="' + (lab.length > 3 ? 26 : 22) + '" height="12" rx="2.5" fill="' + col + '"/>' +
      '<text x="' + ((lab.length > 3 ? 26 : 22) / 2) + '" y="27.6" text-anchor="middle" font-family="Inter,Geist,system-ui,sans-serif" font-size="7.4" font-weight="700" fill="#fff">' + lab + "</text></svg></span>";
  };
  A.fileIcon = function (name) { return /\.pdf$/i.test(name) ? "picture_as_pdf" : /\.xlsx$/i.test(name) ? "table_view" : "attach_file"; };
  // one chip for every attachment in the app
  A.fileChip = function (name, size) {
    if (!name) return "";
    return '<button class="es-btn es-btn--tertiary es-btn--' + (size || "sm") + ' ux-file" title="Open ' + esc(name) + '" onclick="event.stopPropagation();App.fileOpen(' + q(name).replace(/"/g, "&quot;") + ')">' + A.fileBadge(name, 18) + esc(name) + "</button>";
  };
  A.fileChips = function (list) { list = (list || []).filter(Boolean); return list.length ? '<div class="ux-row" style="flex-wrap:wrap;gap:6px;margin-top:8px">' + list.map(function (f) { return A.fileChip(f); }).join("") + "</div>" : ""; };

  function close() { var el = document.getElementById("docLayer"); if (el) el.remove(); document.removeEventListener("keydown", onKey, true); }
  function onKey(e) { if (e.key === "Escape") { e.stopPropagation(); close(); } }
  A.docClose = close;

  A.docDownload = function (name) {
    var d = doc(name), url = d && (window.ASSETS || {})[d.file];
    if (!url) return App.toast("This file isn't in the demo", null, { icon: "error" });
    try {
      var bin = atob(url.split(",")[1]), arr = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
      var blob = new Blob([arr], { type: url.slice(5, url.indexOf(";")) }), a = document.createElement("a");
      a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
      App.toast("Downloading " + name, null, { icon: "download" });
    } catch (e) { App.toast("This preview blocks downloads. Open the prototype in its own tab to download.", null, { icon: "error" }); }
  };

  function sheet(d) {
    var cols = d.cols.length, L = "ABCDEFGHIJ";
    var num = function (v) { return typeof v === "number"; };
    var cell = function (v) { return v == null ? "" : num(v) ? v.toLocaleString("en-US") : esc(v); };
    var head = '<tr><th class="ux-xh"></th>' + d.cols.map(function (c, i) { return '<th class="ux-xh">' + L[i] + "</th>"; }).join("") + "</tr>";
    var r1 = '<tr><td class="ux-xn">1</td>' + d.cols.map(function (c) { return '<td class="ux-xc ux-xhead">' + esc(c) + "</td>"; }).join("") + "</tr>";
    var rows = d.rows.map(function (r, i) {
      var last = d.rows.length - 1 === i && /^Total/.test(r[0]);
      return '<tr><td class="ux-xn">' + (i + 2) + "</td>" + r.map(function (v) { return '<td class="ux-xc' + (num(v) ? " ux-xr" : "") + (last ? " ux-xtot" : "") + '">' + cell(v) + "</td>"; }).join("") + "</tr>"; }).join("");
    var note = d.note ? '<tr><td class="ux-xn">' + (d.rows.length + 2) + '</td><td class="ux-xc" colspan="' + cols + '"></td></tr><tr><td class="ux-xn">' + (d.rows.length + 3) + '</td><td class="ux-xc ux-xnote" colspan="' + cols + '">' + esc(d.note) + "</td></tr>" : "";
    return '<div class="ux-xsheet"><table>' + head + r1 + rows + note + "</table></div>" +
      '<div class="ux-xtabs"><span class="is-active">' + esc(d.sheet) + "</span></div>";
  }

  A.fileOpen = function (name) {
    var d = doc(name);
    close();
    var body;
    if (!d) body = '<div class="es-empty">' + esc(name) + " isn't part of the demo.</div>";
    else if (d.kind === "pdf") body = d.pages.map(function (p, i) { return '<img class="ux-pdfpage" alt="' + esc(d.title) + ", page " + (i + 1) + '" src="' + ((window.ASSETS || {})[p] || "") + '">'; }).join("");
    else body = sheet(d);
    var pages = d && d.kind === "pdf" ? d.pages.length + (d.pages.length > 1 ? " pages" : " page") : d ? "Sheet · " + d.rows.length + " rows" : "";
    var el = document.createElement("div");
    el.id = "docLayer"; el.className = "ux-doclayer";
    el.innerHTML = '<div class="ux-docbox" role="dialog" aria-label="' + esc(name) + '">' +
      '<div class="ux-dochd">' + A.fileBadge(name, 40) + '<div class="ux-grow" style="min-width:0"><div class="ux-strong ux-clip">' + esc(name) + '</div><div class="ux-sub">' + esc(d ? d.sub : "") + (pages ? " · " + pages : "") + "</div></div>" +
      (d ? '<button class="es-btn es-btn--secondary es-btn--sm" onclick="App.docDownload(' + q(name).replace(/"/g, "&quot;") + ')">' + ic("download", "sm") + "Download " + (d.kind === "pdf" ? "PDF" : ".xlsx") + "</button>" : "") +
      '<button class="es-icbtn" title="Close" onclick="App.docClose()">' + ic("close") + "</button></div>" +
      '<div class="ux-docbd' + (d && d.kind === "pdf" ? " is-pdf" : "") + '">' + body + "</div></div>";
    el.onclick = function (e) { if (e.target === el) close(); };
    (document.getElementById("root") || document.body).appendChild(el);
    document.addEventListener("keydown", onKey, true);
  };
})();
