/* Chat-first home (the Sirion support-portal pattern): Greeting → Composer → what needs you under the input.
   A question streams its steps ("Checked N things ›"), then lands as an answer with cards you can act on.
   The same engine runs in the floating assistant on every other page, so the chat is common across the app. */
(function () {
  var A = App, esc = A.esc, ic = A.ic, q = A.q, D = window.DATA_PACK;
  A.chatLog = A.chatLog || [];

  function row(t, line) {
    return '<div class="es-xrow" style="cursor:pointer" onclick="App.go(\'tickets-rec\',' + q(t.id) + ')">' + (t.photo ? A.applicantAv(t, 32) : '<span class="es-av es-av--32 es-av--grey">' + A.initials(t.type === "query" ? A.org(t.employer).name : t.applicant) + "</span>") +
      '<div class="es-xrow__main"><b>' + esc(t.applicant) + "</b><span>" + esc(line || t.why) + "</span></div>" + A.tag(t.status) + '<span class="es-xrow__fig"><b>' + esc(t.id) + "</b><small>" + esc(A.slaText(t.slaLeftH)) + "</small></span></div>";
  }
  function btn(label, fn, primary, icon) { return '<button class="es-btn ' + (primary ? "es-btn--primary" : "es-btn--secondary") + '" onclick="' + fn + '">' + (icon ? ic(icon, "sm") : "") + esc(label) + "</button>"; }
  function sug(eyebrow, title, reasons, src, actions) {
    return '<div class="es-xsug" style="max-width:none;margin-top:8px"><span class="es-xsug__eyebrow">' + ic("auto_awesome", "sm") + esc(eyebrow) + "</span><h4>" + esc(title) + "</h4>" + (reasons && reasons.length ? "<ul>" + reasons.map(function (r) { return "<li>" + esc(r) + "</li>"; }).join("") + "</ul>" : "") +
      (src ? '<div class="es-xsug__src">' + src + "</div>" : "") + '<div class="es-row" style="gap:8px;flex-wrap:wrap">' + actions + "</div></div>";
  }

  // ---------------------------------------------------------------- what the assistant can answer (scripted from the data pack; free text matches keywords or a ticket)
  A.intents = [
    { id: "needs", q: "What needs me this morning?", k: ["need", "morning", "today", "priorit", "my day", "what's on", "whats on"],
      steps: function (s) { var me = A.persona(); return ["Read " + s.tickets.filter(function (t) { return t.owner === me.id && A.isOpen(t); }).length + " open tickets in your queue", "Checked SLAs and start dates", "Checked partner and employer replies since Friday", "Ranked by what slips first"]; },
      answer: function (s) {
        var list = ["RTW-24817", "VE-08841", "GQ-02219", "VA-31562"].map(A.T).filter(A.isOpen).filter(function (t) { return t.waitingOn === "Mobility"; });
        var chasing = s.tickets.filter(function (t) { return t.owner === A.persona().id && A.isOpen(t) && ["Partner", "Customer", "CSM"].indexOf(t.waitingOn) >= 0; }).length;
        return "<p>" + (list.length ? list.length + " tickets need you, the first one today:" : "Nothing needs you right now.") + "</p>" + (list.length ? '<div class="es-xrows">' + list.map(function (t) { return row(t); }).join("") + "</div>" : "") +
          "<p>Agents are chasing " + chasing + " others with employers, partners and CSMs. I'll bring each back here when it moves.</p>"; } },
    { id: "karthik", q: "Can Karthik Iyer start at Northwind Labs on 28 Dec?", k: ["karthik", "blue card", "rtw-24817", "northwind", "28 dec"],
      steps: function () { return ["Read the passport, Blue Card, offer letter and degree", "Matched Knowledge: EU Blue Card · changing employer in the first 12 months", "Checked €58,000 against the 2026 floor", "Checked invoice INV-DE-30418"]; },
      answer: function (s) {
        var f = s.flags;
        if (f.heroReleased) return "<p>Done. Karthik was handed to onboarding at " + esc(f.heroReleasedAt) + "; Luis Ortega has SC-00418231 in Service Cloud. Northwind Labs sees “Right to work complete · onboarding started”.</p>" + '<div class="es-xrows">' + row(A.T("RTW-24817")) + "</div>";
        return "<p>He has the right to work. The start date is the risk.</p>" +
          sug("Document agent · RTW-24817", "Approve with conditions", ["Salary €58,000 clears the €50,700 floor; the role matches his degree.", "His Blue Card is 7 months old, so the job change must be notified. The authority may suspend it for up to 30 days, which could run past 28 Dec to 6 Jan 2027.", "The €1,450 fee is unpaid, so onboarding waits for it."],
            A.channel("Notion") + " Blue Card · first 12 months &nbsp;" + A.channel("Email") + " 4 documents from Lena Vogt",
            (f.heroApproved ? (f.heroSent ? "" : btn("Send the answer to Lena", "App.heroSend()", true, "send")) : btn("Decide right to work", "App.heroDecide()", true, "gavel")) + btn("Open RTW-24817", "App.go('tickets-rec','RTW-24817')", false)); } },
    { id: "brightgate", q: "Ask Brightgate to file Ananya Desai's application", k: ["brightgate", "ananya", "va-31562", "file her", "uk visa"],
      steps: function () { return ["Opened VA-31562", "Checked the 5 filing documents", "Checked £52,000 against £41,700 and the £44,800 going rate", "Drafted the request for Tom Ashworth"]; },
      answer: function (s) {
        var t = A.T("VA-31562");
        if (s.flags.a1Asked) return "<p>Already with Brightgate. Status: <b>" + esc(t.status) + "</b>. Fernway Commerce sees “" + esc(t.employerSees) + "”.</p>" + '<div class="es-xrows">' + row(t) + "</div>";
        return "<p>Everything Brightgate needs is on the ticket. Here is what I'll send to Tom Ashworth on a new partner ticket:</p>" +
          '<div class="es-convo" style="padding:12px 0"><div class="es-bub es-bub--out es-bub--ai">' + '<span class="es-xaiav es-xaiav--sm">' + ic("handshake", "sm") + '</span><div class="es-bub__col"><div class="es-bub__meta">Partner collaboration agent<span class="es-tag es-tag--ai">' + ic("auto_awesome", "xs") + 'Draft</span></div><div class="es-bub__body">Hi Tom, please file the Skilled Worker application for Ananya Desai: CoS assigned, salary £52,000 against £41,700 and the going rate £44,800, start 1 Feb 2027.</div>' +
          '<div class="es-bub__files">' + ["Passport", "Certificate of sponsorship", "Degree", "English test", "TB test"].map(function (x) { return '<span class="es-tag es-tag--neutral">' + ic("attach_file", "xs") + x + "</span>"; }).join("") + "</div></div></div></div>" +
          '<div class="es-row" style="gap:8px">' + btn("Review and send", "App.askPartner('VA-31562')", true, "handshake") + btn("Open VA-31562", "App.go('tickets-rec','VA-31562')", false) + "</div>"; } },
    { id: "bangladesh", q: "Can we support 40 construction workers from Bangladesh in Sharjah?", k: ["bangladesh", "construction", "sharjah", "40 workers", "gq-02219"],
      steps: function () { return ["Searched Knowledge for UAE blue-collar permits", "No article covers Bangladeshi nationals", "Checked who covers the UAE: Gulf Path Services, 24-hour SLA"]; },
      answer: function (s) {
        var f = s.flags;
        if (f.a4Reply) return "<p>Gulf Path answered: yes on our Sharjah entity, case by case this quarter, 3 to 5 weeks per batch. Plan two waves.</p>" + '<div class="es-row" style="gap:8px">' + (A.T("GQ-02219").status === "Answer sent" ? "" : btn("Answer Vikram in Slack", "App.answerQuery('GQ-02219')", true, "send")) + btn("Open GQ-02219", "App.go('tickets-rec','GQ-02219')", false) + "</div>";
        if (f.a4Asked) return "<p>Asked Gulf Path. I'll bring their answer here; if they're silent for 24 hours I'll follow up.</p>";
        return "<p>I can't answer this from Knowledge: nothing covers blue-collar permits for Bangladeshi nationals, and these rules change often. Gulf Path Services should confirm.</p>" +
          '<div class="es-row" style="gap:8px">' + btn("Ask Gulf Path", "App.askPartner('GQ-02219')", true, "handshake") + btn("Open GQ-02219", "App.go('tickets-rec','GQ-02219')", false) + "</div>"; } },
    { id: "partners", q: "Which partners are holding us up?", k: ["partner", "holding", "slow", "late", "vendor"],
      steps: function () { return ["Read every partner ticket from the last 30 days", "Counted replies against the 24-hour SLA", "Added open waits"]; },
      answer: function (s) { var ps = A.partnerStats(s).slice(0, 3);
        return "<p>Most days lost to partners in the last 30 days:</p>" + '<div class="es-xrows">' + ps.map(function (x) {
          return '<div class="es-xrow"><span class="es-av es-av--32 es-av--grey">' + A.initials(x.p.name) + '</span><div class="es-xrow__main"><b>' + esc(x.p.name) + "</b><span>" + esc(A.ctry(x.p.country)) + " · " + x.open + ' open now</span></div><span class="es-tag es-tag--neutral">' + A.pct(x.onTime) + ' on time</span><span class="es-xrow__fig"><b>' + x.days + " d</b><small>lost</small></span></div>"; }).join("") + "</div>" +
          '<div class="es-row" style="gap:8px;margin-top:8px">' + btn("Partner scorecard", "App.partnerCard()", false, "handshake") + "</div>"; } },
    { id: "deck", q: "Make a deck of this month's mobility KPIs", k: ["deck", "ppt", "slides", "presentation"],
      steps: function () { return ["Computed resolution rate, first response time and CSAT", "Added partner delays and the four ticket types", "Built 6 slides"]; },
      answer: function (s) { var m = A.metrics(s);
        return "<p>Saved to your artefacts. Resolution rate " + A.pct(m.now.res) + ", first response " + m.now.frt.toFixed(1) + " h, CSAT " + m.now.csat.toFixed(1) + ".</p>" +
          '<div class="es-file" style="width:100%"><span class="es-file__ic">' + ic("slideshow", "lg") + '</span><div><div class="es-file__t">Mobility KPIs · Nov–Dec 2026</div><div class="es-file__m">Presentation · PPTX · 6 slides</div></div></div>'; } },
  ];
  function match(text) {
    var v = text.toLowerCase(), hit = A.intents.filter(function (i) { return i.k.some(function (w) { return v.indexOf(w) >= 0; }); })[0];
    if (hit) return hit;
    var t = Store.get("tickets").filter(function (x) { return v.indexOf(x.id.toLowerCase()) >= 0 || v.indexOf(x.applicant.toLowerCase().split(" ")[0]) >= 0 && x.applicant.split(" ").length > 1; })[0];
    if (t) return { q: text, steps: function () { return ["Found " + t.id, "Read its conversations and linked tickets"]; }, answer: function () { return "<p>" + esc(t.applicant) + ": " + esc(t.status) + ". " + esc(t.why) + ".</p>" + '<div class="es-xrows">' + row(t) + "</div>"; } };
    return { q: text, steps: function () { return ["Searched tickets, conversations and Knowledge"]; }, answer: function () { return "<p>I couldn't match that to a ticket or a rule. Ask about a person, a ticket ID, a partner or a country rule, for example “Can Karthik Iyer start on 28 Dec?”</p>"; } };
  }

  // ---------------------------------------------------------------- send + stream
  A.chatSend = function (text) {
    text = (text || "").trim(); if (!text) return;
    var it = match(text), steps = it.steps(Store.get()), m = { me: false, it: it, steps: steps, shown: 0, done: false, html: "" };
    A.chatLog.push({ me: true, text: text }); A.chatLog.push(m); A.chatFocus = true; A.render();
    var i = 0; (function tick() { i++; m.shown = i; if (i >= steps.length) { setTimeout(function () { m.done = true; A.render(); }, 380); A.render(); return; } A.render(); setTimeout(tick, 360 + Math.round(Math.random() * 260)); })();
  };
  function thread(log) {
    return log.map(function (m) {
      if (m.me) return '<div class="es-umsg" style="align-self:flex-end;max-width:80%">' + esc(m.text) + "</div>";
      var think = '<div class="es-think' + (m.done ? "" : " is-open") + '" data-es-wrap><button class="es-think__toggle" onclick="this.parentNode.classList.toggle(\'is-open\')">' + (m.done ? "Checked " + m.steps.length + " things" : "Checking…") + ic("arrow_right", "xs fill") + '</button><div class="es-think__card">' +
        m.steps.slice(0, Math.max(1, m.shown)).map(function (x) { return '<div class="es-step">' + esc(x) + "</div>"; }).join("") + (m.done ? '<div class="es-step is-done">' + ic("check_circle") + "Done</div>" : "") + "</div></div>";
      return '<div class="es-amsg" style="text-align:left"><span class="es-xaiav es-xaiav--sm">' + ic("auto_awesome", "sm") + '</span><div style="grid-column:2;min-width:0">' + think + (m.done ? '<div class="es-amsg__body">' + m.it.answer(Store.get()) + "</div>" : "") + "</div></div>";
    }).join("");
  }
  function composer(id, wide) {
    return '<div class="es-composer" style="width:100%;max-width:' + (wide ? 760 : 640) + 'px"><textarea id="' + id + '" rows="2" placeholder="Ask about a ticket, a person, a partner or a country rule…" onkeydown="if(event.key===\'Enter\'&&!event.shiftKey){event.preventDefault();App.chatSend(this.value)}" oninput="this.parentNode.querySelector(\'.es-send\').classList.toggle(\'is-ready\',!!this.value.trim())"></textarea>' +
      '<div class="es-composer__bar"><button class="es-icbtn es-icbtn--round" title="Attach">' + ic("attach_file") + '</button><span class="grow"></span><button class="es-icbtn es-icbtn--round es-send" onclick="App.chatSend(document.getElementById(\'' + id + '\').value)">' + ic("keyboard_return") + "</button></div></div>";
  }

  // ---------------------------------------------------------------- the chat home (specialist)
  A.chatHome = function (s) {
    var me = A.persona(), mk = (window.ASSETS || {})["client-mark.svg"];
    if (!A.chatLog.length) {
      var needs = s.tickets.filter(function (t) { return t.owner === me.id && A.isOpen(t) && t.waitingOn === "Mobility"; }).sort(function (a, b) { return (b.hero ? 1 : 0) - (a.hero ? 1 : 0) || a.slaLeftH - b.slaLeftH; });
      return '<div class="ux-chathome"><div class="es-hero">' + (mk ? '<span class="es-logo es-logo--lg orb"><img src="' + mk + '" alt=""></span>' : "") + "<h2>Hello <i>" + esc(me.name.split(" ")[0]) + "</i></h2><p>What do you need on your tickets today?</p></div>" + composer("chatIn") +
        '<div class="es-tcard" style="width:100%;max-width:640px"><div class="es-tcard__hd"><span class="tile">' + ic("inbox", "sm") + '</span><div class="ux-grow"><h4>Needs you</h4><p>' + needs.length + " of " + s.tickets.filter(function (t) { return t.owner === me.id && A.isOpen(t); }).length + ' open tickets</p></div><button class="es-btn es-btn--tertiary" onclick="App.go(\'tickets\')">See all</button></div>' +
        '<div class="es-xrows" style="box-shadow:none">' + needs.slice(0, 3).map(function (t) { return row(t); }).join("") + "</div></div></div>";
    }
    return '<div class="ux-chat"><div class="ux-chat__log">' + thread(A.chatLog) + "</div>" + '<div class="ux-chat__in">' + composer("chatIn", true) + '<button class="es-btn es-btn--tertiary" onclick="App.chatLog=[];App.render()">' + ic("add_comment", "sm") + "New chat</button></div></div>";
  };
  var cockpitHome = A.screens.home;
  A.screens.home = function (s) { return A.persona().home === "cockpit" ? cockpitHome(s) : A.chatHome(s); };
  A.onRender = function () {
    var l = document.querySelector(".ux-chat__log"); if (l) l.scrollTop = l.scrollHeight; var b = document.getElementById("askBd"); if (b) b.scrollTop = b.scrollHeight;
    var ask = document.getElementById("askBtn"); if (ask && Store.get("entered")) ask.style.display = (App.route.page === "home" && A.persona().home !== "cockpit") || App.askOpen ? "none" : "";
    var inp = document.getElementById("chatIn"); if (inp && A.chatFocus) { inp.focus(); A.chatFocus = false; }
  };

  // ---------------------------------------------------------------- the same chat in the floating assistant on every other page
  A.askHTML = function () {
    var body = A.chatLog.length ? thread(A.chatLog) : '<div class="ux-col" style="margin-top:12px"><div style="font:400 24px/32px var(--font-serif)">What do you need?</div><div class="ux-sub">Same assistant as Home, on every page.</div></div>' +
      '<div class="ux-col" style="margin-top:auto">' + A.intents.slice(0, 4).map(function (x) { return '<button class="es-btn es-btn--outline" style="justify-content:flex-start;height:auto;padding:8px 10px;white-space:normal;text-align:left" onclick="App.chatSend(' + q(x.q) + ')">' + esc(x.q) + "</button>"; }).join("") + "</div>";
    return '<aside class="es-copilot" style="width:100%"><div class="es-copilot__hd"><span class="ux-strong ux-grow" style="padding-left:8px">Ask ' + esc(D.meta.product) + '</span><button class="es-icbtn" title="New chat" onclick="App.chatLog=[];App.render()">' + ic("add_comment") + '</button><button class="es-icbtn" onclick="App.askOpen=false;App.render()">' + ic("close") + "</button></div>" +
      '<div class="es-copilot__bd" id="askBd" style="overflow:auto;display:flex;flex-direction:column;gap:12px;align-items:stretch;justify-content:flex-start;padding:12px">' + body + "</div>" +
      '<div class="es-copilot__ft"><label class="es-pill-input es-pill-input--sm" style="width:100%">' + ic("add") + '<input id="askIn" placeholder="Ask anything about your tickets" style="flex:1;border:0;background:transparent;font:inherit" onkeydown="if(event.key===\'Enter\')App.chatSend(this.value)"></label></div></aside>';
  };
})();
