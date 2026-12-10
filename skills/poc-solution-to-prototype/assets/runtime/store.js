/* POC runtime store — one data pack, one state, every view subscribes.
   Fixes the most common prototype defect: a status, count or agent sentence that does not
   update after an action. Rule: views never keep their own copy of a number; they read it
   from the store (or a derived selector) and re-render on change.

   API
     Store.init(dataPack)                 // deep-copies the pack as the start state
     Store.get(path)                      // "cases.INV-88213.status"
     Store.set(path, value, why)          // writes + notifies + logs to the activity feed
     Store.update(fn, why)                // fn(state) mutates a draft; one notify
     Store.derive(name, fn)               // register a selector: Store.sel(name) -> fn(state)
     Store.sel(name)
     Store.on(fn) / Store.off(fn)         // fn(state, change) after every change
     Store.schedule(ms, fn, label)        // timed event (reply arrives, document lands)
     Store.queue(label, fn, when)         // a story event the presenter releases; when(state) gates it (e.g. only after an approval)
     Store.advance()                      // releases the next queued event ("Check for updates"); returns its label
     Store.pending()                      // events still waiting (for the badge on "Check for updates")
     Store.persist(key)                   // keep state across reloads (localStorage, guarded); call after init
     Store.reset()                        // back to the start state: timers cleared, queue refilled, saved state wiped
   Presenter pacing: the demo path uses queue/advance, never timers. schedule() is only for opt-in auto-play.
     Store.log                            // activity feed entries {at, who, text}
     Store.today                          // the data pack's single "today" (Date)
*/
(function () {
  var start = null, state = null, subs = [], derived = {}, timers = [], log = [], q = [], key = null;
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function walk(path, create) {
    var parts = String(path).split("."), o = state;
    for (var i = 0; i < parts.length - 1; i++) {
      if (o[parts[i]] == null) { if (!create) return [null, null]; o[parts[i]] = {}; }
      o = o[parts[i]];
    }
    return [o, parts[parts.length - 1]];
  }
  function save() { if (!key) return; try { localStorage.setItem(key, JSON.stringify({ s: state, l: log.slice(0, 50) })); } catch (e) {} }
  function notify(change) {
    save();
    for (var i = 0; i < subs.length; i++) { try { subs[i](state, change); } catch (e) { console.error(e); } }
  }
  var Store = {
    init: function (pack) {
      start = clone(pack); state = clone(pack); log.length = 0;
      Store.today = new Date((pack.meta && pack.meta.today) || Date.now());
      notify({ type: "init" });
    },
    get: function (path) { if (!path) return state; var w = walk(path); return w[0] ? w[0][w[1]] : undefined; },
    set: function (path, value, why) {
      var w = walk(path, true); w[0][w[1]] = value;
      if (why) Store.note(why);
      notify({ type: "set", path: path, value: value });
    },
    update: function (fn, why) { fn(state); if (why) Store.note(why); notify({ type: "update" }); },
    derive: function (name, fn) { derived[name] = fn; },
    sel: function (name) { return derived[name] ? derived[name](state) : undefined; },
    on: function (fn) { subs.push(fn); }, off: function (fn) { subs = subs.filter(function (f) { return f !== fn; }); },
    note: function (text, who) { log.unshift({ at: new Date(), who: who || "agent", text: text }); },
    schedule: function (ms, fn, label) {
      var t = setTimeout(function () { fn(state); if (label) Store.note(label); notify({ type: "event", label: label }); }, ms);
      timers.push(t); return t;
    },
    queue: function (label, fn, when) { q.push({ label: label, fn: fn, when: when }); return Store; },
    advance: function () {
      var done = state.__qdone || (state.__qdone = {});
      for (var i = 0; i < q.length; i++) {
        var ev = q[i]; if (done[i] || (ev.when && !ev.when(state))) continue;
        done[i] = 1; ev.fn(state); Store.note(ev.label); notify({ type: "event", label: ev.label }); return ev.label;
      }
      return null;
    },
    pending: function () { var done = state.__qdone || {}; return q.filter(function (ev, i) { return !done[i] && (!ev.when || ev.when(state)); }).length; },
    persist: function (k) {
      key = k;
      try { var raw = localStorage.getItem(k); if (raw) { var o = JSON.parse(raw); state = o.s;
        log.length = 0; (o.l || []).forEach(function (e) { e.at = new Date(e.at); log.push(e); }); notify({ type: "restore" }); } } catch (e) {}
      return Store;
    },
    reset: function () { timers.forEach(clearTimeout); timers = []; try { if (key) localStorage.removeItem(key); } catch (e) {} Store.init(start); },
    log: log
  };
  window.Store = Store;
})();
