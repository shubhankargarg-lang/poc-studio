# Orbit ES components — catalog

One section per component (anatomy, states, usage, tokens). Working markup for each is in `previews.json` (key = component name); print both with `python3 scripts/component.py <Name>`.

---

<!-- component: AIButton -->
# AIButton
A button that asks Aurelle to do one thing. Secondary shape, champagne hairline and mark, ink label. It is never navy-filled, so AI never looks like the regular primary action.

**Anatomy:** Mark · verb + object ("Draft with Aurelle", "Summarise the visit notes") · optional icon-only form with an aria-label.

**States:** Rest · hover (`bg-ai`) · working (shimmer, "Drafting · Stop", pressing stops it) · disabled with the reason beside it.

**Usage**
- Label = verb + object. Not "Generate", "Magic" or "AI it".
- One AI button per surface; more AI actions go in a menu.
- Never `es-btn--primary`; SlopCheck V13 fails it.

**Tokens:** `border-ai`, `bg-ai`, `icon-ai`, `text-ai`, `--ease-standard`.

**Provenance:** Added to the Orbit set as part of the AI identity (see the **AI identity** section). Built only from Orbit tokens and parts.

---

<!-- component: AIChangeLog -->
# AIChangeLog
A record of what Aurelle changed, on whose approval, with before and after, and a revert per change. Human edits sit in the same list so the history is whole.

**Anatomy:** Avatar (Aurelle on champagne, people on grey) · what changed · who and when · before → after (mono) · Revert.

**States:** Rest · reverted (struck, Restore).

**Usage**
- Every AI change to a record appears here, with the approver.
- Before and after in the client's own values and IDs.
- Revert affects that change only.

**Tokens:** `bg-ai`, `icon-ai`, `bg-tertiary`, `font-mono`.

**Provenance:** Added to the Orbit set as part of the AI identity (see the **AI identity** section). Built only from Orbit tokens and parts.

---

<!-- component: AILabel -->
# AILabel
Attribution for AI work: who wrote it and who has checked it. Uses the one tag family at 24px; the AI variant is tinted champagne, the human states are neutral.

**Anatomy:** Tag (`es-tag es-tag--ai`) · in-text highlight (`es-xaigen`) for untouched AI text · disclosure line.

**States:** Drafted by Aurelle → Edited by you → Approved by <name>. Suggested (not yet acted on). The highlight clears once a person edits or accepts.

**Usage**
- Tag top right of the block it describes, once per block.
- Disclosure line "Aurelle is AI. Check before you send." at the foot of anything that leaves the house: client messages, exports, reports.
- Never "AI-generated content" as a banner; name Aurelle.

**Tokens:** `bg-ai`, `text-ai`, `icon-ai`, `border-ai`, tag tokens.

**Provenance:** Added to the Orbit set as part of the AI identity (see the **AI identity** section). Built only from Orbit tokens and parts.

---

<!-- component: AIMark -->
# AIMark
The single mark for AI: `auto_awesome` in champagne. It appears on the entry point to Aurelle, on AI actions, on attribution tags and on the agent avatar — nowhere else.

**Anatomy:** Glyph (sm 16 · md 20 · lg 24) · avatar (20 · 28 · 40) on `bg-ai` · entry point (white chip, mark, label, shortcut).

**States:** Rest only. Activity is shown by the shimmer on the AI button and the AI states, never by animating the mark.

**Usage**
- One mark for all AI. Do not mix sparkles, robots, brains or a custom glyph.
- Never a typed ✦ or emoji; SlopCheck fails both.
- Never on a non-AI action or as decoration.

**Tokens:** `icon-ai`, `bg-ai`, `shadow-card`.

**Provenance:** Added to the Orbit set as part of the AI identity (see the **AI identity** section). Built only from Orbit tokens and parts.

---

<!-- component: AIStates -->
# AIStates
Every state an AI answer can be in, with the action that goes with each. ThinkingSteps (Chat) is the long form of "thinking"; this is the compact form for cards and panes.

**Anatomy:** Avatar or state icon · one line saying what is happening, in facts · body · actions.

**States:** Thinking (shimmer, the step it is on, Stop) · streaming (caret, Stop) · partial (what was read, what was not, two ways forward) · error (fact + "Nothing was changed" + Retry) · can't do (what Aurelle can't do, who can, what it can do instead) · stopped (keep or Regenerate).

**Usage**
- Say what Aurelle is reading, not "Thinking…" or "Working my magic".
- At most one apology word in the whole product: "Couldn't". No "Oops", no "Sorry, I".
- Partial results always say which source is missing.

**Tokens:** `bg-ai`, `icon-ai`, status text tokens, `shadow-card`.

**Provenance:** Added to the Orbit set as part of the AI identity (see the **AI identity** section). Built only from Orbit tokens and parts.

---

<!-- component: Accordion -->
# Accordion
Sections that expand in place to show detail.

**Anatomy:** Summary row (title, chevron) · panel.

**States:** Closed · open (chevron turns) · hover · focus.

**Usage**
- Keep it to related detail of one record.

**Tokens:** `border-tertiary`, `text-secondary`.

**Provenance:** Added to the Orbit set in the Maison Aurelle language; built only from Orbit tokens and parts.

---

<!-- component: Alert -->
# Alert
An inline message about the page or a record: tinted ground, no border, icon, one-line title, one line of detail, at most one action.

**Anatomy:** Icon · title · detail · action.

**States:** Info (navy) · success · warning · error · AI (champagne) · dismissible.

**Usage**
- Errors and warnings use role="alert"; others role="status".
- Use Toast for confirmations that vanish.

**Tokens:** `bg-brand-secondary`, `bg-success-primary`, `bg-warning-primary`, `bg-error-primary`, `bg-ai`.

**Provenance:** Added to the Orbit set in the Maison Aurelle language; built only from Orbit tokens and parts.

---

<!-- component: AppCard -->
# AppCard
An app tile on the Apps page: white, `border-app-card` (#E6E4E0) hairline, `radius-2xl` (13px).

A 165px screenshot well on `bg-secondary` with a 10px dot grid, the app's screenshot rising from the bottom edge; a footer (12×16×16, top hairline) with a 16px app glyph, name 13/20 500 and *Updated 21 Nov* 12/14 `text-tertiary`.

---

<!-- component: AppShell -->
# AppShell
How the panes combine. Two shells, never more than three columns.

**Enterprise Chat:** green Sidebar (280px, collapses to 56) · conversation (flexes, content column 760px centred) · optional right pane — SidePane (Comments, 400px) **or** ArtifactViewer (half the content area). Only one right pane at a time.

**Platform:** light PlatformRail (56px) · page (top strip 24px with scope breadcrumb and *✦ AI FDE*, then PageHeader, Toolbar and a Standard table) · optional CopilotPane (380px). Editing a row opens a **Drawer over the page**; creating or editing details opens a **Modal**.

**Rules.** Panes that belong to the layout push (Comments, viewer, copilot). Task surfaces float (Drawer, Modal, Menu). Collapse the left navigation first on narrow screens.

---

<!-- component: ArtifactCard -->
# ArtifactCard
A generated document on the Artifacts grid: white, `border-secondary` hairline, `radius-xl`, 288px wide.

Top: a 147px preview well tinted by type (document grey-violet, PDF blush) holding the first page. Body (8×8×12): a type row in JetBrains Mono 10/12 uppercase `text-tertiary` with a 14px type tile, the file name in Geist 13/17 600 (two lines), and a footer — owner · age (12/16 `text-tertiary`) with a shared icon right.

---

<!-- component: ArtifactViewer -->
# ArtifactViewer
The **third pane**: opening an output splits the conversation area in half, chat on the left, the document on the right. The breadcrumb collapses to *Agents / … / Message* to make room.

- Width: half of the content area (676px at a 1353px content width), white.
- Header 41px on `bg-workspace` with a `border-secondary` bottom rule: file-type mark + title (13/20 500), then a joined prev/next pager (two 24px buttons, 6px outer radius), Download, Expand to full screen and Close (28px icon buttons, `text-tertiary`).
- Body: the rendered first page on white with a hairline frame, scrolling.

Close returns the conversation to full width; Expand takes the viewer full screen.

---

<!-- component: AssetChip -->
# AssetChip
Typed counters for a solution's linked assets — skills/apps, workflows, objects, agents — each in its own tint so a row scans at a glance.

24px, `radius-sm`, 12/16 500, 12px leading icon. Colours: skill `chip-skill-*` (magenta), workflow `chip-workflow-*` (navy), object `chip-object-*` (violet), agent `chip-agent-*` (plum). A zero count drops to neutral `bg-tertiary` / `text-quaternary`.

---

<!-- component: AssistantMessage -->
# AssistantMessage
The agent's turn: no bubble, a 20px soft avatar in the gutter, body copy 15/24 Geist `text-primary` at 760px.

Above the body: the ThinkingSteps toggle, then any FileCards. Markdown: paragraphs 12px apart, **bold** at 600, inline `code` in JetBrains Mono on `bg-tertiary`, links underlined with a `border-primary` underline. Below: the action row — cost (12/16 `text-tertiary`), copy, thumbs up, thumbs down.

---

<!-- component: Avatar -->
# Avatar
Initial-letter circles for people and agents.

20px (11/12 500 white on `bg-brand-medium`) beside agents in the sidebar and owners in tables; `--grey` for owners in platform tables; `--soft` (sand `palette-brand-secondary-200` with a `palette-brand-100` inset ring) beside an assistant reply; 32px `--nav` (white 22%) in the sidebar footer; 72px `--hero` on the agent landing (each agent carries its own colour — Sirion Desk is `bg-agent-avatar-hero`).

---

<!-- component: Badge -->
# Badge
Small counts and labels attached to titles, tabs and panels.

- **Count** — 16px, `radius-xs`, `bg-quaternary`, 11/12 `text-secondary` (*AI Solutions 7,265*, *Skills 386*).
- **Count 6** — 18px, `radius-sm`, `bg-tertiary`, 12px 500 (*Outputs 1*).
- **AI chip** — JetBrains Mono 11/16 500 on `bg-workspace`, `radius-xs`, with a sparkle (*AI FDE*).
- **Time** — 11/12 `text-secondary`, 2×4px (*3d ago* in search results).

---

<!-- component: BrandLogo -->
# BrandLogo
Placeholder slots for the brand's marks, sized and placed wherever a logo belongs, so a prototype is ready the moment the real files arrive.

**Slots:** `.es-logo` with a size — `--xs` 20, `--sm` 24, `--md` 32, `--lg` 56, `--xl` 88 — or `--wordmark` (132×28; `--wordmark.--lg` 220×48). `--on-dark` for navy grounds, `--round` for favicons and brand avatars. `data-label` sets the placeholder text.

**Swapping in the real logo:** put an `<img src="…">` or an inline `<svg>` inside the slot. The dashed placeholder styling drops away automatically; the size stays. Upload the files to the **Logos** asset group (mark, wordmark, on-dark versions, favicon) and point the `img` at them.

**Where:** Sidebar (mark sm in the `es-brand` lock-up), PlatformRail and AppShell rail (mark), Greeting (mark lg), Cover (wordmark on navy), favicon/emails/exports.

**Rules**
- Clear space around a mark at least half its height; never smaller than 20px (mark) or 96px wide (wordmark).
- One-colour marks take `text-primary` on light and white on navy; never champagne (champagne means AI).
- The placeholders are dashed on purpose: a dashed slot must never ship.

**Tokens:** `border-primary`, `text-quaternary`, `radius-sm` / `radius-md` / `radius-xl`.

**Provenance:** Added in the Maison Aurelle language. The Logos asset group holds placeholder SVGs to replace.

---

<!-- component: Breadcrumb -->
# Breadcrumb
Two scales. **Chat** — 13/20 500, crumbs as hover pills (`radius-sm`, 4×6 padding) in `text-tertiary`, separators `/` in `text-quaternary`, current crumb `text-primary`. **Platform** — 11/12 400 `text-primary` in the top strip, led by a scope switcher (globe + *Global* + chevron, `radius-xs`), separated by thin slashes.

---

<!-- component: Button -->
# Button
The text button family: one forest-green primary per view, outlined and ghost secondaries, a neutral fill, a destructive fill, and the 28px toolbar button the platform uses for filters and sort.

**Sizes.** `md` 32px (13/20 Geist 500, padding 6×12, `radius-md`) for page actions — *New Project*, *New solution*, *New Routine*. `sm` 28px (12/16 500, padding 6×8, `radius-sm`) inside toolbars, file cards and dialogs.

**Variants.** `--primary` fills `button-brand-primary-bg` (#112D06) with white text and hovers to `button-brand-primary-bg_hover`. `--secondary` is white with a `button-brand-secondary-border` hairline. `--tertiary` is text-only (Share, Download). `--neutral` sits on `bg-tertiary` (*Open in Builder* on the preview chrome). `--danger` uses `button-error-primary-bg`. `--toolbar` is white with a `border-tertiary` hairline and `text-tertiary` label; `.is-active` turns it `bg-tertiary` (*2 hidden columns*).

**Rules.** Leading icon 16px, gap 4px. Never two primaries side by side; pair primary with `--secondary` (*Preview* + *Open in builder*). Disabled: `bg-disabled` + `text-disabled`.

Consumer provides: label, optional leading icon, click handler.

---

<!-- component: Carousel -->
# Carousel
A horizontal rail that snaps card by card, with previous and next buttons that disable at the ends.

**Anatomy:** Header (caps label, arrows) · track of borderless cards.

**States:** Start (prev disabled) · middle · end (next disabled) · focus (arrow keys move it).

**Usage**
- The scrollbar is hidden; arrows and swipe carry it.

**Tokens:** `shadow-card`, `radius-xl`. Behaviour lives in `components/bundle.js` (`AurelleOrbitRich`).

**Provenance:** Added to the Orbit set in the Maison Aurelle language; built only from Orbit tokens and parts.

---

<!-- component: CategoryFilter -->
# CategoryFilter
Scope a product list by category with counts, and show active refinements as removable chips.

**Anatomy:** Pills with counts · refinement chips · clear.

**States:** Rest · hover · selected (navy) · empty (0, disabled).

**Usage**
- Counts update with every refinement.

**Tokens:** `bg-brand-solid`, `shadow-xs`.

**Provenance:** Added to the Orbit set in the Maison Aurelle language; built only from Orbit tokens and parts.

---

<!-- component: Chart -->
# Chart
A bar chart and a line chart drawn with tokens: bars in navy steps, actuals solid, the AI forecast dashed in champagne.

**Anatomy:** Title · plot · axis labels · legend.

**States:** Static · hover value (tooltip).

**Usage**
- Series take the accent slots in order; champagne only for AI-derived series.

**Tokens:** `palette-brand-*`, `accent-*`, `icon-ai`.

**Provenance:** Added to the Orbit set in the Maison Aurelle language; built only from Orbit tokens and parts.

---

<!-- component: ChatHeader -->
# ChatHeader
The 44px bar over a conversation on `bg-workspace`.

Left: breadcrumb — *Agents / Sirion Desk · Troubleshooting Agent / Message: Can you send…* — in 13/20 500, earlier crumbs `text-tertiary` as 28px hover pills, the current crumb `text-primary` with a caret for rename/delete. Right: a cost chip (Spectral 14/18 with a ring gauge), *Share* (tertiary button), comments icon, and the Outputs toggle (count, `.is-active` when the panel is open).

---

<!-- component: Checkbox -->
# Checkbox
An 18px square, `radius-xs`, `border-primary` hairline on white; checked fills `bg-brand-solid` with a white tick; disabled sits on `bg-tertiary`.

In forms use the **checkrow**: box, a 13/20 500 `text-secondary` label and a 12/16 helper line beneath (*Is Optional — Field can be left empty if not required*). In tables the box sits in a 44px selection column.

---

<!-- component: ChoiceModal -->
# ChoiceModal
A platform dialog that asks *how* before *what* — *Add Record*: Start from scratch · Fill via JSON · Upload file · Generate via prompt.

Options are stacked 53px cards (padding 8, `radius-md`, `border-tertiary`, 8px apart): a 16px icon, a 13/20 500 title and a 12/16 `text-tertiary` line. The chosen option fills `bg-tertiary` with no border. *Confirm* opens the next step (often a FormModal with *Back*).

---

<!-- component: Cinematic -->
# Cinematic
The six moments where motion carries meaning, all on four timing tokens and one curve: slow ease-out, no bounce, transform and opacity only.

| Moment | What moves | Where it is used | How |
|---|---|---|---|
| Screen to screen | Old view fades up and out (150ms); new view rises 14px into place, de-blurring (640ms); its parts arrive 60ms apart | Any page or tab change | `AurelleCinema.view(from, to)`; `.es-cine-view`, `.es-cine-stagger`; View Transitions API when present |
| Shared element | A card, row or image flies into the box of its detail view, then the detail fades in | ProductCard → ProductViewer, RecordRow → ProfileHeader/Drawer, ImageGallery → lightbox | `AurelleCinema.morph(fromEl, toEl)` (FLIP) |
| AI reveal | One champagne light sweep (1.4s), then lines arrive 110ms apart | SuggestionCard, CopilotPane greeting, any AI answer | `.es-ai-reveal` (+ `data-line` or `.es-ai-lines`); plays when it scrolls into view |
| Figures | Numbers count up (1.2s), bars grow from the baseline, lines draw | StatCard, Chart, Distribution | `data-count="68%"`, `.es-cine-chart`; on first view |
| Overlays | Scrim blurs in; the page behind recedes to 98.5%; dialog rises 18px with a slight scale; drawer slides on `ease-drawer` | Modal, PlatformModal, FormModal, ChoiceModal, Drawer, lightbox | Automatic on those components; `.es-cine-recede.is-behind` on the page |
| Product and media | Hero imagery drifts 7% over 14s; viewer image zooms in on open; the 3D scene pulls forward | Cover, ProductViewer, Viewer3D, ProductCard hover | `.es-kenburns`; automatic in the viewers |

**Rules**
- Motion explains a change of place or a result arriving; it never decorates. One cinematic moment per interaction.
- Champagne sweep only for AI output.
- Every motion plays once (except the hero drift) and every one falls back to a 150ms fade under `prefers-reduced-motion`.
- Exits are faster than entrances.

**Tokens:** `duration-cinematic` 640ms, `duration-reveal` 480ms, `duration-sweep` 1400ms, `duration-count` 1200ms, `ease-cinematic` cubic-bezier(.16,1,.3,1), `ease-sweep` cubic-bezier(.65,0,.35,1).

**Provenance:** Added in the Maison Aurelle language on top of Orbit's motion tokens (150 / 200 / 500ms, which stay for state changes).

---

<!-- component: CitationPill -->
# CitationPill
Numbered pills that tie each claim to the record it came from, with the source list beside or below the answer.

**Anatomy:** Pill (mono 11, 16px) after the claim · source rows: number, type icon, record name, date.

**States:** Rest · hover/linked (champagne) · no source (an estimate, stated in words, no pill).

**Usage**
- Required whenever Aurelle states a fact about a client, a piece, stock or money.
- An estimate is written as one ("Aurelle estimates…") and never gets a pill.
- Cite records by their name in the client's system, not "Document 1".

**Tokens:** `bg-tertiary`, `bg-ai`, `text-ai`, `font-mono`.

**Provenance:** Added to the Orbit set as part of the AI identity (see the **AI identity** section). Built only from Orbit tokens and parts.

---

<!-- component: CommandPalette -->
# CommandPalette
Global search over chats, opened from the sidebar *Search* (⌘K): a 520px dialog, `radius-3xl` (16px), `shadow-dialog`, over a `bg-backdrop` scrim with `backdrop-filter: blur(8px)`.

The input row is 48px on `bg-workspace` (15/24, 16px search icon, close at the end). Results are 52px rows, `radius-md`, with a 28px `bg-secondary` icon tile (`radius-sm`), a one-line title (13/20, ellipsis) and a time chip (*3d ago*). Hover `bg-primary_hover`; arrow keys move, Enter opens.

---

<!-- component: Composer -->
# Composer
The prompt box at the heart of Enterprise Chat: white, `border-secondary` hairline, `radius-4xl` (20px), padding 12×20×10, 640px on the home screen and 760px in a thread.

Text 15/24 Geist, placeholder *Ask anything…* in `text-placeholder`. Bottom bar: round **+** (opens the add Menu) on the left; on the right the model chip, a mic and a round send button that stays `text-placeholder` until there is text, then fills `button-brand-primary-bg`. Enter sends; Shift+Enter breaks a line.

---

<!-- component: Confidence -->
# Confidence
How sure Aurelle is about a claim or a recommendation, said in a word with the reason underneath and, when unsure, what would settle it.

**Anatomy:** Three dots (champagne fill) + word: Sure · Likely · Unsure · one reason line.

**States:** Sure (from a record) · Likely (inferred from several records) · Unsure (one weak signal; says how to confirm).

**Usage**
- Never percentages or decimals.
- Unsure always says how to confirm.
- Shown on inferences, not on facts copied straight from a record.

**Tokens:** `icon-ai`, `border-primary`, text tokens.

**Provenance:** Added to the Orbit set as part of the AI identity (see the **AI identity** section). Built only from Orbit tokens and parts.

---

<!-- component: CopilotPane -->
# CopilotPane
The **AI FDE** assistant that docks on the right of any platform page, opened from the *✦ AI FDE* chip in the top strip. It narrows the page; it does not cover it.

- 380px (`size-copilot`), floating inside an 8px gutter: `radius-xl`, `border-copilot` (#F0E9DB) hairline, `shadow-copilot`, and a warm vertical gradient (`bg-copilot-from` → `bg-copilot-to`, 174°).
- Header: history, new chat and close as 24px icon buttons, right-aligned.
- Empty state centred: the dotted spiral in olive-gold, **Spectral 36/44** *Hey, I'm AI FDE* and a Spectral 17/28 line, both in `palette-brand-tertiary-600` (#847347) — the one place the gold accent leads.
- Footer: a white pill composer (**+**, *Ask anything…* 14/24, mic).

This is the only gradient in the product. Keep it to this pane.

---

<!-- component: DataTable -->
# DataTable
Record lists — routines, solutions, skills.

**Enterprise Chat table** (Routines): header 11/14 500 uppercase, letter-spacing 1.1px, `text-quaternary` on `bg-workspace`; rows 48px, cells 13/20 `text-secondary`, padding 16×12, `border-secondary` bottom hairline; the name cell leads with a 24px `bg-brand-solid` icon tile and the name in Spectral 15/20 500. Hover rows take `bg-primary_hover`.

**Platform table** (AI Solutions): header 10/12 600, ls 1px, `text-secondary` on `bg-secondary`; white rows with `border-tertiary` dividers; Status, AssetChips, owner avatar + name, relative time and a trailing kebab.

**Compact table** (Settings › Skills): 37px rows, sentence-case 12/16 header.

---

<!-- component: DatePicker -->
# DatePicker
A date field that opens a month calendar in a popover.

**Anatomy:** Field (calendar icon) · popover (month header, weekday row, day grid).

**States:** Today (navy ring) · selected (navy) · unavailable (dim, struck) · hover.

**Usage**
- Weeks start Monday.
- Show the date in words: "Wed 9 Dec 2026".

**Tokens:** `bg-brand-solid`, `shadow-menu`, `radius-3xl`.

**Provenance:** Added to the Orbit set in the Maison Aurelle language; built only from Orbit tokens and parts.

---

<!-- component: DetailsPanel -->
# DetailsPanel
The right-hand record summary on a solution's Overview: 360px white, `border-secondary` hairline, `radius-xl`.

Header *Details* (15/24 500 `text-secondary`, layers icon). Then key–value blocks separated by hairlines: key 12/16 `text-tertiary`, value 13/20 `text-primary` — plain text, a Status, an underlined link with a copy icon, an underline Select for tags, and avatar + name + timestamp for *Created by* / *Last modified by*.

---

<!-- component: Distribution -->
# Distribution
A limited quantity split across locations: demand bars, units as pips, and the rule that limited each.

**Anatomy:** Location · demand bar · pips + count · rule tag · AI note.

**States:** Rest · AI-rebalanced (champagne note) · over-allocated (error).

**Usage**
- Pips for ≤12 units; numbers beyond.

**Tokens:** `bg-brand-solid`, `palette-brand-200`, `text-ai`.

**Provenance:** Added to the Orbit set in the Maison Aurelle language; built only from Orbit tokens and parts.

---

<!-- component: Dock -->
# Dock
A floating segmented bar pinned bottom-centre over a solution preview, switching between its linked assets: App · Workflows 7 · Objects 6 · Agents 1.

`bg-secondary` track, `radius-xl`, 4px padding, `shadow-dock` (inset hairline + soft drop). Items are 32px, `radius-md`, 13/16 500 with a 16px icon and a count chip; the active item is white with `shadow-xs` and `text-primary`.

---

<!-- component: Drawer -->
# Drawer
The platform's right drawer for editing one item without leaving the list — *Edit Field* on an object's Schema.

- **Placement:** anchored right, full height, **over** the page with **no scrim** — the list stays visible and readable. It never pushes the layout.
- **Box:** 530px (`size-drawer`), white, `shadow-dialog`, square corners.
- **Header:** 56px, padding 8×16, `border-tertiary` bottom rule; a 32px outlined icon tile, title **Geist 15/24 600 `text-secondary`**, close on the right.
- **Body:** padding 20, scrolls. Sections open with **Geist 17/20 600** (`drawer-section`) and a 13/20 line in #9F9993, ruled underneath. Fields are 24px apart, labels 13/20 500 `text-secondary`, inputs 33px; a read-only field (*Field Type: String*) fills `bg-tertiary` with muted text. Checkbox rows carry a 12/16 helper under the label.
- **Footer:** padding 16×20, top rule, Cancel (outline) + Save (primary), right-aligned.
- **Motion:** slides from 100% over `duration-drawer` (500ms) on `ease-drawer` (cubic-bezier(.32,.72,0,1)); exits faster. Reduced motion: fade.

One drawer at a time. Escape and Cancel close it; unsaved changes ask first.

---

<!-- component: EmptyState -->
# EmptyState
Centred notice for empty or failed areas: a 20px icon in `text-tertiary`, a 13/20 500 title, an optional 12/16 helper, and one small action.

Error copy states the fact plainly — *Couldn't load connectors* — with *Retry* as a `--sm --tertiary` button. Empty copy says what will appear and how to get it — *No meetings this week*.

---

<!-- component: FeedbackBar -->
# FeedbackBar
The row under every AI answer: useful / not useful, copy, regenerate, and why this answer (opens the sources and steps).

**Anatomy:** Thumbs · hairline · Copy · Regenerate · Why this answer · reason chips after a thumbs down.

**States:** Rest · up · down (reasons open) · copied (check for 1.2s).

**Usage**
- Tertiary, small, grey: it must not compete with the answer.
- Reasons are the client's failure modes ("Wrong client", "Out of date"), not "Inaccurate" or "Harmful".
- No star ratings, no emoji reactions.

**Tokens:** `text-tertiary`, `bg-tertiary`, `bg-secondary`.

**Provenance:** Added to the Orbit set as part of the AI identity (see the **AI identity** section). Built only from Orbit tokens and parts.

---

<!-- component: FileCard -->
# FileCard
An inline artifact produced in a reply: 520×60, white, `border-tertiary` hairline, `radius-xl`, padding 11×11×11×15.

A 36px file-type mark, title (13/20 500), meta (12/16 `text-tertiary`: *Document · PDF · v1*), and a trailing *Download* tertiary button. The whole card opens the artifact.

---

<!-- component: FileUpload -->
# FileUpload
A dashed drop zone (a control, so its dashed border is allowed) and file rows that fill a progress bar, then check.

**Anatomy:** Drop zone (icon, Spectral line, hint) · file rows (type tile, name, size, progress).

**States:** Rest · hover/drag-over (navy wash) · uploading · done · error.

**Usage**
- Click, Enter or drag files in.
- In a build the bar follows the real upload.

**Tokens:** `border-primary`, `bg-brand-secondary`, `bg-brand-solid`. Behaviour lives in `components/bundle.js` (`AurelleOrbitRich`).

**Provenance:** Added to the Orbit set in the Maison Aurelle language; built only from Orbit tokens and parts.

---

<!-- component: FormModal -->
# FormModal
A wider (600px, 14px radius) platform dialog for a form longer than four fields — *Create Records*. The body scrolls between a fixed header and footer.

- Header 48px, padding 8×8×8×16, a 24px icon tile and the 15/24 600 title; no rule under it.
- Body padding 0×16×12, 16px between fields, labels 13/20 500 `text-secondary`, inputs 33px.
- Footer padding 12×16 with a top rule; a ghost *Back* (chevron-left) on the left when the form is step two of a ChoiceModal; Cancel + primary on the right.

---

<!-- component: FormValidation -->
# FormValidation
Form validation: required markers, an error under the field, a summary on submit that links to each field, a success state and a character counter.

**Anatomy:** Fields (label, input, help/error) · summary · counter · actions.

**States:** Pristine · invalid (red line + message) · valid (check) · submitted.

**Usage**
- Validate on blur once a field has a value, and on submit; never while the first value is being typed.
- Messages say how to fix it ("Add the full address, for example name@mail.com"), never "Invalid".
- Rules: `data-rules="required email phone max:N"`.

**Tokens:** `text-error-primary`, `bg-error-primary`, `border-brand-solid`. Behaviour lives in `components/bundle.js` (`AurelleOrbitRich`).

**Provenance:** Added to the Orbit set in the Maison Aurelle language; built only from Orbit tokens and parts.

---

<!-- component: Greeting -->
# Greeting
The empty-state hero of a new chat: the dotted UnifyApps spiral (70px, `palette-brand-500`), *Hello <i>Name</i>* in Spectral 36/44 with the name italic, and *How can I help you today?* in Spectral 17/20 `text-secondary`, centred above the Composer.

The agent variant replaces the orb with the agent's 72px avatar, sets the agent name large (48/60, Source Serif 4 on the live product — prefer Spectral for new work) and a two-line description in Geist 17/20 `text-tertiary`.

---

<!-- component: IconButton -->
# IconButton
A square or round icon-only control for the composer, message actions, headers and close buttons.

28×28 with 6px padding and a 16px icon at `text-tertiary`; hover fills `bg-tertiary`. `--round` (999px) is used in the composer (**+**, send). `--24` sits in message action rows with 14px icons. `--20` is the row "…" in the sidebar. `--float` (36px, white, `border-secondary`, `shadow-float`) is the scroll-to-bottom button over a thread. `.is-active` (bg-quaternary) marks a toggled panel, like the Outputs button.

Always give an `aria-label` and a tooltip (see Tooltip).

---

<!-- component: ImageGallery -->
# ImageGallery
A grid of images that opens a lightbox with counter, previous/next, zoom and a thumbnail strip.

**Anatomy:** Grid tiles · lightbox (bar, view, nav, thumbnails).

**States:** Grid · open · zoomed · keyboard (← → Esc).

**Usage**
- Every image has a name, shown in the bar and read by screen readers.
- The lightbox covers its section, not the window, so context stays visible.

**Tokens:** `bg-backdrop`, `radius-xl`. Behaviour lives in `components/bundle.js` (`AurelleOrbitRich`).

**Provenance:** Added to the Orbit set in the Maison Aurelle language; built only from Orbit tokens and parts.

---

<!-- component: InlineSuggestion -->
# InlineSuggestion
Aurelle's suggestion inside something a person is writing or editing: ghost text in a field, or tracked changes on a record. Nothing lands until a person accepts.

**Anatomy:** Ghost text (`text-quaternary`) after the caret · key hints · or a diff (removed: error tint, struck; added: champagne tint) with Discard · Edit · Accept.

**States:** Suggested · accepted (tint clears, tag becomes "Drafted by Aurelle") · edited · discarded · undo.

**Usage**
- Accept is the one primary in the bar; it is the person's action, so it stays navy.
- Never auto-apply changes to a client record.
- Keyboard: Tab accepts, Esc dismisses.

**Tokens:** `text-quaternary`, `bg-ai`, `border-ai`, `bg-error-primary`, `text-error-primary`.

**Provenance:** Added to the Orbit set as part of the AI identity (see the **AI identity** section). Built only from Orbit tokens and parts.

---

<!-- component: KeyValue -->
# KeyValue
Facts about one record as label/value pairs, in two columns (one in drawers).

**Anatomy:** Label (12/16 tertiary) · value (13/20 primary) · row hairline.

**States:** Static · editable on hover (pencil).

**Usage**
- Numbers and IDs in mono.

**Tokens:** `text-tertiary`, `text-primary`, `border-tertiary`, `shadow-card`.

**Provenance:** Added to the Orbit set in the Maison Aurelle language; built only from Orbit tokens and parts.

---

<!-- component: MapView -->
# MapView

**Prototypes use Leaflet — never the schematic map, never a hand-drawn SVG map, never another map library.**

Use `PocMap` from `assets/runtime/map.js` (Leaflet 1.9.4 + markercluster 1.5.3, bundled in `assets/runtime/vendor` and inlined by `scripts/build.py` when the app's root div has `data-uses-map="true"`). Views: Leaflet tile layers via `views: ['light','street','satellite','terrain','dark']` (first = default; more than one adds Leaflet's layer switcher). Where tiles are blocked (published Claude artifacts), bundled region shapes (Natural Earth world, US Census states) draw the basemap in DS colours. `shade()` colours regions by status.

**Anatomy:** basemap · pins (`site`, `hub` = brand solid; `alert` = error; `watch` = warning; `ok` = success) · count pins for clusters · routes (`plan` solid brand · `ai` dashed AI colour · `exception` dashed error) · zoom control top-right · legend bottom · tooltip on hover.

**Behaviour:** the map reacts to the selected item in the list or drawer (`select(id)` pans and enlarges the pin; draw its routes); `onPin` opens the drawer; `fit()` frames the pins; cluster when dense; no permanent labels (they collide).

**Placement:** map as the canvas; a floating list card on the left; legend bottom; zoom right; detail drawer from the right.

**Use only when** the user's first question is *where* and the things they act on move between places.

The original schematic preview (`preview.html`) is kept only as a record of the base DS; do not build from it.

---

<!-- component: Menu -->
# Menu
The dropdown surface behind **+**, row "…", selects and submenus: 240px white, `radius-md`, 4px vertical padding, `shadow-menu` (warm-tinted), no border.

Items are 32px, `radius-sm`, padding 6×6×6×8, 12/16 Geist 400 `text-primary`, 14px icon in `text-tertiary`, gap 8px; hover `bg-primary_hover`. A trailing chevron (12px) opens a submenu to the right; a trailing toggle or arrow-up-right (external) sits at the end. Disabled items drop to `text-quaternary` (*Enhance prompt* before typing). Group with 1px `border-tertiary` separators.

The composer **+** menu order is fixed: Add photos & files · Deep Research, Sources › · Skills ›, Connectors › · Enhance prompt.

---

<!-- component: Modal -->
# Modal
The Enterprise Chat dialog for one short task — create, rename, confirm. Measured on *Create New Project*.

- **Box:** 440px wide, white, `radius-3xl` (16px), `shadow-dialog`, over the `bg-backdrop` scrim (rgba(11,13,14,.25)) with `backdrop-filter: blur(8px)`.
- **Header:** 56px, padding 12×12×12×16. Title in **Spectral 20/26 500, −0.4px** (`modal-title`). Close is a 32px icon button, `radius-md`, 16px icon in `text-tertiary`.
- **Body:** padding 0×16×16, 14px between fields. Labels Geist 13/20 400 `text-tertiary`. Inputs 37px (`radius-md`, `border-tertiary`); textareas 95px. A focused field takes `shadow-focus` — a 2px sand ring (`focus-ring` #EFE8DC) — and its border deepens.
- **Footer:** right-aligned, 12px gap. *Cancel* is an outline button (white, `border-secondary`, `text-tertiary`); the primary stays **disabled** (`bg-disabled`, `text-disabled`) until required fields are filled.
- **Motion:** fade + scale from .95 over `duration-base` on `ease-out`; exit `duration-exit` on `ease-in`.

Escape, the close button and Cancel all dismiss. One primary action only.

---

<!-- component: ModelPicker -->
# ModelPicker
The composer's model menu: an inset search (`bg-secondary`, 32px) on top, one row per model with its provider mark, a check on the current model (row in `bg-primary_hover`), then a separator and an *Effort* row that opens a submenu showing the current level in `text-quaternary`.

Trigger: the `es-model` chip in the composer — model name 12/16 500 `text-primary` with the effort in `text-quaternary` (*Vertex Sonnet 4.6 Medium*); hover/open fills `bg-tertiary`.

---

<!-- component: OutputsPanel -->
# OutputsPanel
The floating panel that lists everything a conversation produced, toggled from the chat header: 320px white, `border-primary` hairline, `radius-xl`, `shadow-panel`.

Header: *Outputs* (13/20 500) + count badge + close. Each item: a 161px preview on `bg-secondary` inside a `border-secondary`/`radius-md` frame, then title (13/20) and meta (12/16 `text-tertiary`: *PDF · v1 · 3d ago*). Item hover `bg-primary_hover`.

---

<!-- component: PageHeader -->
# PageHeader
Page titles are set in Spectral — the editorial serif is the product's signature.

**Enterprise Chat pages** (Projects, Artifacts, Routines, Apps): Spectral 36/44 400, −0.72px, with an optional 15/24 `text-tertiary` subtitle and the primary action right-aligned; 60px top padding, 24px gap to content, 928px column. **Platform pages** (AI Solutions, record detail): Spectral 24/32 500, −2%, a count Badge inline, a 12/16 `text-secondary` subtitle, actions right.

---

<!-- component: PlatformModal -->
# PlatformModal
The Orbit platform's ruled dialog, used to edit a record from a list (*Edit Solution Details*). Same width as the ES modal but drawn differently: a header bar and a footer bar separated from the body by hairlines.

- **Box:** 440px, white, `radius-xl` (12px), almost flat (`shadow-modal-platform`) on the same blurred scrim.
- **Header:** padding 12×12×12×20, `border-tertiary` bottom rule; a 32px icon tile (`palette-brand-secondary-50`, `radius-sm`), title **Geist 15/24 600** (`pane-title`), 32px close.
- **Body:** padding 20, 16px between fields. Labels **Geist 13/20 500 `text-secondary`**, required marked with `*`. Inputs 33px, textarea 75px with a resize grip, a Select with chevron.
- **Footer:** padding 16×20, `border-tertiary` top rule, Cancel (outline) + primary (*Update*).

Use it on platform pages; use Modal on Enterprise Chat pages. Do not mix the two title styles on one surface.

---

<!-- component: PlatformRail -->
# PlatformRail
The Orbit platform's left rail (Solutions and builder pages): 56px on `bg-workspace` with a `border-tertiary` right hairline — light, unlike Enterprise Chat's green sidebar.

Logo mark at the top; 36px icon buttons (`radius-md`, 20px icons in `text-tertiary`) for Solutions, People, Objects, Automations, Workflows, Data, Apps; the active one fills `bg-quaternary` with `text-primary`. A spacer pushes Help, Layers, Settings, Notifications (with a red count pip) and Chat to the foot, then the 32px avatar.

---

<!-- component: ProductCard -->
# ProductCard
A style or SKU wherever it appears: image, Spectral name with material and colour, SKU in mono, price and availability.

**Anatomy:** Image (bg-secondary stage) · name · SKU · price · availability.

**States:** Rest · hover (lift) · selected · out of stock.

**Usage**
- Identical in every app that shows this product.

**Tokens:** `shadow-card`, `font-serif`, `font-mono`.

**Provenance:** Added to the Orbit set in the Maison Aurelle language; built only from Orbit tokens and parts.

---

<!-- component: ProductViewer -->
# ProductViewer
The product viewer: view thumbnails, a stage with zoom 100–400%, pan when zoomed, a 360° turn and colourway swatches.

**Anatomy:** Thumbnails · stage · control pill (zoom out/in, reset, 360°) · swatches · meta (name, SKU in mono).

**States:** Rest · zoomed (drag to pan) · turning (drag to rotate) · swatch selected (navy ring).

**Usage**
- Zoom: buttons, double-click, Ctrl/⌘ + scroll, or + / − / 0.
- Swap the illustration for photography or renders when supplied.

**Tokens:** `bg-secondary`, `shadow-card`, `border-brand-solid`. Behaviour lives in `components/bundle.js` (`AurelleOrbitRich`).

**Provenance:** Added to the Orbit set in the Maison Aurelle language; built only from Orbit tokens and parts.

---

<!-- component: ProfileHeader -->
# ProfileHeader
The header of a person or record: large avatar, Spectral name, status and owner line, up to two actions, then four facts.

**Anatomy:** Avatar · name (Spectral 24) · meta · actions · fact strip.

**States:** Static · loading (Skeleton).

**Usage**
- Four facts at most; the rest go in KeyValue.

**Tokens:** `page-title`, `shadow-card`, `font-serif`.

**Provenance:** Added to the Orbit set in the Maison Aurelle language; built only from Orbit tokens and parts.

---

<!-- component: Progress -->
# Progress
A 4px track (`border-tertiary`) with a `text-tertiary` fill and full radius, used in Usage settings rows.

Usage row layout: label (13/20 500) + helper (12/16 `text-tertiary`) on the left, bar in the middle, percentage (13/20 500, `text-success-primary` when under budget) over the amount (12/16) on the right. Rows are separated by `border-tertiary` hairlines.

---

<!-- component: ProjectCard -->
# ProjectCard
A folder tile on the Projects grid: `bg-project-card` (#FDFDFC), `border-tertiary` hairline, `radius-4xl` (20px), padding 16×20×18.

A 32px solid folder glyph in `palette-brand-600`, title in Spectral 15/24 600, meta row 12/16 `text-quaternary` with clock + *1d ago* • people + *Shared*. Hover lifts to white. Three columns, 16px gap.

---

<!-- component: RadioGroup -->
# RadioGroup
Choose exactly one of two to five options shown at once.

**Anatomy:** Circle · label · optional helper.

**States:** Off · on (navy, white dot) · hover · focus ring · disabled.

**Usage**
- More than five options: use Select.

**Tokens:** `bg-brand-solid`, `border-primary`, `shadow-focus`.

**Provenance:** Added to the Orbit set in the Maison Aurelle language; built only from Orbit tokens and parts.

---

<!-- component: Rating -->
# Rating
A score out of five, read-only on records or entered after an interaction.

**Anatomy:** Five stars · optional count.

**States:** Empty · hover preview · set · read-only.

**Usage**
- Stars are navy, never yellow.

**Tokens:** `text-brand-primary`, `border-primary`.

**Provenance:** Added to the Orbit set in the Maison Aurelle language; built only from Orbit tokens and parts.

---

<!-- component: RecordRow -->
# RecordRow
One person or record in a ranked list: avatar, Spectral name, status tag, the one reason to act, a figure and recency.

**Anatomy:** Avatar · name + reason · tag · figure (mono) + recency.

**States:** Rest · hover · selected (navy wash) · focus.

**Usage**
- The same row wherever this record appears, in every app.

**Tokens:** `record-name`, `bg-brand-tertiary`, `font-mono`, `shadow-card`.

**Provenance:** Added to the Orbit set in the Maison Aurelle language; built only from Orbit tokens and parts.

---

<!-- component: ReviewBeforeSend -->
# ReviewBeforeSend
The confirmation a person sees before Aurelle does anything that leaves the screen: sends a message, holds stock, books a slot, changes a record. Lists every action, shows the exact content, then offers Undo for 30 seconds.

**Anatomy:** Avatar · title · attribution tag · numbered list of what will happen · the exact message (editable) · disclosure · Cancel · Edit · one primary naming the actions.

**States:** Review · editing · sent (undo toast with countdown) · undone.

**Usage**
- Required for anything that reaches a client, moves stock or money, or changes a record someone else relies on.
- The primary names what happens ("Send and hold"), never "Confirm" or "Proceed".
- Every action listed, including side effects. No hidden steps.

**Tokens:** `bg-ai`, `border-ai`, `button-brand-primary-bg`, `button-neutral-primary-bg`, `shadow-card`.

**Provenance:** Added to the Orbit set as part of the AI identity (see the **AI identity** section). Built only from Orbit tokens and parts.

---

<!-- component: RowMenu -->
# RowMenu
Menus on platform pages are set one size larger than Enterprise Chat menus.

- **Row (kebab) menu:** 179px, padding 4×0, white, `radius-md`, `shadow-menu`. Items 32px, `radius-sm`, padding 6×8, **Geist 13/20 400**, 16px icon, hover `bg-primary_hover`. Destructive items (*Delete*) are `text-error-primary` with a matching icon and come last.
- **Rail flyout:** hovering a rail icon opens a 190px section menu on `bg-workspace` (`border-secondary`, `radius-xl`, `shadow-panel`, padding 16×8×12): a 10/12 caps header (*ENTERPRISE RESOURCES*) and 28px links (13/20 `text-tertiary`).
- **Platform tooltip:** #1C1C1C, 28px, 12/16 400 white, `radius-sm`, `shadow-tooltip` — e.g. *Edit Field*.

---

<!-- component: SegmentedControl -->
# SegmentedControl
A compact view switcher: a `bg-tertiary` track with a `border-secondary` hairline and `radius-md`, 3×4px inset; the active segment is white with `shadow-xs` and `radius-xs`.

Labels 12/16 — the active one 500 `text-primary`, the rest 400 `text-tertiary`. Used for *All · Yours · Shared with you* on Artifacts. Keep it to two–four options.

---

<!-- component: Select -->
# Select
A field-shaped trigger that opens a Menu: value on the left, a 14px chevron in `text-quaternary` on the right.

Two forms: the boxed select (28px, white, `border-tertiary`, `radius-md`) used for *App language*, and the underline select (`border-primary` bottom hairline only) used inline in detail panels for *Select tags*.

---

<!-- component: SelectableTable -->
# SelectableTable
The platform table with row selection and boolean columns, inside a **TableCard** — measured on an object's *Edit Schema*.

- **TableCard:** white, `border-secondary`, `radius-xl`. Header padding 12 with a 32px `bg-secondary` tile, title **Spectral 17/20 500, −2%** (`card-header`) + count badge, a 12/16 description, and on the right a search icon button and a small neutral-solid button (*Add Fields ▾*, `button-neutral-primary-bg` #2F2E2D).
- **Selection column:** 18px checkboxes (`radius-xs`, `border-primary`; checked fills `bg-brand-solid` with a white tick), header checkbox selects all.
- **Field cell:** a 20px type tile (`bg-success-primary`, `text-success-primary`, a glyph per type) + name in Geist 13/20 `text-primary`, required marked `*`.
- **Boolean columns** (Search · Sort · Filter · Optional) centred, each a 16px indicator: on = filled `bg-success-secondary` with a green tick, off = dashed `border-primary` ring.
- **Row hover** fills `bg-primary_hover` and reveals inline Edit and Delete icon buttons at the end of the name cell; Edit opens the Drawer.

---

<!-- component: SettingsDialog -->
# SettingsDialog
The large two-pane modal for Settings: ~960px, `radius-xl`, `shadow-dialog`, over the blurred backdrop.

Left pane on `bg-workspace`: a 12/16 500 `text-quaternary` header (*Settings*) then 36px nav items (13/20 500 `text-secondary`, 16px icon); the active item is `#112D061A` (brand at 10%) with 600 brand-tertiary text. Right pane is white: a 15/24 500 section title, then **form rows** — label 13/20 `text-secondary` on the left, control right-aligned — separated by `border-tertiary` dividers. Close (28px) top-right.

Tabs: General, Usage, Memory, Connectors, Skills, Get App & Extension.

---

<!-- component: SidePane -->
# SidePane
A docked pane that **pushes** the conversation narrower instead of covering it — the Enterprise Chat *Comments* pane. It is part of the layout, not an overlay.

- 400px (`size-side-pane`), `bg-workspace`, a `border-secondary` left hairline.
- Header 56px, padding 0×12×0×16, bottom rule: title **Geist 15/24 600** with a 12/16 member switcher under it (*1 Member ▾*), close on the right.
- Body padding 20×12×0. Empty state centred: a line icon, 15/24 600 title (*No comments yet*), 13/20 `text-tertiary` helper.
- Footer: a 52px pill input (white, `border-secondary`, `radius-full`) with a leading **+** and *Add Comment* placeholder.

Only one side pane at a time; opening the artifact viewer replaces it.

---

<!-- component: Sidebar -->
# Sidebar
Enterprise Chat's primary navigation, in the deep forest green of the interface theme (`bg-brand-solid` #0C2011), 280px wide, collapsing to a 56px icon rail.

Top: logo (dotted spiral + *UnifyApps* wordmark, ink `logo-ink`) and a Chat/Agents mode switch (white-10% track). Then a search field (32px, white 10%), *New Chat* (selected style), and the core destinations — Apps, Projects, Artifacts, Routines — as 32px rows (13/20, 14px icon, `radius-md`): rest white 70%, hover `bg-navigation-hover`, selected `bg-navigation-selected` with white text.

Collapsible sections — **Agents**, **Routines**, **Recents** — have 12/16 500 headers at white 50% with a chevron and an optional open-all arrow. Agents show a 20px avatar; recents show a white unread dot and, on hover, a "…" row menu. Footer (52px, top hairline `border-navigation_10`): user avatar + name with chevron (opens UserMenu) and a bell.

---

<!-- component: SignalCard -->
# SignalCard
An exception that needs a person: severity icon, the fact in one Spectral line, the evidence in one line (IDs in mono), one action.

**Anatomy:** Severity tile · title · evidence · action.

**States:** Error · warning · resolved (muted).

**Usage**
- One signal per card; group by severity.

**Tokens:** `bg-error-primary`, `bg-warning-primary`, `shadow-card`.

**Provenance:** Added to the Orbit set in the Maison Aurelle language; built only from Orbit tokens and parts.

---

<!-- component: Skeleton -->
# Skeleton
Placeholders while data loads, and the champagne "AI is working" state.

**Anatomy:** Shimmer bars sized like the content · three pulsing champagne dots with a progress line.

**States:** Loading · AI working · reduced motion (static, no shimmer).

**Usage**
- Skeletons match the final layout so nothing jumps.
- AI state names what it is doing, in a short line.

**Tokens:** `bg-tertiary`, `icon-ai`, `text-ai`.

**Provenance:** Added to the Orbit set in the Maison Aurelle language; built only from Orbit tokens and parts.

---

<!-- component: Slider -->
# Slider
Set a value or a range by dragging.

**Anatomy:** Track · fill · thumb(s) · label and value.

**States:** Rest · hover · dragging · focus · disabled.

**Usage**
- Always show the value in text beside the label.

**Tokens:** `bg-brand-solid`, `bg-tertiary`, `shadow-xs`.

**Provenance:** Added to the Orbit set in the Maison Aurelle language; built only from Orbit tokens and parts.

---

<!-- component: SlopCheck -->
# SlopCheck
Measures the AI-slop rules (see the **AI slop** section) on any rendered screen and lists what fails.

**Use:** `AurelleOrbit.slopCheck(document.body)` returns `{ fails, warns, issues, stats }`; `AurelleOrbit.slopCheck.render(root, target)` writes the report into an element. Mark anything to skip with `data-slop-ignore`.

**What it measures**
- **V1:** number of text sizes, and any size off the scale (36 · 24 · 15 · 13 · 12 · 11 · 10).
- **V2:** sans weights beyond 400/500.
- **V3:** tags in more than one height or family, tags taller than the smallest button, sentences in tags.
- **V4:** more than one primary button.
- **V5:** champagne used outside AI output.
- **V6:** card borders and left-border stripes.
- **V8:** gradients outside their named places.
- **V7, C1:** emoji, exclamation marks and the banned words and phrases.

**What it cannot measure** (check by eye): whether the copy uses the client's own words, whether numbers agree across screens and carry a period and scope, and whether the screen could belong to another client.

**A screen ships with 0 fails.** A warning needs a reason in the hand-over.

**Provenance:** Added in the Maison Aurelle language.

---

<!-- component: StandardTable -->
# StandardTable
The core platform list table — AI Solutions, Objects, Knowledge — the one to reach for whenever a page lists records.

- **Header row:** `bg-secondary`, Geist **10/12 600, letter-spacing 1px, uppercase**, `text-secondary`, padding 16×12 (37px).
- **Rows:** 48px, white, Geist 13/20 `text-secondary`, padding 16×12, `border-tertiary` dividers; hover `bg-primary_hover`; selected `bg-brand-secondary`.
- **First column is the record:** name in **Spectral 15/24 500** `text-primary`. Long text cells (descriptions) truncate with an ellipsis.
- **Typed cells:** Status glyph + label, AssetChips, tag chips (24px, `radius-sm`, 12/16 400; coloured tags such as *SAGICOR* on `bg-error-primary` / #7A1710, overflow as a neutral *+1*), team chips (users icon + *2 Teams*), owner (20px grey avatar + name), relative time or full timestamp, `-` for empty.
- **Actions column:** a 40px kebab column **sticky to the right edge** with a 1px `shadow-sticky-col` on its left, so actions stay reachable while the table scrolls sideways. The kebab opens a RowMenu.
- Sits under a Toolbar; the table itself has no outer border on list pages, and sits in a TableCard on record pages.

---

<!-- component: StatCard -->
# StatCard
One metric: label, Spectral figure, delta and a sparkline.

**Anatomy:** Label · value (Spectral 28) · delta · sparkline.

**States:** Up good (success) · up bad (error) · neutral · loading.

**Usage**
- Four in a row at most.
- Say what "good" means in the delta colour, not the arrow.

**Tokens:** `shadow-card`, `text-success-primary`, `text-error-primary`, `palette-brand-300`.

**Provenance:** Added to the Orbit set in the Maison Aurelle language; built only from Orbit tokens and parts.

---

<!-- component: Status -->
# Status
A 12px glyph plus a 13/16 label for record lifecycle.

*Active* / *Built* — a filled `palette-success-400` disc with a white check. *Error* — `palette-error-500` disc, label in `text-error-primary`. *Building* — a half-filled `palette-warning-600` ring. *Planning* — a dashed `text-quaternary` ring. *Built · not published* in detail panels uses a 6px success dot.

Status is never colour alone: the glyph shape changes too.

---

<!-- component: Stepper -->
# Stepper
A process split into numbered stages: done stages check, the current one is navy, later ones are grey; a slipping date shows in warning.

**Anatomy:** Number/check · title · date line · connector.

**States:** Done · current · upcoming · slipping (warning) · error.

**Usage**
- Three to seven stages.

**Tokens:** `bg-brand-solid`, `bg-brand-tertiary`, `text-warning-primary`.

**Provenance:** Added to the Orbit set in the Maison Aurelle language; built only from Orbit tokens and parts.

---

<!-- component: SuggestionCard -->
# SuggestionCard
The AI’s suggestion as the one tinted card: champagne eyebrow, one Spectral sentence, two to four reasons with facts, the records it read, then actions a person presses.

**Anatomy:** Eyebrow · title (Spectral 17) · reasons · sources line · actions.

**States:** Rest · accepted · dismissed · AI working (Skeleton).

**Usage**
- The AI never sends or transfers on its own.
- Champagne only for AI.

**Tokens:** `bg-ai`, `text-ai`, `icon-ai`, `shadow-card`.

**Provenance:** Added to the Orbit set in the Maison Aurelle language; built only from Orbit tokens and parts.

---

<!-- component: Tabs -->
# Tabs
Page-level tabs for a record (solution detail: Overview, Plans, Insights, Versions, Settings).

Each tab is a 28px pill with `radius-sm`, 12/16 Geist 500. Inactive tabs sit on `bg-tertiary` in `text-tertiary`; the active tab turns white with a `border-secondary` hairline and `text-secondary`. Gap 8px. Do not underline.

---

<!-- component: Tag -->
# Tag
A 24px label with `radius-sm`, padding 4×8×4×6, 12/16 Geist 500 and an optional 12px leading icon.

Default is brand-soft: `palette-brand-25` ground, `text-brand-secondary` ink (*Admin* author tag). `--neutral` uses `bg-tertiary`; `--error` uses `bg-error-primary` with `text-error-primary` for risk flags such as *No contact 60+ days*.

---

<!-- component: TextField -->
# TextField
Single-line inputs in five shapes, each tied to where it lives.

- **Default** (28px, white, `border-tertiary`, `radius-md`, 13/20) — settings values such as *Full Name*.
- **Inset** (32px, `bg-secondary`, no border, 13/16) — search inside menus (model picker, skills).
- **Page search** (57px, white, `border-tertiary`, `radius-3xl`, 16/24, 20px icon) — *Search for any project*.
- **Pill search** (41px, `radius-full`, 14/16) — *Search apps…*.
- **Toolbar search** — a `--toolbar` sized field at 28px for tables (*Search solutions*).

Placeholder `text-placeholder`. **Focus** deepens the hairline to `border-primary` and adds `shadow-focus` — a 2px sand ring (`focus-ring` #EFE8DC) over a faint 1px drop; never a blue outline; error swaps it for `border-error` with a 12px helper in `text-error-primary`.

---

<!-- component: Textarea -->
# Textarea
Multi-line input for instructions and long values: white, `border-tertiary`, `radius-xl` (12px), 13px text on 16–20px leading, minimum height 85px.

Pair with a label (13/20 `text-secondary`) and a helper line (12/16 `text-quaternary`) above, as in *Instructions for Unify*. Placeholder lines may carry an example in `text-placeholder`.

---

<!-- component: ThinkingSteps -->
# ThinkingSteps
The collapsible reasoning trace above a reply. Collapsed: *Thought for 31s* (14/20 `text-tertiary`) with a 12px caret. Expanded: a card on `bg-thinking` (white 60%) with a `border-secondary` hairline and `radius-xl`, one 36px row per step (14/20 `text-tertiary`, padding 0×12, hairline between rows), each with its own caret to expand detail, ending in a *Done* row with a success check.

Step labels are short present-progressive or result sentences in the agent's voice — *Planning document creation…*, *The final PDF is ready…*.

---

<!-- component: TimeSlots -->
# TimeSlots
Day chips and time slots for booking. Taken slots are struck through and disabled, never hidden.

**Anatomy:** Day chips (weekday + date) · slot grid (mono times).

**States:** Available · selected (navy) · taken (struck, disabled) · focus.

**Usage**
- Show the chosen slot in words beside the primary action.

**Tokens:** `bg-brand-solid`, `border-secondary`, `font-mono`. Behaviour lives in `components/bundle.js` (`AurelleOrbitRich`).

**Provenance:** Added to the Orbit set in the Maison Aurelle language; built only from Orbit tokens and parts.

---

<!-- component: Timeline -->
# Timeline
Activity on a record across channels, newest first. AI events carry the champagne mark.

**Anatomy:** Icon node · connector · title · timestamp (mono).

**States:** Static · expandable item.

**Usage**
- Group by day after ten items.

**Tokens:** `border-secondary`, `icon-ai`, `font-mono`.

**Provenance:** Added to the Orbit set in the Maison Aurelle language; built only from Orbit tokens and parts.

---

<!-- component: Toast -->
# Toast
Solid confirmation bars bottom-centre: `toast-success` (#087443) or `toast-error` (#B42318), `radius-md`, 8px padding, 20px icon, 13/20 600 title in #FAF9F5, a 24px close.

One sentence. Auto-dismiss success after 4s; keep errors until closed.

---

<!-- component: Toggle -->
# Toggle
The on/off switch: a 20×12 pill, `bg-brand-solid` when on with a white 8px thumb carrying `shadow-xs`; off uses `bg-quaternary_hover`.

Used right-aligned in menu rows (Sources: Gmail, Google Calendar…) and in settings rows (*Generate memory from chats*, at the `--md` 32×18 size). Click anywhere on the row to flip it; announce with `role="switch"` and `aria-checked`.

---

<!-- component: Toolbar -->
# Toolbar
The filter strip above a table or grid: a row of 28px `--toolbar` Buttons — saved view (*Main*), refresh, Owner, Tags, Filter, Sort, hidden-columns (active state) — with a vertical hairline between the view switcher and the filters, and a 28px search field right-aligned.

On Enterprise Chat pages the same strip is lighter: a SegmentedControl left; search, a filter button and a sort button right.

---

<!-- component: Tooltip -->
# Tooltip
A near-black label (`bg-tooltip` #151414, white 11/16 500, `radius-sm`, 24px tall) shown on hover after ~400ms below icon buttons — *Add files and tools*.

One short phrase, sentence case, no full stop. Every icon-only button gets one. On platform pages the tooltip is #1C1C1C (`bg-tooltip-platform`), 28px, 12/16 400, with `shadow-tooltip`.

---

<!-- component: TransferCard -->
# TransferCard
A suggested move from a location with too much stock to one that will sell at full price, with the value it protects.

**Anatomy:** From node · arrow + quantity · to node · gain · AI label · action.

**States:** Suggested · requested · in transit · done.

**Usage**
- The person presses Request; nothing moves on its own.

**Tokens:** `shadow-card`, `text-error-primary`, `text-success-primary`, `text-ai`.

**Provenance:** Added to the Orbit set in the Maison Aurelle language; built only from Orbit tokens and parts.

---

<!-- component: TypeSpecimen -->
# TypeSpecimen
Every text style on the surface, set in the real fonts, with where it is used. The full rules are in the **Fonts** section of the brand book.

Three families do all the work — **Geist** (UI), **Spectral** (anything with a name or a voice), **JetBrains Mono** (type labels, the AI chip) — plus **Source Serif 4** on the agent landing title only.

---

<!-- component: UserMenu -->
# UserMenu
The account menu that rises from the sidebar footer, drawn in the sidebar's own colour: `bg-brand-medium` (#112D06), a white-20% hairline, `radius-lg` (10px), `shadow-user-menu`.

Header row shows the user name (12/16 white 70%); items are 32px, 12/16 500 white with 16px white icons, gap 12px, hover `bg-navigation-hover`. Items: Settings, Log Out.

---

<!-- component: UserMessage -->
# UserMessage
The user's turn, right-aligned in a `bg-tertiary` bubble: `radius-xl` (12px), padding 12×16, 15/24 Geist, max 646px.

Long prompts clamp with a fade and a *Show More* link (12/16 500 `text-quaternary`). On hover a meta row appears under the bubble: date (12/16 `text-quaternary`) plus 24px copy and edit icon buttons.

---

<!-- component: VariantSelector -->
# VariantSelector
Size buttons in mono and colour swatches; sold-out variants are struck through and disabled, never hidden, so the full run is visible.

**Anatomy:** Label · size buttons · swatches.

**States:** Available · selected (navy) · sold out (struck, disabled) · focus.

**Usage**
- Always show the selected variant in words near the price.

**Tokens:** `bg-brand-solid`, `border-secondary`, `font-mono`. Behaviour lives in `components/bundle.js` (`AurelleOrbitRich`).

**Provenance:** Added to the Orbit set in the Maison Aurelle language; built only from Orbit tokens and parts.

---

<!-- component: Viewer3D -->
# Viewer3D
A true 3D product view built from CSS faces: drag to orbit, zoom, auto-rotate, change colourway. No library.

**Anatomy:** Scene · floor shadow · control pill · hint · swatches.

**States:** Auto-rotating · grabbed (rotation stops) · zoomed 60–200%.

**Usage**
- For production, render a GLB in a WebGL viewer and keep this control pill and hint.

**Tokens:** `bg-secondary`, `shadow-card`. Behaviour lives in `components/bundle.js` (`AurelleOrbitRich`).

**Provenance:** Added to the Orbit set in the Maison Aurelle language; built only from Orbit tokens and parts.


# ConversationBubble
A two-sided thread for a record's conversations (email, Slack, partner portals): the other party's messages on the left on white, ours on the right in the brand tint; an agent acting for us is on the right in the AI tint with an Agent tag.

**Anatomy:** Day divider · avatar (32) · meta (name · time · channel or Agent tag) · bubble (13/20, 16 radius, tail corner 4) · attachments as Tags.

**States:** In · out · out by agent · with attachments.

**Usage**
- Use for any conversation with people; AssistantMessage / UserMessage stay for the assistant chat.
- Ours = the signed-in person, their team and their agents. Everyone else is "in".
- Max width 76% so the sides read at a glance; the composer sits under the thread.

**Tokens:** `bg-primary`, `bg-brand-secondary`, `bg-ai`, `shadow-card`, `text-tertiary`.

**Provenance:** Added Dec 2026 (Multiplier Mobility Desk) from Orbit tokens only.
