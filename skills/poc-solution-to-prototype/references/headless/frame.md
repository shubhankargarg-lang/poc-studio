# The shared app frame

Every archetype is built on this frame, unchanged. It is the nav library already designed and approved - do not
re-describe navigation from scratch. Use `assets/AppFrame.tsx` and `assets/frame.css`; this file explains them.
An archetype file names only what it changes (rail width, dark rail, icon rail).

## Elevation and motion (global)

```
--e1  0 1px 2px rgba(16,18,22,.05)
--e2  0 2px 6px -2px rgba(16,18,22,.09), 0 1px 2px rgba(16,18,22,.04)
--e3  0 14px 34px -14px rgba(16,18,22,.20), 0 2px 6px -2px rgba(16,18,22,.06)
--ease cubic-bezier(.22,1,.36,1)
```
Transitions 120-180ms on colour/background, 200-280ms on size/position. Nothing bounces. Respect
`prefers-reduced-motion`.

## Shell - inset by default

`AppFrame` renders `shell="inset"` unless told otherwise: the rail has no border and IS the app background, and
the content sits in a raised panel inset 8px (radius 12, `0 0 0 .5px` ring + a soft two-layer shadow). This one
move is most of the difference between a flat generated screen and Linear / Notion / Mercury. Use
`shell="flat"` for dark consoles, map-first apps and full-bleed reading surfaces. For a commerce-style app with a
dark top bar (`data-style="chrome"`), put the bar above the frame and keep the inset panel below it.

## Chrome budget - scale chrome to the app

- 1-3 destinations: **no rail**. One 50px top bar, the destinations as text links in it (13.5, `--ink2`,
  active `--ink` with weight 500).
- 4-7 destinations: the 224 labelled rail.
- 8+: the rail with group labels.
- Never a rail AND a row of tabs for the same destinations. Tabs are for views of ONE object.

## Rail (labelled)

- 224 wide, padding 0 10, background `--rail`, border-right 0.5px `--rail-line`.
- **Brand row** 50 tall: a 28px drawn-glyph mark (radius 8), the product name 14/500, a 16px chevron pushed
  right if there is a workspace switcher. **The collapse control lives on the mark**: hovering the brand row
  cross-fades the glyph into a sidebar-toggle glyph; clicking collapses the rail to 56. Never a separate
  collapse button, never no collapse at all.
- **Group label** 24 tall, 11/400, letter-spacing .07em, uppercase, `--rail-fg3`, margin-top 12.
- **Item** 32 tall, radius 7, padding 0 10, gap 10, icon 16 at stroke 1.55, label 13.5/400 `--rail-fg2`,
  optional count right in 12 `--rail-fg3` tabular. Items stack with 1px gaps.
  - hover: `--rail-hover` background, label `--rail-fg`
  - active (pressed): `--rail-press`, scale .985
  - focus-visible: 3px `--ring`
  - **selected**: background `--sel`, shadow `--sel-sh`, weight 500, icon + label `--rail-fg`.
    Light rail: `--sel` #FFFFFF with `--e1` + `0 0 0 .5px rgba(16,18,22,.06)` - a lifted white chip.
    Dark rail: `--sel` an 11-13% white wash, no shadow.
    Never an accent fill, never a pale accent tint, never a bar beside it.
- **Footer** 50 tall, border-top 0.5px `--rail-line`, 24px round initials avatar then the name at 13.

## Icon rail (variant)

52 wide, items 34 square radius 9, icon 17 at stroke 1.5. Selected is the same neutral wash/chip. Use an icon
rail OR a labelled rail. Add a second light panel (240-260) beside the icon rail only when the app has two
tiers (e.g. inbox folders, channels).

## Top bar

50 tall, padding 0 18, border-bottom 0.5px `--line`, title 15/500 `--ink`, optional breadcrumb before it at
13.5 `--ink3` with a `/` separator, then a spacer, then controls (ghost buttons, then the one primary).

## Toolbar (under the top bar, for list/table screens)

44 tall, padding 0 14, border-bottom 0.5px `--line`. View switch (segmented) left, then filter triggers, then the
count at the right in 12.5 `--ink3` tabular. No filled panel behind any of it.

## Content area

Background `--canvas`. Page padding 24 (list screens: 0 - the table runs edge to edge with 18-20 cell inset).
Max width only for reading surfaces (documents 720, settings 760, overview pages 1200). Tables never get a
max-width.

## Detail views

Opening a record from a list or board opens a **side sheet** (400-440 wide, from the right, 0.5px left border,
`--e3`, no dimming overlay) when the user will go back to the list; a full page when the record is the work
(a document, a ticket thread). A modal is only for a short, blocking decision.
