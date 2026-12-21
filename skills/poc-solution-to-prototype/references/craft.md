# Craft — the look every prototype ships with (since 1.8.0)

Every prototype uses the **headless-design** craft on top of the Orbit ES components, with the **LGI final-demo** fonts. The bar is the LGI "Final Final Demo" screens in `references/screens/lgi-final-*.jpg`: put your screenshot next to them before you show anything. If yours looks more templated, louder or busier, it is not done.

Nothing here changes how you build: Orbit classes, `previews.json` markup, `app.js` and the runtime stay. `theme.py` adds the craft layer (`assets/craft/`) for you: fonts, tinted neutrals, `craft.css`, Lucide icons and `CraftCheck`. This file is what you must keep when you write screen markup and `app.css` yourself.

## 1. Pick the archetype and colour style (Phase 4, recorded in the BRD)
Read the request for the job, not the nouns: what does the person open this app to do, ten times a day? Pick ONE archetype; it decides the first screen's signature move and the density. **Read its file in `references/headless/archetypes/<name>.md`** (layout, exact component values, what never to do) and look at the matching reference screen in `references/headless/screens/` before building. If two fit, the one matching the first screen the user lands on wins; borrow single components from the other. Put `"archetype"` and `"surface"` in `build/client.json`.

| Archetype | The job | Signature move |
|---|---|---|
| HARBOR | answering people: inbox, support, contact centre, case desk | panes that read left to right: list → thread → context; typeset thread |
| NORTHSIDE | regulated records read between tasks: claims, patients, compliance | legible record page, 52px rows, facts line under the title |
| RELAY | requests needing a decision: approvals, intake, onboarding | queue → decision card; one primary per request |
| FORGE | operating a big table: orders, inventory, catalogue | the table edge to edge with a toolbar |
| ATLAS | moving deals, candidates or leads through stages | board or stage list |
| PRISM | answering metric questions: funnels, KPIs, reports | one metric strip, then charts in an even grid, one viewport |
| VAULT | money: spend, ledger, invoices, payroll | hero figure, then the ledger |
| MERIDIAN | things in places: fleet, field ops, sites | map fills the frame edge to edge |
| ALMANAC | time: calendars, rosters, bookings | the grid is the first screen |
| SIGNAL | work items: tickets, tasks, issues | list with status dots and assignees |
| LUMEN | chatting with an assistant | the composer is the hero; both sides in bubbles (§5g) |
| FOLIO | reading and writing documents | a 720 reading column |
| ROSTER | people: directory, profiles, time off | rows of people, sections not cards |
| VECTOR | watching systems: logs, monitoring | dark, hairline, dense |

Colour style: the client's brand lives in the **rail** (dark rail for dark or saturated brands, as LGI's navy; a light tinted rail for pale brands) and on the **one primary button**. Everything else is tinted neutral.

## 2. Type
- **Figtree** for all text (Roobert first in the stack if a licensed copy exists); **Azeret Mono Light (300)** only for ids (CASE-24817, CLM-MOT-2612-04821, SKU and order numbers). Times, SLAs, money and scores are text, not mono.
- Weights **400 and 500 only**. Hierarchy comes from size and colour, never weight, never a serif, never italic for emphasis.
- Sizes from one scale: 11 / 12 / 13 / 14 / 15, page titles 26–28, stat figures 28 at 500, nothing under 11. **7 sizes or fewer per screen** (no 12.5 / 13.5 / 15.5 in-betweens).
- Uppercase only for a rare 10–11px section label (+0.08em), such as a pane label "AI ASSIST". **Stat labels and table headers are sentence case** ("Delivered this week", "Account").
- Three inks only: primary, secondary, tertiary (the theme tints them from the client).

## 3. Colour
- One accent: the brand, on the rail, the primary button, the selected control and focus. Count it: about six uses per screen at most.
- Status = a **6px dot + a plain word**. Tags are **hairline chips** (0.5px ring, 22px tall, radius 6) with an optional dot. Never a tinted pill with same-hue text, never a coloured stripe or edge on anything.
- AI = a **gold 6px dot** on a micro label and the **AI logo**: a four-point star in a muted circle (`--ai-mark`). Never a robot glyph, never a yellow fill behind text.
- Red only where it is an alarm the person must act on now (LIVE, End call, a breached SLA). Deltas are plain coloured text with a sign.
- People are never colour-coded: one neutral avatar tone for initials; real photos where the imagery rules allow.

## 4. Surfaces and layout
- **Inset shell**: the rail is the app background; content sits in a raised panel inset 8px, radius 12.
- **Flat finish (the LGI final demo, default):** no shadows and **no outline** on anything that sits in the page. Panes and cards are white on the tinted canvas, radius 12, and are told apart from the page **by tone alone** (`"surface": "tone"`, the default). Lines live only *inside* a card: 0.5px separators between sibling rows, between metric-strip cells and under a pane header. A card inside a pane is a sunken fill. Small controls keep their hairline edge (chips, secondary buttons, fields). Hover = a tone change, never a lift or a ring. Only true floating layers (menus, popovers, modals, the assistant overlay) get a lift. `"surface": "hairline"` brings back a 0.5px ring around cards for a client who wants it. CraftCheck fails an outlined card or pane, and any drop shadow on an in-page surface.
- Grouped metrics are **one strip** with internal hairlines (label micro caps, figure, one sub-line), never four separate cards.
- Never a card inside a card. Panels and pop-ups use **label–value rows**, not stat cards.
- No icon chips beside metrics. A pane title may carry one small muted line icon (`kit.pane`); icons in a soft square are for things: products, documents, quick actions. No empty titled panels: write one sentence or give the width away.
- Pane header: a micro label with a dot and a live state on the right ("● AI ASSIST … Live on this call · 00:20"), or a 15/500 title with one 12px line.
- Facts line under a record title: status dot · priority · SLA · queue, in 13.5 with `--ink3` labels.

## 5. Controls
- Buttons 32 (28 in toolbars), radius 7. Ghost by default (0.5px ring); ONE primary per view; labels never uppercase.
- Inputs 32, radius 7, 0.5px ring; focus = 1px brand + soft ring.
- Tabs = underline (1.5px ink), never boxed. Segmented = sunken track with a white chip.
- Modals: one 20px padding, radius 14, no header or footer bars. Drawers and the assistant pane overlay from the right with the soft drawer shadow (they float); they never push the page.
- Toast: bottom, near-black, one action; at most two on screen.
- **The assistant is a tab on the right edge**, vertically centred, brand-solid, reading "Ask <Client> Assist  ⌘J" (the template ships it; `meta.assistant` names it). ⌘J / Ctrl+J opens it as a white panel from the right. Never a floating round button.

- **Menus, selects, popovers** pad themselves 4px so rows' hover fills sit inset; a selected row is a check icon and normal text, never an accent fill.
- **Toolbar filters:** quiet when off, solid ink when on, never tinted. Search in a toolbar is 28 tall.
- **Tables:** header 32 (12px, `--ink3`, sentence case), rows 44 (52 for NORTHSIDE), 0.5px rules, hover = whole row, selected = sunken, no zebra, no vertical rules; numbers right-aligned tabular; ids in mono; every cell one line with ellipsis and the full value in `title`; row actions appear on hover; no icon tiles in name cells.
- **Detail views:** a record the person will go back from opens in a side sheet (420, from the right); a record that IS the work opens as a page. A modal only for a short blocking decision.
- **Create or edit = a composer** (large borderless title, borderless body, attributes as a row of pill triggers), not a labelled form in a modal.
- **Empty, loading, error:** empty = one 20px line icon, a 14/500 title, one sentence, one action, no illustration; filtered-to-nothing = one line plus "Clear filters"; loading = `es-skel` skeletons shaped like the rows (shimmer 1.4s), never a page spinner; error = a sunken line with what failed and Retry (`.ux-error`).
- **Counts** are plain numbers; a red bubble only for a true unread count.

## 5b. Navigation (the frame)
- The shell places the derived nav items on the left with **icon and label** (216 wide, 36 tall items) unless the screen briefs give a reason for another form: brand mark at the top, the persona's few destinations, the avatar and name at the foot; the selected item is a wash or white chip.
- Use the narrow **icon rail** (`meta.rail: "icons"`; the LGI bar uses one) when a screen needs the width. Frame details: `references/headless/frame.md`.
- Never a rail AND a row of tabs for the same destinations: tabs are views of ONE object. A top bar, where a screen has one, is 50 tall with the title 15/500 and controls on the right; a toolbar under it is 44.
- Detail views follow the archetype (HARBOR: list → thread → context panes).

## 5c. Charts
- No chart inside a bordered card: title 13.5/500 with one 12px line saying what it measures, then the chart on the pane.
- One series in the accent; comparison series in `--ink3` at 1.5px or a 30% tint. Horizontal 0.5px gridlines only, axis labels 10.5 tabular, no legend for one series.
- Never donuts, gauges or radial progress — use a 6px bar. No 3D, no gradient areas above 8% opacity.

## 5d. Data (`references/headless/data.md`)
Believable before the first paint: real, varied names for the region; plausible companies; uneven, log-distributed numbers whose totals add up; everything relative to today; at least one of each status, one overdue item, one long title, one missing value shown as "-"; lists of 25–60 rows; the same record shows the same values on every screen. (Photos follow `references/imagery.md` — this is the one place we differ from headless, which uses initials only.)

## 5e. Motion and keyboard
- 120–180ms on colour, 200–280ms on layout, one easing (`cubic-bezier(.22,1,.36,1)`); no bounce. Clickable cards lift 1px on hover; lists fade in with at most 20ms per row on first load only (`.ux-stagger`). Every control has hover, pressed (scale .98), focus (3px ring) and disabled (40%) states.
- Keyboard: ⌘J opens the assistant; add the archetype's keys where they fit (HARBOR: J/K move, R reply, E close).

## 5f. The assistant entry (LGI final demo)
- The assistant opens from a **tab on the right edge**, vertically centred: "Ask <Client> Assist ⌘J", the client's primary-button colour, radius 10 on the left only, no shadow. ⌘J / Ctrl+J toggles the pane.
- The pane is an **overlay, never a push**: fixed to the right edge, top to bottom, 420 wide, white, the drawer shadow (it is a floating layer), no scrim, slides in 240ms. The page underneath keeps its full width and does not reflow. Esc or × closes it. CraftCheck fails a pane that pushes the page.
- Never a floating round button in a corner, never a sparkle. headless-design itself sets no rule here; this is the LGI demo's pattern, which we follow.
- The craft layer (`assets/craft/assist-tab.js`) turns any older floating assistant button (`#askBtn`, `.ux-ask`, an `.es-icbtn--float` with an AI icon) into the tab and binds ⌘J, so older builds follow too. CraftCheck fails a floating assistant button.
- `meta.assistant` sets the name; otherwise "<client> Assist" from `client.json` `name`.

## 5g. AI chat
- **Every message sits in a bubble, on both sides, wherever the AI chats** (chat home, chat beside a canvas, the assistant pane, a phone). The person is on the **right** in the darker tint with their photo; the AI is on the **left** in a white bubble (sunken when the pane itself is white) with the AI mark. Text inside is left aligned; a bubble is as wide as its text, 84% of the column at most.
- Buttons that answer a message sit under its bubble. A list, table or figures in an answer sit inside the AI's bubble or open in the canvas. System notes ("Limit changed") are small, centred and have no bubble.
- This wins over any archetype file that sets the AI's words as plain text (LUMEN, HARBOR). The kit (`thread`, `solo`, `canvas`), `es-amsg` and `es-umsg` already do it; CraftCheck fails a message without a bubble or on the wrong side.

## 6. Icons
Lucide line icons at stroke 1.5, 16px in controls, 18px in the rail. Keep writing Orbit icon names (`ic("search")`, `<span class="es-ic">mail</span>`): `icons.js` swaps each for its Lucide icon. An unknown name shows a small circle and logs `[craft] no Lucide icon for "<name>"` — pick a mapped name (see the map at the top of `assets/craft/icons.js`). No sparkles or wands except the AI logo.

## 7. Patterns from the LGI final demo worth reusing
- **AI pane:** micro label + live state → one-sentence summary with "refreshed hh:mm" → a measure block (big figure /100, a word, a trend word with its delta, a thin track) → recommendations newest first as soft grey cards: dot · type · time, a title, then the content ("Say this" quote, open questions, a guided workflow).
- **Guided work inside the pane, not a modal:** a progress bar; finished steps folded to one line with their value on the right; the current step open with "2 of 5", one input and one Next; later steps folded.
- **Conversation:** typeset blocks with sender, time and a sentiment word; ours on the right; events as small centred pills ("Sentiment improving · 46 → 62"); composer with one AI suggestion and Insert.
- **Drawer:** stepper across the top, tabs, then the content (a table with a total row, an "explain it to the customer" block, the source file card).

## 8. Check
1. **Source:** `node scripts/headless_audit.mjs build/app` → 0 errors (weights above 500, sparkle/wand names, coloured edges, violet accents, gradient text, placeholder data); fix or justify each warning.
2. **Page:** on every screen and state `CraftCheck.run()` → 0 fails (weights above 500, serif faces, uppercase above 11.5px, coloured edges, tinted pills, separate stat cards, empty titled panels, rail too close in tone, menu rows not inset, placeholder data) and no `[craft]` icon warnings.
3. **Look** (headless self-review, answered from the screenshot): any coloured bar or tinted pill? any divider inside a card or modal? exactly one accent, counted? menu rows inset, modal padding one value? data believable? the archetype's signature move on the first screen? Then put it next to `references/screens/lgi-final-*.jpg` and the archetype's screen in `references/headless/screens/`: at least as calm, aligned and specific.

## 9. Where we differ from headless-design, on purpose
- The AI logo is a four-point star in a muted circle (Himanshu's LGI rule); headless bans star icons.
- Real photos where `imagery.md` allows; headless uses initials only.
- The brand may be an indigo or navy when it is the client's own (LGI's Liberty Blue); headless bans hue 240–300 as an invented accent.
- With 1–3 destinations the items usually still sit on the left; headless would use top-bar links. Either is fine with a logged reason.

## 10. Copy and status rules (adopted from unslop)
Adapted from **unslop** by Damir Sokolovsky (@heydamir), https://github.com/heydamir/unslop, licensed CC BY 4.0. We took the rules that fit enterprise app prototypes; its direction step, hero imagery, landing-page and story-video parts are not used here.

**Status**
- **Red only for real risk or errors** (at risk, overdue, breach, failed). A to-do state ("Needs you", "To do", "Pending") is neutral, never red. More than 3 red chips on a screen means the colour has stopped meaning anything.
- **The normal state is quiet.** In a table or list, "On plan", "Done", "Approved" and the like are plain tertiary text, not chips; only the exceptions get a chip and a dot ("Watch" amber, "At risk" red).
- **Counts are quiet text.** "+2 more" overflow and meta counts are muted mono text, never pills.
- `assets/craft/unslop.js` applies these three automatically to `.es-tag` (`.is-more`, `.is-quiet`, to-do states made neutral); write new screens the same way.

**Numbers**
- **Stat cards are numbers:** a sentence-case label, the figure (28, tabular) and its change with what it is compared with ("−5.3 pts vs usual 96.9%"). No sparklines, mini bars or icons in them; a trend belongs in one real chart (opt in only with `svg.is-trend` when the trend IS the number).
- One number format per screen, tabular figures in every table and stat.

**Copy**
- **Page titles name the page or the period** ("Restaurant accounts", "December close"). A greeting ("Good morning, Rachel") is allowed on a chat-entry home only, where it is a deliberate part of the design; everywhere else it is the page name.
- No exclamation marks in interface text. No full stop at the end of a label, button, title, tag or caption; only paragraphs of several sentences keep theirs.
- Short placeholders: "Search", not "Search accounts, orders, lots, calls".
- A change always says what it compares to: "+12% vs last month", "3 fewer than last week".
- No hype words: supercharge, seamless, unlock, magic, revolutionise, game-changing, effortless, cutting-edge, AI-powered. Say what the thing does.
- Badges like "New", "Beta", "PRO" only when the product really has them, as quiet text.

**Check**
CraftCheck fails exclamation marks, full stops on labels and buttons, uppercase stat labels or headers, and sparklines in stat cards; it warns on more than 3 red chips, long placeholders, hype words, a greeting title off the home, and more than 7 text sizes.
