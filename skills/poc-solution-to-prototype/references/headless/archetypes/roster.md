# 14. ROSTER - people: employee directory, profiles, org, time off, members, contacts
`<html data-archetype="vault" data-style="cobalt">` (any calm style works) · fonts: Inter
Reference screen: `references/screens/roster-people-cobalt.jpg` (Rippling, Linear member page)

**Signature move.** A person's page reads like a well-set page, not a dashboard. Header, one line of facts,
text tabs, then SECTIONS on the canvas separated by space and a single hairline - never a grid of white cards
titled "Role", "Time off", "Team". Second move: people are not colour-coded. Every avatar is the same neutral tone.

## Layout
The shared rail (Directory with count, Org chart, Time off, Payroll, Documents, Settings), then a 300 directory
list with a hairline on its right, then the profile column centred, max 760, padding 34 40.

## Components, exact
- **DIRECTORY LIST**: search (sunken), then text filters (All / Design / Platform / Remote, active `--ink` 500,
  count right), then 52px rows: 28px neutral avatar, name 13.5, role 12.5 `--ink3`. Selected = `--sunken`.
- **HEADER**: 52px neutral avatar, name 24/500 sans (no serif), role · team 14 `--ink2`; Message ghost button and
  a more icon on the right. Under it one row of meta with 14px icons: location, local time, email.
- **TABS**: Overview, Time off, Documents, Payroll - 13.5 text, active `--ink` 500 with a 1.5px ink underline.
- **SECTION**: label 12.5 `--ink3`, 12 below it the content; sections are 28 apart with an inset 0.5px hairline.
- **ROLE**: two-column key/value grid, label column 110 `--ink3`, 14 row gap.
- **TIME OFF**: "11.5 days left" 22/500, "of 22 · 8.5 taken · 2 booked" 13 `--ink3`, a single 4px bar max 420
  (taken in `--accent`, rest `--sunken`), then one sentence for the next leave. No donut, no second colour.
- **WORKS WITH / REPORTS**: 42px rows - 24 neutral avatar, name, role `--ink3`. Never pills.
- **DOCUMENTS**: 42px rows - file icon, name, status/date right, chevron.

## Never
Rainbow avatars · cream canvas + serif name + rust accent together · a card grid on a profile · people as pills ·
a 76px initials disc as the hero.
