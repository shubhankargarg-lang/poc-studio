# Maison Aurelle · Orbit ES

The **UnifyApps Orbit · Enterprise Search** design system, with the same components, anatomy, groups and measurements, set in the **Maison Aurelle design language** decided on 23 Nov 2026. Use it for any prototype that should look as though it shipped from the UnifyApps codebase, but carry the house's restraint: navy on white and cool grey, champagne only where AI acted, no card borders, one standard icon set, a white sidebar with room to breathe.

It is not tied to one app. The Orbit set covers the shell, chat, panes, overlays, tables and forms; the added groups (**Insight**, **Commerce**, **Media**) and the additions to Orbit's own groups cover what a luxury suite needs beyond Enterprise Search: product viewing, 3D, galleries, maps, scheduling, records, AI suggestions and metrics.

Sources: the Orbit ES system (every token and measurement read off `orbit.uat.unifyapps.com`, 23 Nov 2026) and *Maison Aurelle on UnifyApps* (the house palette, rules and rich-media components, 23 Nov 2026).

---

> **Before you build anything with this system, read the AI slop section.** It defines AI slop, lists the visual, copy and content rules that keep it out (text sizes, tag sizes, one primary action, champagne only for AI, no model-default English, the client's own vocabulary) and ends with a hand-over checklist. `AurelleOrbit.slopCheck(root)` measures most of the rules on a rendered screen. **Then read AI identity** before putting AI on a screen: the mark, the colour, attribution and sources, every state, review-before-acting, undo, and Aurelle's voice.

## 1 · Character

Quiet, exact, expensive. A well-set page rather than a dashboard.

- **White on cool grey.** The ground is `bg-workspace` #F5F6F8; cards, the composer and menus are pure white on it. Every grey is cool and nearly colourless (`palette-gray` #FBFDFF → #131517). Warm cream and ivory were tried and set aside: crisp white and grey read more premium.
- **One deep colour: navy.** `button-brand-primary-bg` #18233F (15.5:1 with white) owns every primary action, the selected state and the record tiles. Status colours appear only as small glyphs and tinted alerts.
- **Champagne means AI, and nothing else.** The secondary ramp (`palette-brand-secondary`, base #A8823C) marks what AI did: the Ask Aurelle pane, AI suggestions, the agent avatar, AI-planned flows and forecasts. Never a status, a button or decoration.
- **Serif for names, sans for work.** Spectral sets greetings, titles, record and product names and figures; Geist sets everything you operate; JetBrains Mono sets IDs, SKUs, serials and types.
- **No card borders (house rule D1).** A card is white, lifted by `shadow-card`; `shadow-card-hover` on hover. Hairlines stay *inside* cards (row dividers) and on controls (inputs, buttons, chips, the dashed drop zone).
- **Whitespace over chrome.** A white sidebar with labelled destinations and nothing else; one primary button per view.

## 2 · Colour

Token names are Orbit's (the platform's) unchanged; only the values moved. The palettes are the platform's 25–950 ramps.

| Role | Token | Light | Dark | Use |
|---|---|---|---|---|
| Ground | `bg-workspace` | #F5F6F8 | #10141F | Every page background |
| Surface | `bg-primary` | #FFFFFF | #1A1F2B | Cards, composer, menus, dialogs, rows |
| Inset | `bg-secondary` | #F4F5F7 | #23272D | Table headers, menu search, dock |
| Fill | `bg-tertiary` | #EFF0F2 | #2A2E34 | User bubble, segmented track |
| Brand | `bg-brand-solid` | #18233F | #4B5B88 | Record tiles, avatars, selected controls |
| Action | `button-brand-primary-bg` | #18233F | #4B5B88 | Primary buttons, ready send |
| Selected | `bg-brand-tertiary` | #EEF2FC | #232B42 | Selected rows and options |
| Ink | `text-primary` | #1D2022 | #EFF3F8 | Titles and body |
| Ink 2 | `text-secondary` | #45484B | #C6CBD1 | Cells, subtitles |
| Ink 3 | `text-tertiary` | #64676A | #A0A4AA | Icons, meta, labels |
| Ink 4 | `text-quaternary` | #86898C | #81858B | Timestamps, 11px+ meta only (3.6:1) |
| AI text | `text-ai` | #6F5320 | #E6C98A | "Suggested by AI" labels (7.0:1) |
| AI mark | `icon-ai` | #A8823C | #C9A45E | The AI mark, AI icons and flows |
| AI ground | `bg-ai` | #FBF6EA | #2A2316 | The one tinted card: an AI suggestion |

**Sidebar.** White (`bg-navigation`), separated by a hairline. Labels `text-navigation-secondary`, section headers `text-navigation-quaternary`, hover `bg-navigation-hover`, selected `bg-navigation-selected` (navy wash) with navy text and a **filled** icon (`text-navigation-selected`). Orbit's sidebar is dark green; this one follows the house rule that premium means whitespace.

**Signal.** Success, warning and error ramps are the platform's own. **Accents** are the platform's 11 slots (`accent-*`, with `utility-<slot>-50/700` pill pairs), hue held and chroma lowered; asset chips use them.

**Focus.** A 2px navy wash (`shadow-focus`, `focus-ring` #DDE4F3), never blue and never sand.

Every text pair above is ≥ 4.5:1 in both themes, except `text-quaternary` (meta only) and `text-placeholder` (decorative).

## 3 · Type

Three families: **Geist** (UI, variable 100–900), **Spectral** (voice and names, 300–700 + italics), **JetBrains Mono** (labels and IDs). Orbit's one-off Source Serif 4 on the agent landing is replaced by Spectral Light, so the system has three families only. The full scale (greeting 36/44, page-title 24/32 500, modal-title 20/26, card-header 17/20, record-name 15/24 500, message 15/24, body 13/20, caption 12/16, th 10/12 600 caps, type-label mono 10/12) is Orbit's, unchanged; see **Fonts**.

- One italic word, in the greeting only: *Hello **Élise***.
- Sentence case everywhere except table headers, eyebrows and type labels.

## 4 · Shape, space, elevation

Orbit's, unchanged: radius follows height (28px controls `radius-sm` 6, 32px controls `radius-md` 8, cards and dialogs `radius-xl` 12, palette `radius-3xl` 16, composer `radius-4xl` 20); heights 28 / 32 / 48 rows / 52; a 4px grid; sidebar 280, page column 928, composer 640, rail 56, details panel 360. Motion: 150ms state changes on `ease-standard`, 200ms menus and modals, 500ms drawer on `ease-drawer`; exits faster than entrances.

Shadows are navy-tinted: `shadow-card` (cards at rest), `shadow-card-hover`, `shadow-menu`, `shadow-dialog`, `shadow-panel`, `shadow-copilot`. The modal scrim is `bg-backdrop` rgba(15,23,43,.28) with an 8px blur; the platform drawer still has **no scrim**.

## 5 · Overlays, panes, tables

As Orbit: SidePane (400px, pushes), ArtifactViewer (50/50 split), CopilotPane (380px floating; here a champagne-to-white wash because it is AI), ES Modal (440, r16, Spectral title), PlatformModal (440, r12, ruled, Geist 600 title), FormModal (600), ChoiceModal, SettingsDialog (960 two-pane), Drawer (530, no scrim), Menus. One right pane, one drawer, never stacked modals. Tables: StandardTable (bg-secondary caps header, 48px rows, Spectral names, sticky actions column), SelectableTable (inside a borderless TableCard), DataTable.

## 6 · Iconography

**One standard set: Material Symbols Outlined, weight 300.** Outlined at rest; **filled only for the selected navigation item**. Sizes as Orbit: 16px in buttons and the composer, 14px in sidebar rows and menus, 12px in meta and chips, 20px in the rail and page search. Markup: `<span class="es-ic sm" aria-hidden="true">calendar_month</span>`, or `AurelleOrbit.icon('search', 'sm')` with Orbit's icon names (mapped to Material names). The face ships in `fonts/` and also loads from Google Fonts in `bundle.css`. Never mix sets; never draw icons by hand.

## 6b · Cinematic motion

Orbit's functional motion stays (150ms state changes, 200ms menus, 500ms drawer). On top of it, six cinematic moments, used only where motion explains a change of place or a result arriving. Slow ease-out (`ease-cinematic` cubic-bezier(.16,1,.3,1)), no bounce, transform and opacity only, one moment per interaction, and a 150ms fade under reduced motion.

| Moment | What happens | Where | Hook |
|---|---|---|---|
| Screen to screen | Old view fades up and out; the new one rises 14px into place, its parts 60ms apart (640ms) | Page and tab changes | `AurelleCinema.view(from, to)`, `.es-cine-view`, `.es-cine-stagger`; View Transitions API when present |
| Shared element | A card, row or image flies into its detail view | ProductCard → ProductViewer, RecordRow → profile, gallery → lightbox | `AurelleCinema.morph(fromEl, toEl)` |
| AI reveal | One champagne light sweep (1.4s), then lines arrive 110ms apart | SuggestionCard, CopilotPane, AI answers | `.es-ai-reveal` (+ `data-line` / `.es-ai-lines`) |
| Figures | Numbers count up (1.2s), bars grow, lines draw, on first view | StatCard, Chart, Distribution | `data-count="68%"`, `.es-cine-chart` |
| Overlays | Scrim blurs in, page recedes to 98.5%, dialog rises with depth, drawer slides on `ease-drawer` | All modals, Drawer, lightbox | Automatic; `.es-cine-recede.is-behind` |
| Product and media | Hero imagery drifts 7% over 14s; viewers zoom in; the 3D view pulls forward | Cover, ProductViewer, Viewer3D, ProductCard hover | `.es-kenburns`; automatic |

Tokens: `duration-cinematic` 640ms, `duration-reveal` 480ms, `duration-sweep` 1400ms, `duration-count` 1200ms, `ease-cinematic`, `ease-sweep`. The **Cinematic** card plays all six; StatCard, Chart, SuggestionCard and Distribution carry a Replay button.

## 6c · Brand logo

Every place a logo belongs has a **placeholder slot** (`.es-logo`, dashed so it can never ship by accident): the Sidebar lock-up (mark sm + house name), the PlatformRail and AppShell rail (mark), the Greeting (mark lg) and the Cover (wordmark on navy). Sizes `--xs` 20 · `--sm` 24 · `--md` 32 · `--lg` 56 · `--xl` 88, `--wordmark` 132×28 (`--lg` 220×48), `--on-dark`, `--round` for favicons. To use the real logo, put an `<img>` or inline `<svg>` inside the slot: the placeholder styling drops away and the size holds. Placeholder SVGs (mark, mark on navy, wordmark) are in the **Logos** asset group, to be replaced by the brand's files. Clear space ≥ half the mark's height; never below 20px (mark) or 96px (wordmark); never champagne. See the **BrandLogo** card.

## 7 · Voice

Plain, specific, calm, a little formal. Aurelle's own voice, states and microcopy are in **AI identity** §5. Titles name the thing; subtitles say what it is for in one line. Errors state the fact and offer one action (*Couldn't reach the stock service* · *Retry*). The assistant is **Aurelle**; it narrates its work in short lines (*Ranking today's list…*) and closes with *Done*. AI suggestions say why, in facts, and which records they read; a person always presses the button. Money and quantities in mono; dates in words (*Wed 9 Dec*).

## 8 · Components

97 components plus the cover, in Orbit's groups. **New** marks what this system adds to Orbit.

- **Foundations** — TypeSpecimen, Cinematic *new*, BrandLogo *new*, SlopCheck *new*
- **Layout** — AppShell, PageHeader, Greeting
- **Navigation** — Sidebar, PlatformRail, ChatHeader, Breadcrumb, Tabs, Dock
- **Actions** — Button, IconButton
- **Inputs** — TextField, Textarea, Select, Toggle, Checkbox, SegmentedControl, RadioGroup *new*, DatePicker *new*, TimeSlots *new*, Slider *new*, Rating *new*, FileUpload *new*, FormValidation *new*
- **Display** — Badge, Tag, AssetChip, Status, Avatar, Tooltip, Progress, KeyValue *new*, Stepper *new*, Timeline *new*, Accordion *new*
- **Data** — StandardTable, SelectableTable, DataTable, Toolbar
- **Cards** — ProjectCard, ArtifactCard, AppCard, DetailsPanel, SuggestionCard *new*, RecordRow *new*, ProfileHeader *new*
- **Chat** — Composer, UserMessage, AssistantMessage, ThinkingSteps, FileCard, OutputsPanel
- **AI** *new group* — AIMark, AIButton, AILabel, CitationPill, AIStates, InlineSuggestion, FeedbackBar, Confidence, ReviewBeforeSend, AIChangeLog (see **AI identity**)
- **Panes** — SidePane, ArtifactViewer, CopilotPane
- **Overlays** — Modal, PlatformModal, FormModal, ChoiceModal, SettingsDialog, Drawer, Menu, RowMenu, ModelPicker, UserMenu, CommandPalette
- **Feedback** — Toast, EmptyState, Alert *new*, Skeleton *new*
- **Insight** *new group* — StatCard, Chart, Distribution, SignalCard, TransferCard
- **Commerce** *new group* — ProductCard, ProductViewer, Viewer3D, VariantSelector, CategoryFilter
- **Media** *new group* — ImageGallery, Carousel, MapView

Everything is plain HTML + `components/bundle.css` (class prefix `es-`; added components `es-x*`; the ported rich-media parts keep `ma-*`) and `components/bundle.js`: Orbit's behaviours (`data-es="toggle" | "seg" | "disclose"`) plus the rich ones (`data-ma="viewer" | "viewer3d" | "gallery" | "map" | "hrail" | "validate" | "drop" | "choose"`). No framework.

### Using it

1. Load `tokens.css` (generated from `tokens.json`; carries the `@font-face` rules for `fonts/`), then `components/bundle.css`, then `components/bundle.js`.
2. Wrap a screen in `<div class="es es-ground">`; set `data-theme="dark"` on `<html>` for dark.
3. Copy markup from each component's preview and swap the content. Call `AurelleOrbit.init(root)` after inserting markup.
4. Write the client's glossary first (AI slop, section 3), then build. Run `AurelleOrbit.slopCheck(document.body)` on every screen before handing it over: 0 fails.

## 9 · What changed from Orbit, and what did not

| | Orbit ES | Maison Aurelle · Orbit ES |
|---|---|---|
| Brand | Forest green #0C2011 / #112D06 | Navy #18233F |
| Neutrals | Warm paper #FBFAF9, warm greys | Cool grey #F5F6F8, pure white cards |
| Secondary | Sand (logo, focus) | Champagne, AI only |
| AI pane | Gold gradient, gold text | Champagne wash, `text-ai` |
| Sidebar | Dark green, white text | White, hairline, navy selection, filled active icon |
| Cards | Hairline outline | No border, `shadow-card` |
| Icons | Untitled-style line sprite | Material Symbols Outlined 300 |
| Focus | 2px sand ring | 2px navy wash |
| Agent title | Source Serif 4 | Spectral Light |
| Components, anatomy, sizes, type scale, motion, token names | — | **Unchanged** |

## 10 · Known gaps

- `text-quaternary` is 3.6:1 on white (meta only), as Orbit's is 3.4:1.
- Logos are placeholder slots (BrandLogo); replace them when the brand supplies its marks. The product art in Commerce and Media is an original illustration; swap in photography or renders.
- Orbit's own gaps carry over: streaming state, Deep Research, mobile breakpoints and a destructive confirm dialog were not inspected on the live product.
- Some Orbit example rows (object lists, schema fields) keep their platform content, because they show platform records.
