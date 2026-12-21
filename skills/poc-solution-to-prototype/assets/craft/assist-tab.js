/* Assistant entry = a tab on the right edge, "Ask <Client> Assist ⌘J" (LGI final demo; since skill 1.9.2).
   Upgrades any floating assistant button (#askBtn, .ux-ask, an .es-icbtn--float with an AI icon) into the tab,
   so older builds and hand-made buttons follow the same rule. ⌘J / Ctrl+J clicks it. */
(function () {
  var h = document.documentElement;
  function name() {
    var m = (window.DATA && DATA.meta) || (window.D && D.meta) || {};
    return m.assistant || ((m.client || h.dataset.client || "the") + " Assist");
  }
  function upgrade(b) {
    if (!b || b.dataset.craftTab) return;
    b.dataset.craftTab = "1";
    b.classList.remove("es-icbtn", "es-icbtn--float");
    b.classList.add("ux-ask");
    if (!b.querySelector(".ux-ask__t")) {
      var label = "Ask " + name();
      b.innerHTML = '<span class="es-ic" aria-hidden="true">chat_bubble</span><span class="ux-ask__t">' + label + '</span><kbd>⌘J</kbd>';
      b.setAttribute("aria-label", label); b.removeAttribute("title");
      if (!window.__craftAskKey) {
        window.__craftAskKey = 1;
        window.addEventListener("keydown", function (e) {
          if ((e.metaKey || e.ctrlKey) && (e.key === "j" || e.key === "J")) { var t = document.getElementById("askBtn") || document.querySelector(".ux-ask"); if (t && t.style.display !== "none") { e.preventDefault(); e.stopImmediatePropagation(); t.click(); } }
        }, true);
      }
    }
  }
  function scan() {
    upgrade(document.getElementById("askBtn"));
    document.querySelectorAll(".ux-ask, .es-icbtn--float").forEach(function (b) {
      var ic = (b.querySelector(".es-ic") || {}).getAttribute ? b.querySelector(".es-ic").getAttribute("data-name") || b.querySelector(".es-ic").textContent : "";
      if (b.classList.contains("ux-ask") || /auto_awesome|smart_toy|magic_button|sparkle|chat|assist/i.test(ic + " " + (b.title || "") + " " + (b.getAttribute("aria-label") || ""))) upgrade(b);
    });
  }
  // Esc closes the assistant overlay (clicks its own close button, so the app's state stays right)
  window.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    var p = [].slice.call(document.querySelectorAll(".ux-pane, .es-copilot")).filter(function (x) { return x.offsetWidth > 100 && !x.hidden; })[0];
    if (!p) return;
    var c = [].slice.call(p.querySelectorAll("button, [role=button]")).filter(function (b) {
      var t = (b.getAttribute("aria-label") || "") + " " + (b.title || "") + " " + ((b.querySelector(".es-ic") || {}).textContent || "") + " " + (b.getAttribute("onclick") || "");
      return /close|askOpen\s*=\s*false|closeAsk|\bx\b/i.test(t);
    })[0];
    if (c) { e.preventDefault(); c.click(); }
  });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", scan); else scan();
  setTimeout(scan, 400); setTimeout(scan, 1500);
})();
