# 12. FOLIO - reading and writing documents: wiki, knowledge base, policies, SOPs, notes, specs
`<html data-archetype="folio">` · surface: **clean, editorial** · fonts: `bun add @fontsource-variable/inter @fontsource-variable/newsreader`
References: Notion, Outline, Craft, Stripe docs. Studied for: page tree, reading measure, inline editing.

**Signature move.** The page is a printed page. A 680 measure, a serif title and serif headings (Newsreader),
generous leading, and zero chrome inside the column - no cards, no boxes around paragraphs, no toolbars until
text is selected. Second move: the editor and the reader are the same view; the page is editable in place and
the controls appear only on hover/selection.

Fonts: Newsreader (`--font-display`) for titles and h1-h3 · Inter for body, UI and the tree. Accent oxblood
`#9B4A32` for links, the primary button and the caret. Highlight `--mark`.

## Layout
The shared 248 rail on `--rail` (search trigger "Search  ⌘K" as a 30 `--canvas` row at the top; Favourites
group; then the page tree; footer with "New page"). Top bar 46 with the breadcrumb (13 `--ink3`), the last
edited line ("Edited 2h ago by Priya" 12.5 `--ink3`), Share ghost, and a "..." icon. Then the page column
centred, max 680, padding 56 top. An optional 220 "On this page" outline floats in the right margin at widths
over 1360 - text links 12.5 `--ink3`, the current section `--ink`. No right panel otherwise.

## Components, exact
- **PAGE TREE**: rows 28, radius 6, indent 14 per level, a 14px disclosure chevron (visible on hover / when
  open), a 16px page icon (lucide file-text, or a single emoji only if the USER set one), title 13.5. Selected
  = shared white chip. Hover shows "+" and "..." 20px icon buttons at the right.
- **PAGE HEADER**: optional cover is NOT used by default. Title Newsreader 38/1.15 weight 500, -0.015em,
  `--ink`. Under it a property row of quiet 13 `--ink3` items (owner avatar + name, status dot + word, updated).
- **BODY**: Inter 15.5/1.7 `--ink2`, paragraph gap 14. H1 Newsreader 28/500 margin 36 0 10; H2 22/500 margin 28 0
  8; H3 Inter 16/500. Lists with 22 indent and a 5px `--ink3` dot. Links `--accent` with a 1px underline at 35%
  opacity, full on hover. Blockquote: Newsreader italic 18 `--ink2`, 24 indent, NO left bar.
- **CALLOUT**: `--sunken` block radius 10 padding 14 16, a 16 line icon `--ink3`, text 14.5 `--ink`. Never a
  coloured left edge, never a tinted info-blue fill.
- **CODE**: `--sunken` radius 8, mono 13, padding 14, copy icon on hover.
- **TABLE IN A DOC**: the shared table at 14 without the 20 inset, header 12.5 `--ink3`.
- **SELECTION TOOLBAR**: a floating 34 tall popover (shared popover values) with 28 icon buttons: Turn into,
  Link, Code, Highlight, Comment. No bold button - emphasis in FOLIO is italic or a highlight.
- **SLASH MENU**: shared menu, 300 wide, rows 36 with a 16 line icon `--ink3` + name 13 + hint 12 `--ink3` right. No icon tiles.
- **COMMENTS**: highlighted text uses `--mark`; the thread opens as a 300 popover anchored in the margin.
- **SEARCH (⌘K)**: centred 600 palette, radius 14, input 48 tall 16px borderless, results as 40 rows with
  page title 13.5 + path 12 `--ink3`, matching text highlighted with `--mark`.

## Never
Bold body text · cards around sections · a permanent formatting toolbar · a coloured left bar on quotes or
callouts · line length over 720 · a dashboard as the home page (home is "Recently viewed" as a list).
