# Sketch standard: neat, finished screens from Gate B on

Whenever this skill shows a wireframe, sketch or mock-up of a screen, it is a **finished-looking screen**: the client's theme and logo, real components, real faces, real words and numbers. Never grey boxes, placeholder text or an ASCII layout. The bar is `references/screens/sketch-*.jpg`; hold every sketch beside it **for finish only**: it shows a made-up bike workshop, and its nav, pages, colours and layouts are never copied. This applies at Gate B part 2, for later additions, and when the person asks for "a wireframe" at any point after the screens are agreed. Before that (Gate B part 1) screens are discussed in words only.

Why: a person judges a screen by how it will really look, and sketches built on the prototype's own components carry straight into the build.

## What to say when you show them
- One line, first: "These are drawn in the final look, so you can judge them properly. Buttons do not work yet." If some do work, say which.
- Say what is waiting for a yes: layouts, actions, theme (primary, sidebar, AI colour) and images. A finished look must not hide that nothing is locked.
- Say which screens are not drawn yet.

## Before the first sketch (step 19a)
1. **Theme:** official logo, `build/client.json`, `scripts/theme.py`, 0 contrast fails (design-system.md, steps 1 and 2).
2. **Data for what is drawn:** a small `data-pack.json`: one today, the cast, the example records, each number worked out and reused. The full book of records waits for step 20.
3. **Images for what is drawn:** a real portrait for every person on screen, and a photo of the thing or place the story turns on (imagery.md). Record source and credit now.
4. **App:** copy `templates/app/`, fill `nav` from the agreed derivation table, and write each screen with `App.kit` (`a-kit.js`) and the Orbit components.

## What to draw
- **Every screen in the agreed screen list**, once, in its most telling state.
- **Every stage of every primary journey**, in each app that takes part. A stage may be a state of one screen.
- One drawer and one modal, as the surface contracts ask.
- Draw the two or three main screens first and look at them; carry on only when they meet the bar. With a short deadline, show those first and the rest after.

## What neat means
| Part | Rule |
|---|---|
| Navigation | Which items exist, their names, order and landing page come only from the nav derivation table (step 16). The shell only places them: on the left with icon and label unless the brief gives a reason for another form, which is logged (`meta.rail: "icons"` when a screen needs the width; a top bar for a one-page portal; `device: "phone"` puts the items at the bottom). Persona settings: `cust: true` for a customer, `device: "phone"` for a phone user (430 px column, items at the bottom, `kit.phone` and `kit.big`), `assistant: true/false` to force the assistant tab on or off |
| Faces | A photo on every person, everywhere they appear: nav, lists, record header, chat, activity. Never initials on a sketch. Someone the app has never seen (an unknown caller) gets a line of text, not an invented face |
| Icons | A small muted icon before each pane title and each label and value row; an icon in a soft square for things only (a product, a document, a quick action). Metric cards stay numbers only |
| Images | A photo or artwork where the story turns on a thing: the goods, the site, the vehicle. Caption a stock photo that could be taken for evidence ("Area photo") |
| Surfaces | White panes on a tinted canvas, no outlines, 16 px gaps. At most one AI card per page, and only where the agent has something to say. It is brand-solid; the theme gives it a deep ink when the brand is red, orange or very light |
| Words | Real names, dates and amounts that agree across screens; pane titles of two to four words; one line under a title at most |
| Panes | Parent panes fill the window to the bottom and scroll inside; the page never scrolls on a desktop (`ui-anatomy.md` → Panes fill the window) |
| Empty states | One sentence, never a blank pane |
| Chat, where the brief has one | Centre aligned: a 720 column alone; when the canvas opens, a 480 column centred in its half. **Both sides in message bubbles:** the person right, the AI left (`craft.md` §5g) |

## The layout is decided before the kit is opened
This file sets the **finish** only. What each screen contains and how it is arranged comes from this POC's need, through steps 13 to 19: function table, view, nav, screen brief, layout with its reason. Do not open the kit, the reference boards or an old build until the layout and its reason are written.

`App.kit` draws parts of a layout that is already decided. It holds no page: `pane`, `row`, `kv`, `tiles`, `steps`, `vsteps`, `doc`, `ai`, `who`, `composer`, `thread`, `solo`, `canvas`, `start` and `cols` (any number of columns, any widths). Having a part is never a reason to use it. When the need calls for an arrangement the kit does not have, build that arrangement from Orbit components; do not bend the need to fit the kit. Tables are `App.table`; metrics are `App.kpis`.

## Check, then show
1. Write `build/shots.json` (name, persona, page, id, tab, js, board, and `why`: the layout reason from the screen brief) and run `python3 scripts/sketch_shots.py --html build/dist/index.html --jobs build/shots.json --out build/shots`. **0 fails.** It catches a screen with no layout reason, two different screens with the same reason, page errors, unmapped icons, broken images, people shown as initials, pages wider than the window and CraftCheck fails, and tiles the boards.
2. **Look at every board yourself** beside `references/screens/sketch-*.jpg`. The script cannot see a badly cropped face, a photo that does not fit, a heading that wraps, a lopsided page or two screens that contradict each other.
3. Send the boards **together with** the written items of Gate B part 2: screen briefs with the reason for each layout, action inventory, coverage matrix, imagery lines, agent specs. Pictures never replace them, and approval is not asked for until all are shown and match the current structure.
4. Phone screens carry `"size": "390x844"` in `shots.json` and their own board.
5. After a change to nav, journeys or layout, redraw every affected screen, and update the briefs and the coverage matrix in the same round.
