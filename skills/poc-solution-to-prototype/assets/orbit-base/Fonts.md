> **Since skill 1.8.0 these fonts are replaced** by the craft pair in `assets/craft/fonts/`: Figtree (all text) and Azeret Mono Light 300 (ids only), and icons by Lucide line icons (`assets/craft/icons.js`). See `references/craft.md`. Kept for reference.

# Fonts

Orbit's font usage, read off the live product on 23 Nov 2026 with `document.fonts` and a census of every visible text node, on Enterprise Chat and on the Orbit platform pages (Solutions, Objects).

## The three families, and the icon face

| Family | Role | Weights the product loads | Where you see it |
|---|---|---|---|
| **Geist** | Interface | Variable 100–900 (uses 400, 500, 600) | Every control, label, cell, message, menu, button, drawer and pane title |
| **Spectral** | Voice and names | Static 300, 400, 500, 600, 700 + italics | Greeting, ES page titles, platform page titles, ES modal titles, table-card titles, record names, project-card titles, cost figure, Ask Aurelle greeting |
| **JetBrains Mono** | Labels | Variable 100–800 (uses 400, 500) | Artifact type labels (*DOCUMENT*, *PDF*), the *✦ Ask Aurelle* chip, code |
| **Material Symbols Outlined** | Icons | Static 300 with a FILL axis | Every icon: outlined at rest, filled for the selected nav item |

**Not used:** Inter, DM Sans, Figtree, Lato, Manrope, Poppins, Roboto and the rest of the families the platform registers for its app builder. They are available to apps built on UnifyApps but no visible text on Enterprise Chat or the platform pages renders in them. **Geist Mono is not used either** — the mono face is JetBrains Mono. (The earlier *Sirion on UnifyApps* system listed Geist Mono and an Inter fallback; both are wrong and this system corrects them.)

## How the product loads them

- **Self-hosted**, not Google Fonts: Next.js `next/font` serves hashed `.woff2` files from the app's own `/media/` path.
- `font-display: swap` on every face.
- Subsets split by `unicode-range`: latin, latin-ext, cyrillic, cyrillic-ext, vietnamese (and greek for JetBrains Mono).
- **Fallback stacks** (exactly as computed):
  - Geist → `Geist, "IBM Plex Sans Arabic", "Noto Sans Bengali", -apple-system, system-ui, "Segoe UI", Roboto, Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji"`
  - Spectral → `Spectral, "IBM Plex Sans Arabic", "Noto Sans Bengali", …` (the same multilingual chain, ending in serif)
  - JetBrains Mono → `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, …`

This system ships the **latin** files in `fonts/` (Geist variable, Spectral 300–700 and 400/500 italic, JetBrains Mono variable — all SIL Open Font License — and Material Symbols Outlined 300, Apache 2.0), so previews and prototypes render correctly offline. For a production build, use the same families from npm: `geist`, `@fontsource/spectral`, `@fontsource-variable/jetbrains-mono`, `@material-symbols/font-300`.

> Verification trap: a headless browser that cannot reach a font host silently falls back (Times for Spectral). Embed the files, as here, before you judge a screenshot.

## Who gets which face — the rule

1. **If it has a name, Spectral.** Pages, records, projects, modals on Enterprise Chat, table-card titles. Set it at weight 400 for display sizes (36), 500 for 15–24, 600 only for project-card titles.
2. **If you operate it, Geist.** Buttons (500), labels (400–500), values (400), menus, tables, forms, drawers, panes.
3. **If it is a machine label, JetBrains Mono.** File types, the AI entry chip, IDs, code — uppercase where it is a type.
4. **One italic word** is allowed: the user's name in the greeting (*Hello **Élise***). Nowhere else.

**Platform vs Enterprise Chat titles.** The two surfaces title their overlays differently, and both are correct for their surface:

| Overlay | Enterprise Chat | Platform |
|---|---|---|
| Modal title | Spectral 20/26 500, −0.4px | Geist 15/24 600 |
| Pane / drawer title | Geist 15/24 600 (Comments) | Geist 15/24 600 (Edit Field) |
| Menu item | Geist 12/16 400 | Geist 13/20 400 |
| Field label | Geist 13/20 400, `text-tertiary` | Geist 13/20 500, `text-secondary` |

Don't mix the two styles on one surface.

## The full scale

| Style | Face · size/leading · weight · tracking | Use |
|---|---|---|
| greeting | Spectral 36/44 400 −0.72px | *Hello Élise*, ES page titles, Ask Aurelle greeting (champagne) |
| agent-hero | Spectral 48/60 300 −1.92px | Agent landing title (Orbit uses Source Serif 4 here; retired) |
| page-title | Spectral 24/32 500 −2% | Platform page titles |
| modal-title | Spectral 20/26 500 −0.4px | ES modals |
| card-header | Spectral 17/20 500 −2% | Table-card titles |
| greeting-sub | Spectral 17/20 400 | Under the greeting (17/28 under the Ask Aurelle greeting) |
| record-name | Spectral 15/24 500 | Names in tables |
| card-title | Spectral 15/24 600 | Project cards |
| cost | Spectral 14/18 400 | Cost chip |
| drawer-section | Geist 17/20 600 | Section heads inside drawers |
| pane-title | Geist 15/24 600 | Platform modals, drawers, side panes |
| message | Geist 15/24 400 | Chat bodies, subtitles |
| section-title | Geist 15/24 500 | Settings section titles |
| thinking | Geist 14/20 400 | Thinking toggle and steps |
| body / body-strong | Geist 13/20 400 / 500 | Default UI text / buttons, titles in cards |
| field-label | Geist 13/20 500 | Platform form labels |
| label / caption | Geist 12/16 500 / 400 | Small buttons, sidebar headers / meta |
| micro | Geist 11/14 500 | Segments, counts |
| th-es / th-platform | Geist 11/14 500 ls 1.1 / 10/12 600 ls 1, uppercase | Table headers |
| type-label | JetBrains Mono 10/12 400, uppercase | Artifact type |
| ai-badge | JetBrains Mono 11/16 500 | *✦ Ask Aurelle* |
