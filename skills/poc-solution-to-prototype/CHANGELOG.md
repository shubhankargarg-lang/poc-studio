# Changelog

Versions follow MAJOR.MINOR.PATCH: major when gates or phases change, minor when a rule, pattern or template is added, patch for wording fixes. Each entry says what kind of POC taught it, never the client.

## 1.14.0 · 21 Dec 2026 · chat bubbles on both sides, panes that fill the window
Taught by: Himanshu ("in case of AI chat anywhere it should be left and right aligned and in message bubble"; "they should take full viewport so that scrolling happens inside them and not on the screen").
- **AI chat:** every message in a bubble, person right, AI left, in every chat (craft.md §5g). Applied in the kit, the assistant pane and the base message components; the two archetype files that said otherwise are overruled. CraftCheck fails a chat that breaks it.
- **Panes:** side-by-side panes reach the bottom of the window and scroll inside, titles stay in view, the page does not scroll (ui-anatomy.md). In the kit, for a page that is one table, and for any grid with `data-panes`. `sketch_shots.py` fails a desktop page that scrolls, a pane that stops short and a pane too small to scroll in.

## 1.13.3 · 21 Dec 2026 · fixes from an independent test run
Taught by: a fresh agent using 1.13.2 on a made-up lift maintenance company (map, phone and desk users).
- **Home:** the two home kinds are for desk work; a map or a phone job may be the home with a written reason and a yes at Gate B, part 1.
- **Two apps, one pack:** the cover opens each app and the avatar menu no longer offers staff a switch to a customer.
- **Phone:** `device: "phone"` gives a phone column, bottom items and 60 px buttons; `sketch_shots.py` takes a size per screen.
- **Maps:** blocked tiles no longer fail the check; pins lose their white squares; what to do when the area is smaller than one shape.
- **AI card:** its buttons are readable; it takes a deep ink when the brand is red, orange or very light.
- **Decision card** offers Reject and Send back; stat strip fits any number of cards; drawer titles lose a blank gap; `sketch_shots.py` fails faint text.
- Rules that disagreed now agree: trendlines, rows per table, nine markers, reading order. The reference picture shows an approval as a decision card.

## 1.13.2 · 21 Dec 2026 · the need decides the layout, nothing else
Taught by: Himanshu ("layouts should be thought as per need of the POC and nothing else, no template as such").
- Step 19: think the layout through from the need first, with its reason and one rejected option, and only then check it against the layout guide, which is a guide and not a menu.
- 1.13.0 had let ready shapes in: the one-page profile row, the customer app's example items and the page shapes in the layout kit are gone. The kit holds parts only, with columns of any number and width.
- `sketch_shots.py` fails a screen that has no layout reason, or the same reason as a different page.

## 1.13.1 · 21 Dec 2026 · no client in the skill, no template by the back door
Taught by: Himanshu ("I hope we have not fixed the template anywhere or mentioned client anywhere").
- The reference boards showed a real client's screens; replaced with a made-up company from another industry, for finish only.
- The latest client's name removed from the lessons, changelog and sketch standard; examples made neutral; a brand colour left in the layout kit replaced by the theme's own.
- New rule under "When the person gives feedback later": nothing added to the skill may identify a client, with a search before packaging.
- The left navigation is the place for derived items, not a fixed menu; another form is allowed with a logged reason.

## 1.13.0 · 21 Dec 2026 · every sketch is neat and finished
Taught by: Himanshu on a retail bank POC ("if it gives wireframes then it should be as neat as this").
- **Standard:** new `references/sketch-standard.md` with two reference boards (eight screens of a made-up company) in `references/screens/sketch-*.jpg`. Sketches use the client theme, real components, faces, icons, words and numbers. Never grey boxes.
- **Order:** new step 19a sets up logo, theme and photos before the first sketch; the theme is approved at Gate B. Steps 20, 23 and 24 finish and reuse that work.
- **Gate B:** sketches cover every agreed screen and every stage of each primary journey, are introduced as "final look, buttons do not work yet", and are shown with the briefs, action inventory and coverage matrix, never without them.
- **Layout kit:** `templates/app/a-kit.js` (`App.kit`): panes, AI card, steps, documents, centred chat, chat with canvas.
- **Navigation shell:** items still come only from the derivation table; they are placed on the left with icon and label (`meta.rail: "icons"` for the narrow rail); the top-bar portal is only for one-page portals. A dark sidebar is now a deep shade of the brand, not near-black.
- **Checker:** `scripts/sketch_shots.py` shoots, checks and tiles every screen.
- **Notifications** can be addressed to one persona (`to`).
- **Contradictions removed:** the assistant is a right-edge tab everywhere in the rules; stat cards are numbers only everywhere.

## 1.12.1 · 21 Dec 2026 · primary journeys first, apps split by audience
Taught by: Himanshu on a retail bank POC ("two apps, 1 customer facing and 1 internal bank facing"; "we need to show the primary journeys properly as asked in the original requirement").
- **Primary journeys:** new step 9b and the ask-to-journey table. Every ask has its ordinary journey, clickable end to end; edge cases are twists inside one; the hero is one of them. Checked at Gate B, in the coverage matrix and in the final check.
- **Packaging:** Gate A splits by audience first; use cases become sections or tabs; the decision reopens when the actor map changes. Customers no longer sit behind a persona switch in a staff app.
- **Words:** a persona is a role; a named person is an example in the data.
- **Changes ripple:** when a journey, persona or nav changes, every dependent table is updated before the next gate question.

## 1.12.0 · 21 Dec 2026 · nav and screens come from the requirement
Taught by: Himanshu on a retail bank POC ("the navbar and the UI creation should be done as per the requirement and not fixed template"). Two apps with different users got the same nav.
Cause: step 10b (1.7.0) fixed a page chain before personas were studied; the final check (1.6.0) required a To-dos page; a KPI row was set for every list and record page; the template shipped a ready nav and page.
- **Who acts:** new step 5b, the actor map, with the lead persona per solution confirmed at Gate A. Customer or staff is never assumed.
- **Nav:** step 10b removed. Step 13 gives a function table; step 16 derives the nav per persona with a derivation table and a swap test; step 16b picks the home last, from two staff kinds or the customer's own item.
- **Screens:** rule 14 rewritten; step 19 starts from a screen brief and drops any region without a function. Stat rows (18b), the manager's level, the To-dos page and the Follow-ups tab are conditional.
- **Gate B** in two parts: nav and screens in words first, sketches only after they are agreed.
- **Feedback rule:** every new rule says when it applies.
- **Template and build:** per-persona nav, landing page and a portal shell for end customers; `build.py` stops on placeholder nav, an item with no function, persona or screen, and leaves `screen-example.js` out. Older builds need `personas` and `function` on each nav item before a rebuild.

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
