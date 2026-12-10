/* Per-account records for the shared account structure (Overview · Orders & supply · Calls · Follow-ups · Intelligence).
   Copperline keeps its hand-written story in the data pack; every other account gets the same kinds of records,
   derived from its own numbers and signals and seeded by its id so they never change between visits. */
(function () {
  var A = App;
  function seed(k) { var h = 2166136261; for (var i = 0; i < k.length; i++) { h ^= k.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; } return function () { h ^= h << 13; h >>>= 0; h ^= h >> 17; h ^= h << 5; h >>>= 0; return (h % 10000) / 10000; }; }
  var MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], DOW = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  function day(offset, weekday) { var d = new Date(2026, 11, 8 + offset); if (weekday) while (d.getDay() === 0 || d.getDay() === 6) d.setDate(d.getDate() + (offset < 0 ? -1 : 1)); return { d: d, short: d.getDate() + " " + MON[d.getMonth()], long: DOW[d.getDay()] + " " + d.getDate() + " " + MON[d.getMonth()] }; }
  var ITEMS = {
    Restaurants: [["10482", "Long-cut 3/8\" skin-on, 6×5 lb", .46], ["10517", "Crinkle-cut 1/2\", 6×5 lb", .22], ["10633", "Seasoned wedges, 6×5 lb", .18], ["10701", "Sweet potato fries, 6×2.5 lb", .14]],
    Retail: [["20114", "Golden Crinkles, 2 lb bag", .38], ["20118", "Shoestring fries, 2 lb bag", .27], ["20240", "Air-fryer wedges, 1.5 lb bag", .2], ["20310", "Hash brown patties, 1.4 lb box", .15]],
    Foodservice: [["30401", "Straight-cut 3/8\", 6×5 lb", .41], ["30455", "Tater bites, 6×4 lb", .24], ["30512", "Wedges, skin-on, 6×5 lb", .2], ["30560", "Hash brown patties, 6×5 lb", .15]]
  };
  var HUBS = ["Chicago", "Dallas", "Atlanta", "Columbus", "Denver", "Reno", "Harrisburg", "Kansas City", "Portland", "Phoenix"];
  var PLANTS = [["Othello, WA", "Russet Burbank", "Hartley Farms"], ["Plover, WI", "Russet Norkotah", "Central Sands Growers"], ["American Falls, ID", "Ranger Russet", "Snake River Farms"], ["Easton, ME", "Shepody", "Aroostook Growers"]];
  var cache = {};

  A.acctData = function (s, a) {
    if (cache[a.id]) return cache[a.id];
    var r = seed(a.id), seg = ITEMS[a.segment] || ITEMS.Restaurants, wk = a.volWkLb, sg = A.sigs(a.id), city = a.hq.split(",")[0];
    var hubs = [city].concat(HUBS.filter(function (h) { return h !== city; }).sort(function () { return r() - .5; }).slice(0, wk > 250000 ? 2 : 1));
    var base = 71500 + Math.floor(r() * 900), shortWk = a.fillWk < 99;
    // deliveries this week
    var deliveries = hubs.map(function (h, i) {
      var planned = Math.round(wk * (i ? .7 / (hubs.length - 1) : .3) / 1000) * 1000, isShort = shortWk && i === hubs.length - 1;
      var conf = isShort ? Math.round(planned * (1 - (100 - a.fillWk) / 100 * hubs.length) / 1000) * 1000 : planned, dd = day(-1 + i * 2, true);
      return { id: "DLV-" + (base + i * 3), dc: h + " warehouse", planned: planned, confirmed: conf, ship: dd.long, status: i === 0 ? "Shipped" : isShort ? "Short" : "Scheduled" };
    });
    // open orders, this week and next
    var orders = [];
    ["Wk 50", "Wk 51"].forEach(function (w, wi) { seg.forEach(function (it, i) { if (wi && i > 1) return; orders.push({ id: "SO-" + (4482300 + Math.floor(r() * 9000)), sku: it[0], item: it[1], week: w, lb: Math.round(wk * it[2] / 1000) * 1000, status: wi ? "Open" : (shortWk && i === 0 ? Math.round(a.fillWk) + "% confirmed" : "Confirmed") }); }); });
    // potato batches feeding the account
    var pl = PLANTS[Math.floor(r() * PLANTS.length)];
    var lots = [0, 1, 2].map(function (i) { return { id: "L-" + (200 + Math.floor(r() * 700)), variety: pl[1], grower: i === 2 ? PLANTS[(PLANTS.indexOf(pl) + 1) % 4][2] : pl[2], lb: Math.round(wk * (.4 - i * .1) / 1000) * 1000, status: i === 2 && shortWk ? "On hold" : "Released", note: i === 2 && shortWk ? "Fry colour check failed; re-test Thu" : i === 0 ? "Running at " + pl[0] : "In storage, " + pl[0] }; });
    // 12 weeks of orders, shaped by the account's signals
    var risk = sg.filter(function (x) { return x.pts < 0; }).reduce(function (t, x) { return t + x.pts; }, 0), grow = sg.filter(function (x) { return x.pts > 0; }).reduce(function (t, x) { return t + x.pts; }, 0);
    var slope = (grow * .0016) + (risk * .0026);
    var weeks = []; for (var i = 0; i < 12; i++) { var lift = i < 6 ? 0 : slope * (i - 5); weeks.push(["W" + (39 + i), Math.round(wk / 1000 * (1 + lift + (r() - .5) * .03))]); }
    // calls: one recorded review, plus the call behind any call/email signal; one upcoming call with a prep pack
    var c = a.contact, cmts = (s.commitments || []).filter(function (x) { return x.acct === a.id; });
    var recSig = sg.filter(function (x) { return /call/i.test(x.src || "") || /Call/.test(x.source || ""); })[0], lead = sg[0];
    var calls = [];
    if (recSig) {
      var when = (recSig.source || "").split("·").pop().trim();
      var wd = (function () { var m = when.match(/(\d+) (\w{3})/); if (!m) return when; var d = new Date(2026, MON.indexOf(m[2]), +m[1]); return DOW[d.getDay()] + " " + when; })();
      calls.push({ id: a.id + "~C1", title: recSig.title.replace(new RegExp("^" + a.name.split(" ")[0] + "\\s*"), "").replace(/^./, function (m) { return m.toUpperCase(); }), date: wd, dur: (22 + Math.floor(r() * 18)) + " min", with: [c],
        summary: [recSig.detail, "Next step agreed: " + (a.next.text === "No action" ? "check in after the holidays" : a.next.text.toLowerCase()) + "."],
        crm: [{ field: "Account · Next step", before: "—", after: a.next.text === "No action" ? "Check in January" : a.next.text }, { field: "Activity", before: "—", after: "Call logged: " + when }],
        commitments: cmts.map(function (m, k) { return { id: m.id, text: m.text, owner: a.owner, due: m.due, status: m.status, line: 3 }; }),
        lines: [["00:40", c, "Thanks for making time. Quick one on our side: " + recSig.detail.charAt(0).toLowerCase() + recSig.detail.slice(1)], ["01:15", a.owner, "That's useful to know. What would help most from us?"], ["03:30", c, recSig.title + ", so we'd like to plan it with you."], ["04:05", a.owner, (cmts[0] ? "I'll " + cmts[0].text.charAt(0).toLowerCase() + cmts[0].text.slice(1) + " by " + cmts[0].due + "." : "I'll come back to you with options this week.")]] });
    }
    var mbr = day(-14 - Math.floor(r() * 10), true);
    calls.push({ id: a.id + "~C2", title: "Monthly business review", date: mbr.long, dur: (30 + Math.floor(r() * 15)) + " min", with: [c],
      summary: ["Delivered " + a.fill4w.toFixed(1) + "% over the last four weeks; " + a.ytdLb.toFixed(1) + "M lb bought this year against a " + a.planLb.toFixed(1) + "M lb plan.", lead ? "Raised: " + lead.title.charAt(0).toLowerCase() + lead.title.slice(1) + "." : "No issues raised; volumes steady."],
      crm: [{ field: "Account · Bought this year", before: (a.ytdLb - .6).toFixed(1) + "M lb", after: a.ytdLb.toFixed(1) + "M lb", applied: mbr.short }, { field: "Activity", before: "—", after: "Call logged: monthly business review", applied: mbr.short }],
      commitments: [], lines: [["02:10", c, "Overall the last month went well on our side."], ["02:40", a.owner, "Good to hear. Deliveries were " + a.fill4w.toFixed(1) + "% across your warehouses."], ["09:20", c, lead ? lead.detail : "Nothing new from us this month."], ["09:45", a.owner, "Noted. I'll keep an eye on it and we'll pick it up next month."]] });
    var upd = day(3 + Math.floor(r() * 7), true), hr = [10, 11, 14, 15][Math.floor(r() * 4)];
    var docs = Object.keys(A.DOCS || {}).filter(function (n) { return n.toLowerCase().indexOf(a.name.split(" ")[0].toLowerCase()) >= 0; });
    var upcoming = [{ id: a.id + "~U1", title: lead && lead.pts < 0 ? "Account review" : lead ? "Q1 planning call" : "Quarterly check-in", date: upd.long, time: hr + ":00–" + hr + ":30", when: "In " + (Math.round((upd.d - new Date(2026, 11, 8)) / 864e5)) + " days", with: [c], from: A.pname(c), updated: "today 07:15",
      why: sg.slice(0, 2).map(function (x) { return x.title + "."; }).concat(cmts.filter(function (m) { return m.status !== "Done"; }).slice(0, 1).map(function (m) { return "You still owe them: " + m.text.charAt(0).toLowerCase() + m.text.slice(1) + " (due " + m.due + ")."; })).concat(sg.length ? [] : ["Steady account: " + a.fill4w.toFixed(1) + "% delivered over four weeks."]),
      tiles: [["Delivered this week", a.fillWk.toFixed(1) + "%", "usually " + a.fill4w.toFixed(1) + "%"], ["Open orders", A.lb ? A.lb(a.openOrdersLb) : a.openOrdersLb, "next 4 weeks"], ["Bought this year", a.ytdLb.toFixed(1) + "M lb", "plan was " + a.planLb.toFixed(1) + "M lb"]],
      points: (sg.length ? sg.slice(0, 2).map(function (x) { return [x.title, x.detail]; }) : [["Confirm volumes", "Check the next four weeks of orders against their plan."]]).concat([["Agree the next step", a.next.text === "No action" ? "Agree when to talk again in January." : a.next.text + "."]]),
      asks: lead ? [[lead.pts < 0 ? "What will you do about it?" : "Can you supply the extra volume?", lead.pts < 0 ? "Say what you've found, what you can offer, and when you'll confirm it. Don't commit to price on the call." : "Yes, from " + pl[0] + ". Supply planning confirms the weekly numbers before the call."]] : [],
      owe: cmts.filter(function (m) { return m.status !== "Done"; }).map(function (m) { return [calls[0] && calls[0].commitments.some(function (x) { return x.id === m.id; }) ? calls[0].id : null, m.id]; }).filter(function (x) { return x[0]; }),
      files: docs.slice(0, 2).map(function (n) { return [n, /xlsx$/.test(n) ? "Excel · shared plan" : "PDF · latest version"]; }) }];
    // the order summary for the Orders tab
    var v = weeks.map(function (w) { return w[1]; }), f6 = v.slice(0, 6).reduce(function (x, y) { return x + y; }, 0) / 6, l6 = v.slice(6).reduce(function (x, y) { return x + y; }, 0) / 6, ch = Math.round((l6 / f6 - 1) * 1000) / 10;
    var short = deliveries.reduce(function (n, d) { return n + d.planned - d.confirmed; }, 0);
    var verb = ch > 1 ? "growing" : ch < -1 ? "falling" : "steady";
    var pointers = [["Orders are " + verb, ch > 1 ? "Up " + ch + "% on the six weeks before." : ch < -1 ? "Down " + Math.abs(ch) + "% on the six weeks before." : "Within 1% of the six weeks before."],
      [short ? "Short this week" : "Delivered in full", short ? A.lbs(short) + " lb short at " + deliveries.filter(function (d) { return d.status === "Short"; }).map(function (d) { return d.dc.split(" ")[0]; }).join(", ") + "; " + lots.filter(function (l) { return l.status === "On hold"; }).length + " batch on hold." : "Every warehouse gets what it ordered this week."]]
      .concat(sg.slice(0, 2).map(function (x) { return [x.title, x.detail]; }))
      .concat([["Supplied from " + pl[0], pl[1] + " potatoes from " + pl[2] + "."], ["Next step", a.next.text === "No action" ? "Nothing needed this week." : a.next.text + "."]]);
    var summary = a.name.split(" ")[0] + "'s orders are " + verb + (short ? ", and we are " + A.lbs(short) + " lb short this week." : ", and every warehouse is in full this week.");
    cache[a.id] = { deliveries: deliveries, orders: orders, lots: lots, weeks: weeks, change: ch, short: short, pointers: pointers.slice(0, 6), summary: summary, plant: pl[0], calls: calls, upcoming: upcoming };
    return cache[a.id];
  };
})();
