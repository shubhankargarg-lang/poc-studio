# 3. VECTOR - monitoring, observability, logs, infra, pipelines, API usage, dev consoles
`<html data-archetype="vector">` · surface: **hairline, dark** · fonts: `bun add @fontsource-variable/inter @fontsource-variable/jetbrains-mono`

**Signature move.** The density lives in the numbers, never in the chrome. Dark ground, every value in mono,
and hairline rules doing all the separating - this system has NO cards at all. A boxed metric tile means the
system was not applied. Second move: the icon rail is 52 and unlabelled; a labelled sidebar makes an engineering
tool look like a CRM.

Fonts: Inter for labels and prose · JetBrains Mono for every number, id, service name, duration and timestamp.
Body 13/1.5, tabular everywhere. Radius 8, controls 6.

## Layout
The 52 icon rail (frame variant `icon`), a 48 top bar (environment switcher as a dot + name trigger, time
range segmented control, refresh), then full-width content with 20 side padding. No labelled sidebar, no
max-width.

## Components, exact
- **STAT STRIP**: four values in a row separated by 0.5px vertical `--line`, padding 20 each. Label 11
  `--ink3` uppercase .08em, value 22 mono `--ink`, delta beneath as plain coloured text. No card, no background,
  no icon chip.
- **SMALL MULTIPLES**: six-up grid, gap 1px on a `--line` background so the cells are divided by hairlines not
  gaps; cell background `--canvas`. Each: title 11 `--ink3`, unit 10 `--ink3` at 60%, value 20 mono, a 32px
  sparkline at 1.5px in `--accent` (error charts in `--bad`).
- **SERVICES TABLE**: header 32 at 11 `--ink3` uppercase. Rows 40, 0.5px `--line`. 6px status dot, service name
  mono 13 `--ink`, meta 12 `--ink3`, then p95 / error rate / rps right-aligned mono 12.5. Hover `--hover`.
- **LOG STREAM**: rows 24, mono 12, a 72 wide timestamp gutter at `--ink3` 60%, the level as a three-letter
  mono tag coloured semantically with NO background, then the message in `--ink2`. Click expands the JSON
  inline, indented, on `--sunken`. Never wrap a log line in a card.
- **TRACE / SPAN WATERFALL**: rows 28, service name mono 12 in a 200 gutter, bar 10 tall radius 3 at the span's
  offset in `--info` (errors `--bad`), duration mono 11 right of the bar.
- **CODE / CONFIG**: `--sunken`, radius 8, mono 12.5, line numbers `--ink3`.

## Never
Cards around charts · a labelled sidebar · pills · gradients on charts · light mode as default.

## Incident console (reference: references/screens/vector-ops-console.jpg - Vercel Observability)
Under the stat strip, the one chart that matters runs full width (`Area`, `zero={false}`, warn colour) with
deploys as dashed vertical markers labelled in mono 10.5. Below it, services and live logs side by side, divided
by a single hairline. Everything numeric in mono.
