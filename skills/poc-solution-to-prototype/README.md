# poc-solution-to-prototype

A skill that takes a client's raw asks to a detailed BRD and a working HTML prototype on the client's own Orbit ES theme, with three human review gates. Built from nine shipped POCs (Heineken, SHU, Sirion, Brink's, Kroger, Daikin, Pentland, SailPoint, Maison Aurelle).

## Install

- **Claude (claude.ai / desktop):** upload this ZIP as a skill in Claude's settings, where your organization allows custom skills.
- **Claude Code:** unzip into `~/.claude/skills/` (personal) or `<repo>/.claude/skills/` (shared with a repo), so the path is `.claude/skills/poc-solution-to-prototype/SKILL.md`.

Then ask, for example: *"New POC for <client>: the asks are in <Slack thread / email / meeting>."*

## Needs

- Python 3 (no packages). Playwright is optional, for screenshots and the slop check.
- Logo: the skill searches Google for the official logo in Claude in Chrome or the built-in browser and downloads it directly (or scrapes the client site when the shell has internet), or asks for the file. Maps: Leaflet tile views (light, street, satellite, terrain, dark); where tiles are blocked, as in published Claude artifacts, bundled region shapes draw the map instead.
- Connectors help Phase 1 (Slack, Gmail, Granola, Google Drive) but are not required.

## Layout

```
SKILL.md                      the steps, 3 gates, hard rules
references/                   the rulebook
  intake.md                   what to ask for first
  step-checklists.md          done-when checklist for every step
  lessons.md                  why first versions missed, what worked
  view-selection.md           which view fits which job (map / queue / cockpit / stepper / chat+canvas / studio …)
  placement-and-info.md       where components go, how information is written
  agentic.md                  nine markers, fakes, agent spec
  hero-journey.md             the hero journey bar and checklist
  brd-template.md             BRD sections (layout per screen, data layer, automations, connectors, agents)
  sketch-standard.md          how neat every wireframe must be, and the layout kit
  design-system.md            base DS, client theme, logo, build
  final-check.md              independent check before sharing
assets/orbit-base/            Maison Aurelle · Orbit ES: tokens, bundle.css/js, fonts, 97 components (README + preview each)
assets/runtime/               store.js (one state, every view updates), map.js (Leaflet wrapper), vendor/ (Leaflet 1.9.4, markercluster 1.5.3, topojson-client, Natural Earth world countries 1:50m + US Census states)
scripts/theme.py              re-theme the base to a client (contrast audit included)
scripts/fetch_logo.py         download a logo found on Google (--url) or scrape the client site (--domain)
scripts/build.py              build one self-contained HTML prototype (inlines assets/, region shapes, Leaflet)
scripts/sketch_shots.py       screenshot, check and tile every sketch or screen (needs playwright and pillow)
scripts/browser_sheet.js      lay real photos out on a contact sheet in the person's browser (references/imagery.md)
scripts/sheet_cut.py          cut the sheet screenshot into image files with credits
scripts/import_images.py      unpack a downloaded JSON of photos (alternative route)
scripts/make_assets.py        last-resort drawn stand-ins when no browser is available
scripts/gen_records.py        seeded generator for hundreds of credible rows per list
scripts/fetch_regions.py      country region shapes for offline Leaflet maps
templates/app/                starter shell and layout kit (a-kit.js): routing, drawer, modal with tabs + WILL / WILL NOT, toast with Undo, timed events
```

## Pipeline

```
raw asks → problem, who acts (Gate A) → solutions, heroes, functions → nav and screens in words, then logo, theme and finished sketches (Gate B) → data pack + behaviour → BRD
       → hero journey build (Gate C) → full build → independent check → one live link
```

## Licences

Leaflet (BSD-2-Clause), Leaflet.markercluster (MIT), topojson-client, world-atlas and us-atlas (ISC) licences are in `assets/runtime/vendor/`; the shapes are Natural Earth and US Census (public domain). Fonts: Geist and JetBrains Mono (OFL), Spectral (OFL), Material Symbols (Apache 2.0).
- `references/example-chat-home.js` — a worked chat-first home (Multiplier): intents, streaming steps, answers with actions, shared with the assistant panel. Copy its shape, not its content.
