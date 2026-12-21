/* Quiet-state helper (skill 1.11.0; rules adopted from unslop by Damir Sokolovsky, CC BY 4.0).
   - "+2"-style overflow tags become quiet mono text (.is-more)
   - in tables and lists, the normal state ("On plan", "Done", "Approved" ...) is plain text (.is-quiet)
   - a to-do state ("Needs you", "To do", "Pending" ...) is neutral, never red: red is kept for real risk and errors */
(function () {
  var NORMAL = /^(on plan|on track|done|approved|released|sent|shipped|confirmed|completed?|paid|healthy|active|ok|normal|in stock|delivered|resolved|closed|passed|all checks passed)$/i;
  var TODO = /^(needs you|needs review|to do|todo|pending|awaiting you|your turn|action needed|review)$/i;
  function sweep(root) {
    (root || document).querySelectorAll(".es-tag:not([data-uq])").forEach(function (t) {
      t.setAttribute("data-uq", "1");
      var s = (t.textContent || "").trim();
      if (/^\+\d+$/.test(s)) { t.classList.add("is-more"); return; }
      var inList = t.closest("td, .es-list, .ux-list, [role=row], .es-xrow");
      if (inList && NORMAL.test(s)) { t.classList.add("is-quiet"); return; }
      if (TODO.test(s) && t.classList.contains("es-tag--error")) { t.classList.remove("es-tag--error"); t.classList.add("es-tag--neutral"); }
    });
  }
  var q = 0;
  function later() { if (q) return; q = 1; (window.requestAnimationFrame || setTimeout)(function () { q = 0; sweep(); }); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { sweep(); }); else sweep();
  try { new MutationObserver(later).observe(document.documentElement, { childList: true, subtree: true }); } catch (e) {}
})();
