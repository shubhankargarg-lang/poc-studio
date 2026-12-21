# 6. FORGE - operations tables: orders, inventory, catalogue, assets, shipments, vendors
`<html data-archetype="forge">` · surface: **clean** · fonts: `bun add @fontsource-variable/inter @fontsource-variable/bricolage-grotesque @fontsource-variable/jetbrains-mono`

**Signature move.** The table is the product and it stays readable at forty rows. Everything else on the
screen is subordinate to it. Second move: the toolbar sits directly on the page - putting it inside a filled
panel is what makes an operations screen feel like a form.

Fonts: Bricolage Grotesque 500 for page title and section headings · Inter body · JetBrains Mono for order
numbers, SKUs and money in the table. Accent `#10745E`. Radius 9.

## Layout
The shared 220 rail, top bar 50 (page title in Bricolage 18/500, Export ghost, one primary), the stat strip,
the toolbar on the page, then the table running full width to the bottom.

## Components, exact
- **STAT STRIP**: five values in one row with 0.5px vertical dividers, padding 14 20, label 11 `--ink3`
  uppercase, value 20 tabular, a 28px sparkline beneath at 1.5px. No cards.
- **TOOLBAR**: status tabs as plain text (All, Unfulfilled, Unpaid, Open, Closed) with the active one `--ink`
  500 and a 1.5px underline, then a 28 search, then Filter as a trigger, then saved views. No filled panel.
- **ORDERS TABLE**: header 34 at 11 `--ink3` uppercase, rows 44, 0.5px rules, inset hover. Columns: order
  number mono 12.5 `--ink2`, date 12.5 `--ink3`, customer 13.5 `--ink`, channel 12.5 `--ink3`, payment dot +
  word, fulfilment dot + word, items right tabular, total right mono 13.5 `--ink`. Checkbox column on hover.
- **BULK BAR**: when rows are checked, a 44 floating bar bottom-centre, near-black like the toast, with the count
  and 2-3 actions.
- **ROW ACTIONS**: on hover at the right, two icon buttons.
- **DETAIL**: full page for an order - two columns (main 2/3: line items table, timeline; side 1/3: customer,
  addresses, payment as key-value groups on `--sunken` blocks radius 9 padding 16, no borders).
- **INVENTORY**: stock under threshold shown as `--warn` text on the number, never a row background.

## Never
Pills for payment/fulfilment · a coloured row background · a three-dot column · toolbar in a box · cards
instead of a table.

## Chrome style (reference: references/screens/forge-orders-chrome.jpg - Shopify admin)
`data-style="chrome"`: a 52px near-black bar above the frame with the store glyph + name left, a 520 search
field centred (`--chrome-field`), bell + avatar right. Grey canvas, white cards radius 12. Metric strip card with
five cells and a 64px sparkline each (one `--c*` per cell). The orders table lives in a white card with text
tabs (the active one on `--sunken`) and icon tools on the right.
