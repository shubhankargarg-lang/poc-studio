# Changelog

Versions follow MAJOR.MINOR.PATCH: major when gates or phases change, minor when a rule, pattern or template is added, patch for wording fixes. Each entry names the POC that taught it.

## 1.7.0 · 9 Dec 2026 · scope every action (McCain Demo 5 review)
Added
- `references/action-surfaces.md`: action inventory and an eight-field contract per action (trigger, surface, parts, states, buttons, write-back, cascade, next); which surface to use; standard drawer and decision-modal anatomy; states; at most 2 toasts.
- `references/patterns.md`: the screen recipes (calls, Intelligence, Overview top 3, record structure, agent thinking, files, stat cards, lists, liveness, clean demo data), moved out of the final check and read at Phase 4.
- Phase 3: step 10b (agent-first or book-first home), step 11b (action inventory across every signal, promise and to-do; before-and-after objects), agent actions name their system.
- Phase 4: step 18b (four stat cards per persona page), step 18c (spec coverage matrix).
- Rule 17: every action is scoped as a surface before it is built.
- BRD §7b Action surfaces; Gate B checklist and Gate B page show the inventory, one drawer, one modal, stat cards and the coverage matrix, even when sketches are skipped.
- Final check §9: patterns, action surfaces in every state, toast cap, spec coverage on every republish.

Changed
- Rule 1 now covers the client's names for their things; insights stay plain English (rule 16).
- Template `App.toast` keeps at most 2 toasts.
- "When the person gives feedback later" says where each kind of new rule goes, and to log it here with a version bump.

Why: on McCain Demo 5 the first build was book-first with one deep journey; drawers and modals were invented during feedback and drifted apart, and spec step S7 became unreachable after a later change.

## 1.6.0 · 8–9 Dec 2026 · McCain Demo 5 and Multiplier rules
- Rule 16, plain English, with the plain English test in the final check.
- Action plans for every account with a signal or promise (agent, people and waiting steps); nothing that hasn't happened is shown.
- Starter home and To-dos page; one mail component; Send back → Revision 2; real documents (`scripts/docs_kit.py`, `templates/app/a-viewer.js`); company logos for fictional companies (`scripts/make_org_logos.py`); derived per-record data (`templates/app/a-acctdata.example.js`).
- Calls with upcoming prep packs, one Intelligence tab, Overview top 3, agent thinking over the context graph, file badges, stat card audit, live greeting and orb.
- Multiplier: step contracts, record page structure, no home-made look-alikes.

## 1.5.0 · before 9 Dec 2026 · first version in Git
The copy installed in Claude on 9 Dec 2026. Carries everything learned before version control: nine earlier POCs (Heineken AP, SHU retention, Sirion support portal, Brink's, Kroger GTM Studio, Daikin Inventory IQ, Pentland Kickers, SailPoint, Maison Aurelle) and Aditya Birla Capital (reference bar, DS compliance check, review loop). See `references/lessons.md`.
