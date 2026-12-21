# 2. VAULT - money: finance, spend, budgets, ledger, invoices, payroll, sales revenue
`<html data-archetype="vault">` · surface: **clean** · fonts: `bun add @fontsource-variable/inter @fontsource-variable/jetbrains-mono`

**Signature move.** One figure answers the question the user arrived with, and it is the only large thing on
the screen. Everything under it is quieter and smaller. Second move: grouped metrics live in ONE container
separated by internal hairlines - never four separate bordered cards in a row, which is the single most common
way a finance screen turns generic.

Fonts: Inter for everything · JetBrains Mono for ids only. Figures are NOT mono and NOT serif - they are the
sans with tabular-nums, which keeps columns aligned without changing voice.

Accent `#2F6B4F`. `--up` is the accent; `--down` is plain `--ink` - a negative is ordinary, not an alarm; red is
for errors only.

## Layout
The shared 224 rail with two groups (e.g. Money: Overview, Transactions, Cards, Bills · Company: Budgets,
Reports, Settings), top bar 50, then the hero block, then the grouped metrics, then the table. No second sidebar.

## Components, exact
- **HERO BLOCK**: padding 22 18 18, no card, no border - it sits on the canvas. Label 12.5 `--ink3`. Figure at
  30/38, weight 500, letter-spacing -.02em, tabular. One line under it at 13 `--ink2` saying what it means, with
  the signed change inline as plain `--up`/`--down` text.
- **GROUPED METRICS**: ONE container on `--sunken` at radius 8, overflow hidden, 3-4 equal cells. Each cell
  padding 16 22, 10.5 .12em uppercase `--ink3` label, value 21 tabular, one 11.5 `--ink3` sub-line. Cells separate
  with an inset 0.5px hairline INSIDE the container. (`.hd-metrics`)
- **ACCOUNT CARDS** (only when the app has distinct accounts): 3-column grid, gap 12, each padding 13 14 14,
  radius 11, white, 0.5px `#E7E8E6` ring + `--e1`. Name 13 `--ink2` with the masked last four right at 12
  `--ink3` tabular; balance beneath 17/24 500 tabular. Hover lifts -1px + `--e2`.
- **TABLE**: shared table. Amounts right-aligned tabular; a credit is `--up` with "+", everything else `--ink`.
  Dates and methods 13 `--ink3`. Merchant with a 22px round initial glyph on `--sunken`. Status dot + word.
- **CHART**: no card. 2px `--accent` line, or bars at `--accent` with off-periods at a desaturated tint;
  horizontal gridlines 0.5px; month labels 10.5 `--ink3`; values above bars 11 tabular. Target = 1px dashed line.
- **PROGRESS TO TARGET**: one 6-7px bar radius 3-4 on `#E9E6E0`, `--accent` for done, one warm second colour
  (`#C9A46A`) for forecast, dot legend beneath at 11 `--ink3`. Replaces gauges, donuts and radials.
- **SALES VARIANT**: keep all of it; hero = bookings vs target, metrics = coverage, average deal, win rate,
  open count; table = deals with owner, stage (dot + word), close date.

## Never
Four bordered KPI cards · green big numbers · red for every negative · donut for budget · a currency icon chip.

## Home screen pattern (reference: references/screens/vault-finance-home.jpg - Mercury)
When the first screen is a home rather than a ledger: centred column max 1000, a 26/500 greeting, a row of 32px
pill actions (the first one accent-filled, the rest `--sunken`), then a two-column row - the balance card
(`Money` at 32 with superscript cents, in/out as plain text, a 30D segmented control, an `Area` chart with
`zero={false}`) and an accounts list card (44px rows, 28px glyph tile, amount right). Under it three quiet
summary cards (label, 20/500 figure, one sub-line, one dot + sentence). Recent activity as 56px rows, not a table.
