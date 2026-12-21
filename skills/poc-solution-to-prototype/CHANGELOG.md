# Changelog

Versions follow MAJOR.MINOR.PATCH: major when gates or phases change, minor when a rule, pattern or template is added, patch for wording fixes. Each entry names the POC that taught it.

## 1.11.1 · 15 Dec 2026 · cards separate by tone, not by a line
Taught by: Himanshu still seeing a border around the stat cards in 1.11.0. Two causes: since 1.9.0 every card carried a 0.5px hairline ring (it renders as a full 1px line on a normal-density screen), and an older 1.8.0 metric-strip rule drew the stat strip's edge in the darker border colour.
- New default surface `"tone"`: no outline around in-page cards, panes, the stat strip, the brief or the shell; a white card on the tinted canvas, as in the LGI final demo. Lines stay only inside a card (stat-cell separators, header underline, row rules); chips, secondary buttons and fields keep their hairline edge.
- Hover on a clickable card is a tone change, no ring.
- `"surface": "hairline"` keeps the old 0.5px ring for a client who wants it.
- CraftCheck fails an outlined card or pane in the default surface (tested: it catches a ring put back on the stat strip).
- Checked: McCain, Multiplier and Aditya Birla, 14 screens with no fails; the template with no fails and no warnings.

## 1.11.0 · 15 Dec 2026 · copy and status rules adapted from unslop
Taught by: Aarsh's link to unslop (Damir Sokolovsky, github.com/heydamir/unslop, CC BY 4.0) and an unslop audit of the McCain home, which rated 1.10 "light slop" and found eight signs. Credit in `assets/craft/UNSLOP-NOTICE.txt`.
- **Status:** red only for real risk or errors; to-do states ("Needs you", "Pending") neutral; the normal state in tables and lists ("On plan", "Done") quiet text; "+2" overflow counts quiet mono text. `assets/craft/unslop.js` applies these to `.es-tag` automatically.
- **Numbers:** stat cards are numbers only (sparklines hidden unless `svg.is-trend`), sentence-case labels, 28px tabular figures; tabular figures in every table.
- **Type:** one scale (11 / 12 / 13 / 15 / 28): the craft layer's 12.5, 13.5, 15.5 and 10.5px sizes and the template's 17px serif title snapped; page titles 28; uppercase never inside table or list rows (row meta is sentence case with a capital first letter).
- **Copy:** page titles name the page (a greeting only on the agent home, marked by `data-home`); no exclamation marks; no full stops on labels and buttons; short search placeholders; changes say what they compare to; no hype words. Template default placeholder is now "Search".
- **CraftCheck:** fails exclamation marks, full stops on labels and buttons, uppercase stat labels or headers, uppercase meta in rows, sparklines in stat cards; warns on more than 3 red chips, long search placeholders, hype words, a greeting title off the home, more than 4 uppercase labels, more than 7 text sizes (count badges excluded).
- **Review loop:** every round opens with a "how much to change" verdict (heavy / light / none) and runs the template test (swap the client name; if the screen still fits, it is not specific enough).
- Not taken from unslop: its direction step, hero imagery, landing-page, right-to-left, CJK and story-video parts.
- Checked by rebuilding McCain, Multiplier and Aditya Birla (0 fails on 14 screens) and the template (0 fails, 0 warnings; headless audit clean). Release notes and boards: `releases/notes/v1.11.0/README.md` in the skill's source repo (not shipped in poc-studio).

## 1.10.0 · 15 Dec 2026 · design release: the LGI finish on every prototype
Roll-up of 1.8.0 → 1.9.4 as one version to install and share; no new rules beyond 1.9.4.
- Type: Figtree + Azeret Mono Light, weights 400/500, no serif, no italics; Lucide icons (354 names).
- Surfaces: flat, no shadows in the page, 0.5px hairline edges and separators, inset shell, one metric strip, dot-and-word status, hairline chips.
- Components to the headless-design spec: menus, toolbar filters, tables, empty/loading/error states, charts, composer, motion and focus.
- Assistant: right-edge tab "Ask <Client> Assist ⌘J" in the client's primary colour, opens as an overlay (never a push), ⌘J / Esc; older floating buttons upgraded automatically.
- Checks: CraftCheck (page), `scripts/headless_audit.mjs` (source), the 3-step look review.
- Release notes with before/after boards (McCain, Aditya Birla, Multiplier): `releases/notes/v1.10.0/README.md` in the skill's source repo (not shipped in poc-studio).

## 1.9.4 · 15 Dec 2026 · no ellipsis on row chevrons
- Tables: the last cell and icon-only cells are exempt from one-line ellipsis, so the row chevron no longer shows "› …" (seen on the McCain accounts home).

## 1.9.3 · 15 Dec 2026 · assistant pane is an overlay, never a push
Taught by: Himanshu ("the chat should open as an overlay, not a push drawer"); Multiplier's older layout pushed the page and wrapped its filters.
- `craft.css`: the assistant pane (`.ux-pane`, a docked `.es-copilot`) is fixed to the right edge, top to bottom, 420 wide, white, with the drawer shadow, no scrim, a 240ms slide; it wins over any app's push layout, so the page keeps its full width. Matches the LGI final demo (`.copd`).
- `assist-tab.js`: Esc closes the pane through the app's own close button.
- CraftCheck fails an assistant pane that pushes the page.

## 1.9.2 · 15 Dec 2026 · assistant tab on the right edge, everywhere
Taught by: Himanshu asking for the edge tab instead of a floating AI icon; the McCain and Multiplier rebuilds still showed their old floating star.
- `assets/craft/assist-tab.js` (added to every build by `theme.py`): upgrades any floating assistant button into the right-edge tab "Ask <Client> Assist ⌘J" and binds ⌘J / Ctrl+J; the tab styles now live in `craft.css` and win over an app's own floating-button styles.
- The tab takes the client's primary-button colour (LGI navy, McCain yellow, Multiplier orange); no shadow.
- CraftCheck fails a floating round assistant button in a corner.
- `craft.md` §5f records the rule (from the LGI final demo; headless-design has no rule for the assistant entry).

## 1.9.1 · 15 Dec 2026 · checked on Aditya Birla and Multiplier
Taught by: rebuilding the Aditya Birla lending desk and the Multiplier Mobility Desk with 1.9.0, no app code changed.
- Icons: 13 Material names used in past POCs had no Lucide match (diamond, house, confirmation_number, format_quote, rocket_launch, swap_horiz, account_balance_wallet …); added them plus 12 other common names (354 in all).
- Maps: Leaflet zoom/layer controls and map pins lose their drop shadows (hairline ring, white pin ring); popups keep the faint floating lift.
- No italics: the greeting name in `es-hero` and `.ux-xnote` stay upright, as in LGI.

## 1.9.0 · 14 Dec 2026 · LGI flat finish and the full headless-design rule set
Taught by: Himanshu's review of 1.8.1 against the LGI final demo ("no shadows, subtle cards, separators").
- **Flat finish by default:** no shadows on panes, cards, stat strips, buttons, the copilot or the assistant tab; inset 0.5px hairline rings and 0.5px separators instead; hover is a tone change; floating layers keep only a faint lift. `"surface"` defaults to `hairline`.
- **headless-design folded in:** `references/headless/` (14 archetype files, components, foundations, frame, data, 11 reference screens); `scripts/headless_audit.mjs` (source audit, run on `build/app`); `client.json` takes `"archetype"` and `"surface"`.
- **craft.css:** menus and selects (4px inset rows, check for selected), toolbar filters (quiet off, ink on), tables (32 header, 44 rows, one line with ellipsis, hover actions), empty / skeleton / error states, charts without cards, plain counts, focus and disabled states, first-load stagger, composer with a hairline.
- **CraftCheck:** now also fails drop shadows on surfaces, separate stat cards, empty titled panels, a rail too close in tone, menu rows not inset and placeholder data; warns on more than 2 red bubbles.
- **craft.md:** archetype files and screens, navigation and chrome budget, side sheet vs page vs modal, composer, states, charts, data, motion and keyboard, the 3-step check, and where we deliberately differ from headless (four-point-star AI mark, real photos, client indigo brands, icon rail).

## 1.8.1 · 14 Dec 2026 · assistant tab on the right edge
- The assistant opens from a brand-solid tab on the right edge, vertically centred, "Ask <Client> Assist ⌘J" (the LGI final demo), replacing the floating button; ⌘J / Ctrl+J toggles it; `meta.assistant` sets the name.
- The assistant pane is a clean white panel (no tinted gradient).

## 1.8.0 · 14 Dec 2026 · headless-design craft and LGI fonts on every prototype
Added
- `assets/craft/`: the craft layer that `theme.py` adds to every build.
  - Fonts: Figtree (text) and Azeret Mono Light 300 (ids), the LGI final-demo pair; Orbit's Geist, Spectral, JetBrains Mono and Material Symbols are no longer shipped.
  - `craft.css`: headless-design rules on the Orbit classes — weights 400/500, no serif, inset shell, clean panes (radius 12, tone not borders), metrics as one strip, tags as hairline chips, status as dot + word, underline tabs, ghost buttons with one primary, radius 7/10/12/14, near-black toasts, no icon chips beside titles.
  - `icons.js`: Lucide line icons (stroke 1.5) for the Orbit icon names; about 330 names mapped; unknown names warn in the console.
  - `craft-check.js`: `CraftCheck.run()` fails weights above 500, serif faces, uppercase above 11.5px, coloured edges and tinted pills.
- `theme.py`: neutrals and the three inks tinted from the client at low chroma; rail selected item as a wash or white chip, never an accent fill; `--ai-mark` for the AI logo's muted circle.
- `references/craft.md`: the look — archetype table (step 18a), type, colour, surfaces, controls, icons, LGI patterns, the check.
- `references/screens/lgi-final-*.jpg`: four LGI final-demo screens as the visual bar.
- Template: `app.css` brought to the craft rules (no 600 weights, no serif, numbers in sans with tabular figures); the floating Ask button is the AI logo.

Changed
- Phase 7 builds on Orbit components with headless-design craft; final check and design-system check add `CraftCheck` and the LGI comparison.
- Step 18a: pick the headless archetype and colour style, recorded in the BRD.

Tested: McCain MCX 360 rebuilt with 1.8.0 — the craft layer leaves only app-specific classes failing `CraftCheck` (weights and uppercase in that build's own CSS); the template app in the LGI theme passes with 0 fails.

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
