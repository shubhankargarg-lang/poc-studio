# Review loop

Prototypes reach a high bar by being looked at, screen by screen, several times, against that bar. Run this loop from Gate C to delivery. Each round ends with fixes, then the next round.

## 1. Scored critique (at least three rounds)

A separate agent (never the builder) receives: the screenshots of every screen at 1440 × 900 and 1280 × 800, the click path, and the reference screenshots if a reference demo exists. It scores every screen 1–5 on:

1. Scoping — does this screen serve its level (book or queue) and the persona's real decision?
2. Content and domain depth — rules, limits, dates and money named correctly, in the client's words.
3. Data realism and scale — volumes, consistency, documents and photos where they carry the story.
4. UI craft — layout fits the situation (`ui-anatomy.md`), DS components only, type scale, spacing, width use, imagery that fits (`imagery.md`).
5. Presentation — does it read in five seconds; is the pace the presenter's.
6. Agentic proof — every agent action has its reason, sources and evidence.
7. Consistency and correctness — the same fact shows the same value everywhere, before and after actions.
8. Human gating — decisions are cards with limits, attestation, Undo.

For every score below 4 it names the fix. The builder fixes, re-shoots, and the critic re-scores. Stop when every screen is 4 or more on every dimension.

**Each round starts with a verdict on how much to change** (adapted from unslop, CC BY 4.0): *heavy* — many problems across craft, copy and scoping, so rework the screen; *light* — mostly right with a few signs left, so fix only what the critique found and keep the layout, palette and sections; *none* — say so and suggest at most two or three exact refinements. Never change a screen that already works just to make it different.

**Template test, at Gate B part 1 and every round:** swap the client's name for another client's. If the nav still fits, go back to step 13. If a screen would still fit, its layout, data and the one signature detail are not specific enough yet — name the fix under Content and domain depth.

## 2. Rehearsal

Click the whole talk track as the presenter would, at 1440 and 1280, from a cold start and again after Reset to start. Log every pause, dead click, stale number, wrapped label and empty state. Then click the **first page of every list** (not just the heroes) and the record behind each row. Fix all.

## 3. Buyer's eye

One pass as the client's executive: for every screen, what money is at stake, what decision is asked, what changed since yesterday. Any screen without all three gets reworked or cut.

## 4. Gates show screens

From Gate B on, every gate shows rendered screens (and the reference screen beside each when there is one), not only questions.

## 5. Feedback compounds

Every correction the person gives is logged in `decision-log.md`, applied, and, if it would apply to any POC, written into the skill as a rule plus a check in `final-check.md`.
