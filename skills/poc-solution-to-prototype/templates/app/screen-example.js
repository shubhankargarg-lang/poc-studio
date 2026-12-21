/* How to call the App helpers (title, kpis, card, bars, insight, table, decision). NOT a layout to copy:
   write one screen-<name>.js per screen from its screen brief (SKILL.md step 19). build.py leaves this file out. */
(function () {
  var A = App, esc = A.esc, q = A.q;
  A.screens.home = function (s) {
    var rows = s.queue.filter(A.inScope), needs = rows.filter(function (r) { return r.status === "Needs you"; });
    return A.title("Good morning, " + A.persona().name.split(" ")[0]) +
      A.kpis([{ label: "Need a person", value: String(needs.length), line: "of " + rows.length + " open" }, { label: "KPI two", value: "—", line: "with its limit" }, { label: "KPI three", value: "—", line: "with its delta" }, { label: "KPI four", value: "—", line: "trend", spark: [5, 4, 4, 3, 2] }]) +
      '<div class="ux-grid ux-g3">' + A.card("Distribution", "Bars filter the table", A.bars([{ key: "a", label: "Cause A", value: 3, tone: "bad" }, { key: "b", label: "Cause B", value: 1 }]), null, "insights") +
      A.card("Second chart", "", '<div class="ux-sub">Stage or reason chart</div>', null, "stacked_bar_chart") + A.insight("One sentence with the number", "Why, and what a person should do.", "", "Named agent") + "</div>" +
      A.table({ key: "work", title: "Work", rows: rows, search: function (r) { return r.name + " " + r.id; }, onRow: function (r) { return "App.go('queue-rec'," + q(r.id) + ")"; },
        cols: [{ label: "Record", html: function (r) { var o = (s.orgs || []).filter(function (x) { return x.id === r.org; })[0]; return '<div class="ux-row">' + (o ? A.logo(o, 28) : "") + A.cell(esc(r.name), '<span class="ux-mono">' + r.id + "</span> · " + esc(r.city)) + "</div>"; } },
               { label: "Owner", html: function (r) { var p = A.personById(r.owner); return '<div class="ux-row">' + A.avatar(p, 24) + esc(p.name) + "</div>"; } }, { label: "Why", html: function (r) { return A.cell(esc(r.why), ""); } }, { label: "Status", html: function (r) { return A.tag(r.status); } }] });
  };
  A.screens.queue = function (s) { return A.screens.home(s).replace(/<h1[^>]*>[^<]*<\/h1>/, '<h1 class="ux-row">Work queue</h1>'); };   // work screens get a page title, not a greeting
  A.screens["queue-rec"] = function (s, id) {
    var r = s.queue.filter(function (x) { return x.id === id; })[0];
    return '<div class="ux-row" style="gap:16px">' + A.thing(r, 96, 72) + '<div class="ux-grow">' + A.title(esc(r.name) + " " + A.tag(r.status), '<button class="es-btn es-btn--outline">Send back</button><button class="es-btn es-btn--primary" onclick="App.decision({title:\'Approve ' + r.id + '\',terms:\'<span>Terms strip</span>\',numbers:[[\'Number\',\'Value\',\'Limit\',\'ok\']],conditions:[\'A condition\'],button:\'Approve\',onOk:function(){App.toast(\'Approved\')}})">Approve</button>', ["Work queue", "App.go('queue')"]) + "</div></div>" +
      A.kpis([{ label: "Number vs limit", value: "—", line: "of the limit" }, { label: "Two", value: "—" }, { label: "Three", value: "—" }, { label: "Four", value: "—" }]);
  };
})();
