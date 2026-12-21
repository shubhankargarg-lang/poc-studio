# Data - the design is not finished until the data is believable

Seed and persist data before the first paint. An app that renders empty, with zeroes, or with "Item 1" is a
failed build no matter how good the CSS is.

- **Names**: real, varied people names matching the region in the request (Bay Area, Dubai, Bengaluru, London).
  Mix of lengths. Companies are plausible ("Northwind Logistics", "Cedar Park Health", "Halden & Rowe"), never
  "Company A", "Acme", "Test", "Lorem".
- **Text**: titles read like real work - "Panel upgrade, 200A service", "Refund for duplicate charge on Pro
  plan", "Design review - onboarding flow". Never two-word filler, never "Task 1".
- **Numbers**: uneven and log-distributed - many small, a few large. 18,240 not 20,000; 22% win rate not 50%;
  3.7 not 4.0. Totals must equal the sum of their parts. Percentages are computed from the values shown.
- **Time**: everything relative to the real current date. Today is busy, the past fades, the agenda holds
  nothing already over. Durations 25/30/50/60, not everything on the hour. Relative times ("4m ago", "2h") in
  lists, absolute in detail views.
- **States present on first load**: at least one of each status, one overdue/at-risk item, one item with a long
  title (to prove truncation), one with missing optional data (to prove the empty field shows "-" in `--ink3`).
- **Volume**: lists 25-60 rows, boards 4-9 cards per column, calendars 4-7 events on busy days, maps 30-50 markers.
- **Avatars**: initials on `--avatar-bg`. No stock photos, no generated faces, no cartoon avatars.
- **Consistency**: the same record shows the same values on every screen (count in header = rows in table =
  markers on map).
- Use a seeded PRNG (e.g. mulberry32) so the data is stable across reloads; persist edits in localStorage or
  the solution's objects if connected.
