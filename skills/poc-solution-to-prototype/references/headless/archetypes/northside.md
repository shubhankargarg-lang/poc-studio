# 7. NORTHSIDE - regulated records: patients, claims, cases, compliance, HR records, policies
`<html data-archetype="northside">` · surface: **clean, legible** · fonts: `bun add @fontsource/ibm-plex-sans @fontsource/ibm-plex-mono` (import weights 400 and 500 only)

**Signature move.** Legibility before density. Nothing on the screen is smaller than 12, line height is
generous, and a row is 52 tall rather than 40 - someone reading between tasks cannot squint. Second move:
urgency is carried by sort order and a dot, never by a coloured row.

Fonts: IBM Plex Sans for everything · IBM Plex Mono for MRNs, claim numbers, times, doses, identifiers.
Accent `#2563A8`. Semantic: stable `#2E8B64`, watch `#B07A17`, urgent `#C04A43`. Radius 11. Body 13.5/1.55.

## Layout
The shared 224 rail, top bar 52, content max 1200 centred, page padding 28.

## Components, exact
- **QUEUE**: header 36 at 12 `--ink3`. Rows 52, 0.5px rules. 28px initials avatar on `--sunken`, name 14 `--ink`
  with age/ID beneath at 12 mono `--ink3`, reason 13.5, owner 13 `--ink3`, time right mono 13, status dot + word.
- **RECORD HEADER**: name 20/500, beneath it ONE row of label-over-value pairs (12 `--ink3` over 13.5 `--ink`)
  separated by 28 of space. No cards, no tiles.
- **VITALS / KEY FIGURES**: one `--sunken` container radius 11 with five label-over-value cells divided by
  internal 0.5px hairlines. Out-of-range values take `--bad` text, never a red background.
- **LIST SECTIONS** (medications, documents, claims lines): rows 44, primary at 13.5, detail beneath at 12 mono
  `--ink3`, owner right at 13 `--ink3`.
- **AUDIT TRAIL**: every record has a History tab - rows with time mono 12, actor, action, field changed
  "old -> new" in 13.
- **CONFIRMATIONS**: any irreversible action uses the shared modal with the record name in the title.

## Never
Text under 12 · tinted rows · coloured left edges · alert-red banners for routine states · dense 36 rows.
