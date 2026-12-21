# Design system: base, client theme, logo, build

Everything needed is inside this skill. No artifact access is required.

**Since 1.8.0 every build ships with the craft layer** (`assets/craft/`, rules in `references/craft.md`): Figtree + Azeret Mono Light, headless-design craft, Lucide icons and `CraftCheck`. `theme.py` adds it; the Orbit components below keep their classes and behaviour, only the look changes. Where this file and `craft.md` disagree on looks, `craft.md` wins.

## The base (bundled)

`assets/orbit-base/` = **Maison Aurelle · Orbit ES**: the UnifyApps Orbit Enterprise Search design system (measured off the live product) in the Maison Aurelle language. 97 components + Cover.

| File | What it is |
|---|---|
| `README.md` | The system: groups, rules, how to build with it. Read first. |
| `AI-Slop.md` | What AI slop is and the rules that keep it out (≤6 text sizes per screen, one tag family, one primary, AI colour only for AI, no borders/stripes/gradients, Material Symbols only, client words). Read before building. |
| `AI-Identity.md` | The AI mark, attribution tags, confidence words, review-before-send, change log, voice. Read before putting AI on a screen. |
| `Fonts.md` | The original Orbit fonts (Geist, Spectral, JetBrains Mono, Material Symbols). **Replaced since 1.8.0** by Figtree (text), Azeret Mono Light (ids) and Lucide icons from `assets/craft/`. |
| `tokens.json` | All tokens: 364 colours (light + dark), type, spacing, radius, shadow, motion. |
| `components/bundle.css`, `bundle.js` | All component CSS and behaviour (`AurelleOrbit.init()`, `slopCheck`, cinematic motion). |
| `components/catalog.md` | Anatomy, states, usage, tokens for every component, one section each. |
| `components/previews.json` | Working markup per component. Print one with `python3 scripts/component.py <Name>` (`--list` for names). **Copy markup from here; never invent look-alike classes.** |
| `fonts/` | The woff2 files. |

Component groups: Layout (AppShell, Sidebar, PlatformRail, PageHeader, Breadcrumb, Dock) · Inputs · Display (Tag, Status, Badge, Avatar, KeyValue, Stepper, Timeline, Accordion, Progress) · Cards (SuggestionCard, RecordRow, ProfileHeader, ProjectCard…) · Tables (StandardTable, SelectableTable, DataTable) · Overlays (Modal, PlatformModal, FormModal, ChoiceModal, Drawer, SidePane, Menu, Tooltip, Toast, CommandPalette, SettingsDialog) · Chat (Composer, AssistantMessage, UserMessage, ThinkingSteps, CopilotPane, ArtifactViewer) · AI (AIMark, AIButton, AILabel, CitationPill, AIStates, InlineSuggestion, FeedbackBar, Confidence, ReviewBeforeSend, AIChangeLog) · Insight (StatCard, Chart, Distribution, SignalCard, TransferCard) · Commerce · Media (ImageGallery, Carousel, **MapView = Leaflet**).

## Step 1 — logo from the internet

**First: Google search, download directly.** In Claude in Chrome (or the built-in browser), search Google Images for `<client> logo svg`, then `<client> logo png transparent` if no vector shows. Pick the official mark: the client's own site, Wikimedia Commons, or a press or brand kit. Prefer SVG, then a large transparent PNG; skip mockups, photos of signage, fan redraws and old marks. Open the image itself and download it to the person's Downloads, then stage it into the workspace with the device bridge.

If this machine has internet and you have the image's URL:

```
python3 scripts/fetch_logo.py --url https://upload.wikimedia.org/.../Client_logo.svg --out build/logo
```

**Fallback: the client's website.** `python3 scripts/fetch_logo.py --domain client.com --out build/logo` scrapes the site's logo image, inline header SVG, touch icon, favicon and og:image, then a favicon service, vector first. Reject a favicon if a proper wordmark exists.

- Exit code 2 = no internet from the shell (claude.ai's workspace): use the browser route above.
- No browser and no bridge: ask the person to attach the file.
- **Look at the result** before using it. Never retype or redraw a logo.

## Step 2 — client theme

Write `build/client.json`:
```json
{ "name": "Client", "primary": "#hex", "neutral": "#hex (optional)", "ai": "champagne | brand | #hex",
  "sidebar": "light | dark", "logo": "build/logo/logo.svg",
  "archetype": "harbor | northside | relay | … (references/craft.md §1)", "surface": "tone (default) | hairline" }
```
- `primary`: sample the real brand colour from the site or logo; say if unverified.
- `ai`: keep `champagne` unless it clashes; `brand` derives an AI colour from the brand hue (McCain used a deepened brand gold). AI colour appears only where AI acted.
- `sidebar`: ask the person (dark carried McCain's brand; white suits most).

```
python3 scripts/theme.py --client build/client.json --out build/ds
```
Writes `tokens.css` (light + dark, with the craft neutrals and inks), `fonts.css` (Figtree + Azeret Mono), fonts, `bundle.css/js` (Orbit + `craft.css`, `icons.js`, `craft-check.js`), the logo, `theme.json` and `audit.md`. Exit code 1 = a contrast pair fails 4.5:1 — fix before going on.

Rules the script applies (and you must keep when editing by hand):
- Navy brand family → client hue, lightness kept. Greys → client neutral (very low chroma).
- Status colours (error, warning, success, info) untouched.
- Primary button = the exact brand colour with white or ink text, whichever passes 4.5:1. If the brand is light (yellow), solid brand fills become ink and the brand never appears as text.
- Colour budget per screen: brand on the one primary button, the selected nav item and the logo; status colours only for status; AI colour only for AI.
- Components and behaviour never change; their look follows `references/craft.md`.
- Craft layer: neutrals and the three inks are tinted from the client (neutral hue if given, else brand hue) at low chroma, so the canvas reads as a cool or warm mist, never cream; the rail carries the brand and its selected item is a white wash on a dark rail or a white chip on a light one, never an accent fill; `--ai-mark` is the muted circle behind the AI logo.

**Show the person** the theme (a screenshot of a sample screen in light) and get a yes on primary, sidebar and AI colour. This happens with the sketches at Gate B, part 2.

## Step 3 — build

Start from `templates/app/` (copy it to `build/app/`):
- Routing uses plain `#name` hashes (artifacts pass nothing else).
- `index.html` — the shell (sidebar, main, layer for drawers and modals, toasts). Set `data-uses-map="true"` on the root div if any screen uses a map.
- `app.js` — the framework: routing from the nav, `App.drawer`, `App.modal` (with tabs), `App.decision` (decision cards), `App.toast` (with Undo), story events via `Store.queue` / "Check for updates", Reset to start, persistence. Keep it.
- `a-kit.js` — the layout kit (`App.kit`): parts for drawing a layout already decided at step 19 (`sketch-standard.md`). No pages in it.
- `screen-example.js` — shows how to call the helpers. It is not a layout to copy; `build.py` leaves it out.
- `screen-<name>.js` — one file per screen, written from its screen brief, registering `App.screens["<nav id>"] = function(state){ return html }`.
- `data-pack.json` — the single data pack (meta.today, nav, cast, records, events). Each `nav` item has `id`, `label`, `icon`, `personas` (ids who see it) and `function` (what they do there, from the nav derivation table). `meta.rail` is `"labels"` (default) or `"icons"`. **Two apps on one pack:** a persona belongs to an app (`"app"`, or customer / staff from `"cust"`); the cover offers one button per app (`meta.apps` names them) and the avatar menu switches people only inside the same app. A customer persona has `"cust": true`; a phone user has `"device": "phone"`; `"shell": "portal"` gives a slim top bar for a one-page portal. A notification may carry `"to": "<persona id>"` so it shows only to that person. A persona lands on their first item.
- `app.css` — only layout glue; no new colours, sizes or components.

Runtime (inlined by build.py):
- `Store` (`assets/runtime/store.js`) — every number read from the store; every action goes through `Store.update(fn, "what happened")`, so all views re-render and the activity feed logs it. `Store.schedule()` for replies and documents landing; `Store.reset()` for "Reset demo data".
- `PocMap` (`assets/runtime/map.js`) — the only map. Leaflet + markercluster bundled. Views are Leaflet's own tile layers: `views: ['light','street','satellite','terrain','dark']` (pick at Gate B; the first is the default; more than one adds Leaflet's layer switcher top-right). `region: 'world' | 'us'` loads bundled Natural Earth countries (1:50m) or US Census states so `m.shade({...})` can colour regions by status. **The map opens on the data:** `focus: 'India'` (any country name; `region: 'us'` focuses the US states) frames that area, and the first `pins()` call fits every pin inside it (`autoFit: false` turns this off). Shading works for countries everywhere and for states in the US only. For state-level shading in another country, ask for that country's boundary file.
- **Inside a published Claude artifact, remote tiles are blocked** (checked 2026-12-04: the switcher shows, tiles don't load). PocMap then falls back automatically to drawing the bundled region shapes as the basemap in the DS colours, so pins, routes, clusters and shading still work. Satellite and street imagery appear when the page is opened outside the artifact host (a local file, an internal server). Tell the person this when they pick satellite.

```
python3 scripts/build.py --ds build/ds --app build/app --out build/dist/index.html
```
One self-contained HTML file (fonts, logo, Leaflet and region shapes inlined; only map tiles load from the network, with the bundled shapes as fallback). Publish that file as the artifact; republish to the same link after every change.

## Step 4 — check

- Render every screen (Playwright if available, else the artifact preview), light theme, 1280 × 800: no console errors, no horizontal scroll.
- Run `AurelleOrbit.slopCheck(document.body)` and `CraftCheck.run()` in the page on each screen: 0 fails, and no `[craft]` icon warnings in the console.
- Run the headless source audit on the app folder: `node scripts/headless_audit.mjs build/app` — 0 errors; fix or justify each warning.
- Put each screenshot next to `references/screens/lgi-final-*.jpg`: at least as calm, aligned and specific.
- Then the full `references/final-check.md` by a separate agent.


## Component map — use these, never a home-made version

| Region or job | Component (preview name) | Must have |
|---|---|---|
| Home / landing title | PageHeader (`es-ph`, greeting scale) | Title + one line; bell and Ask on the right |
| Desk / list page title | PageHeader platform (`es-ph es-ph--platform`) + `es-count` | 24/32 title, count, one-line description |
| Any table of records | **StandardTable**: `es-tcard` + `es-tcard__hd` (tile, h4 + count, p) → toolbar row (`es-seg` tabs, `es-btn--toolbar` filters with counts, Sort) + `es-field` search on the right → `es-table es-table--platform` (`.name` key column, sticky row action) → `es-tfoot` with `es-pager` | Search, filter, sort and paging all work; no horizontal scroll at 1440 px |
| Ranked "needs you" list | RecordRow (`es-xrows` / `es-xrow`: avatar · main · tag · fig) | Exactly four cells; short figure (≤ 12 chars) in the fig cell |
| Metrics | StatCard (`es-xstats` / `es-xstat`) — rendered as ONE strip with hairlines by the craft layer | micro-caps label · value · one sub-line with a plain coloured delta |
| Record / case header | ProfileHeader (`es-av--hero`, `h2.es-xph`, tag, `es-cap`, actions) + `es-xfacts` | Four facts; actions on the same row |
| Stages of one object | Stepper (`es-xstep`) | Caption only on the current step when space is tight |
| Agent recommendation | SuggestionCard (`es-xsug`) | Eyebrow, headline, ≤ 3 reasons, source line, primary + secondary button |
| Compare options in detail | Drawer (`es-drawer`, `es-drawer__sec`) with `es-option` | Opened from the recommendation, not inline |
| Claims with proof | Card + CitationPill (`es-xcite`) → evidence Tabs | Each claim opens its tab |
| Agent trail | ThinkingSteps (`es-think`) | "Checked N things ›", collapsed by default |
| A document | ArtifactViewer (`es-viewer`, `__hd`, `__doc`, `__page`) | Read field highlighted in the AI colour |
| Key facts in a panel | DetailsPanel (`es-details`) + KeyValue (`es-kv`) | — |
| Conversation per record (email, Slack, partners) | **ConversationBubble** (`es-convo`, `es-bub--in` left / `es-bub--out` right, `--ai` for an agent acting for us), day dividers, attachments as Tags; `es-pill-input` reply under the thread | Their messages left, ours right; never one-sided rows |
| Conversation on a customer profile | **ConversationBubble quiet** (`es-convo es-convo--quiet`) in a card inside the tab body of the tabs that need it (overview, drafts), beside the content, with a collapse control in its header; on other tabs it opens from a "Conversation" button in a right-hand Drawer. Never a column beside the metric row or tabs. `es-bub__who` / `es-bub__who--ai` label AI agent vs human agent | Subtle: neutral bubbles, AI on the AI tint, 22px avatars, no shadows, last 2 per thread |
| The assistant chat | CopilotPane with UserMessage / AssistantMessage | — |
| Agent write-back | Modal + ReviewBeforeSend (`es-xreview`), FileCard, DetailsPanel; will / will not in DetailsPanels | Recipients, editable draft, attachments, before/after, what happens next |
| Notifications | Alert (`es-xalert--ai`) pop-in + bell list as RecordRows | Opens the record |
| Confirmation | Toast (`es-toast`) with Undo | — |
| Status | Status (`es-status`), Tag (`es-tag`), Tagchip | — |
| Ask | CopilotPane (`es-copilot`) + Composer (`es-composer` textarea + bar) | Screen-aware |
| Activity | Timeline (`es-xtl`) | AI rows use `li.ai` |
| Map | Leaflet via `PocMap` (MapView) | Framed on the data |
