# AI slop — what it is and how this system keeps it out

**Read this before you build a screen, write a line of copy or hand a prototype over.** It applies to every person and every agent using Maison Aurelle · Orbit ES.

**AI slop** is output that is fluent and finished-looking but generic. It could belong to any client, any product, any vendor. It shows up in three places:

- **Visual slop:** inconsistency and decoration, such as five text sizes on one screen, tags of three heights, gradients and glows used as filler, emoji for icons, and every card tinted.
- **Copy slop:** model-default English, such as "Unlock seamless insights", "Here's a quick overview", "not just X, but Y", triplets of adjectives, and exclamation marks.
- **Content slop:** invented, unlabelled or context-free data, such as round fake numbers, "John Doe", "Product A", and a KPI with no unit, period or owner.

The test is simple. **Cover the logo: could this screen belong to a different client?** If yes, it is slop.

Each rule below is mechanical: pass or fail. Run `AurelleOrbit.slopCheck(root)` (see the **SlopCheck** component) to measure most of them on a rendered page.

---

## 1 · Visual rules

| # | Rule | Limit | Why |
|---|---|---|---|
| V1 | **Text sizes per screen** | At most **6**, all from the Orbit scale: 36 greeting · 24 page title or figure · 20 modal title · 17 card header · 15 record name or message · 13 body · 12 meta · 11 or 10 caps labels. Pick one display size per screen. Nothing off the scale (no 14, 16, 18, 22, 28). The logo does not count. | Mixed sizes are the fastest tell of a generated screen. |
| V2 | **Weights per screen** | Sans **400 and 500** only; 600 only in caps table headers. Serif 300/400/500. | Bold everywhere means nothing is emphasised. |
| V3 | **Tags** | **One tag family and one height per screen** (`es-tag`, 24px, 12/16). A tag is always smaller than the smallest button on the screen. A tag holds a label, never a sentence. | Tags of different sizes read as a collage. |
| V4 | **Primary actions** | **One** `es-btn--primary` per view (two only in a split view, one per pane). | Three navy buttons is no hierarchy. |
| V5 | **Champagne** | Only on AI output: SuggestionCard, AI labels, the agent avatar, AI-planned flows and forecasts. Never on a heading, a status, a button or decoration. | Champagne means "a machine did this". |
| V6 | **Cards** | No borders (D1). No card inside a card. No left-border accent stripes. At most one tinted card per screen, and that one is AI. | Tints and stripes are template defaults. |
| V7 | **Icons** | Material Symbols Outlined only. One icon per control, none on headings or body text. **No emoji.** | Emoji and icon-on-everything are generator defaults. |
| V8 | **Decoration** | No gradients except the 14 named ones in their stated places. No glassmorphism. No glow behind ordinary cards. No purple-to-blue. | Decoration hides the absence of content. |
| V9 | **Colour on status** | Four statuses only (neutral, attention, negative, positive), tonal. Charts: one hue at several lightness steps, plus champagne for AI series. | Rainbow charts look like a demo. |
| V10 | **Density** | One heading, at most one supporting line (D10). Show what this flow needs on this screen, not every field on the record. | Stacked sublines are filler. |
| V11 | **Motion** | Orbit's 150/200/500ms for state. The cinematic moments only where they explain a change of place or a result arriving: one per interaction, never on every card. Dense internal tools: none (D11). | Motion everywhere is noise. |
| V12 | **Radius and spacing** | Tokens only (`radius-*`, `space-*`). No one-off values in inline styles. | One-offs are how one system becomes two. |
| V13 | **AI identity** | AI looks like AI everywhere and only there: the one mark (`auto_awesome`), champagne, *Aurelle* in labels, a source on every fact, a review before any action. An AI action is never the navy primary. See **AI identity**. | Unmarked AI erodes trust; AI dressed as a primary button makes the machine look like the decision. |

---

## 2 · Copy rules: no model-default English

Write the way the client's own people talk. Short, specific, concrete. Name the thing, the number, the person, the date.

### Words and phrases that never appear

**Hype verbs:** unlock, unleash, elevate, empower, supercharge, revolutionise, transform (unless literal), streamline, harness, leverage, optimise (as filler), drive (as in "drive results").

**Filler adjectives:** seamless, effortless, robust, cutting-edge, next-level, powerful, intelligent, smart (as a feature name), AI-powered, magical, vibrant, holistic, game-changing, best-in-class, world-class.

**Abstract nouns used as filler:** insights (as a noun on its own: "Unlock insights"), solutions, synergy, landscape, realm, journey (unless it is a customer journey map), ecosystem, tapestry, testament.

**Model tics:**
- "Here's…", "Let's dive in", "Great question"
- "In today's fast-paced world", "Whether you're X or Y"
- "Not just X, but Y", "It's not X — it's Y", "X, Y and Z" adjective triplets
- "Ready to…?", "Say goodbye to…"
- Exclamation marks, "Oops!", "Welcome back!"
- Em-dash chains and Title Case On Every Word

**Placeholder people and things:** John Doe, Jane Smith, Acme, Product A, Lorem ipsum, 123 Main Street, round invented numbers (10,000 / 99.9% / 3x) with no source.

### What to write instead

| Slop | House |
|---|---|
| Unlock powerful client insights | Seven clients to contact today |
| Seamlessly manage your inventory | Move 6 pairs from Mayfair to Paris before markdown |
| AI-powered recommendations | Suggested by Aurelle · from waitlist, purchases and visit history |
| Here's a quick overview of your performance | Full-price sell-through, week 47 |
| Oops! Something went wrong | Couldn't reach the stock service · Retry |
| Elevate the customer experience | Offer a private viewing on Thursday |

Rules of thumb:
- **A number has a unit, a period and a scope:** "68% full-price sell-through · week 47 · Europe".
- **An AI line says what it read:** "From waitlist, purchases and visit history · 3 records".
- **A button is a verb plus an object:** "Request transfer", never "Submit" or "Get started".
- **An error states the fact and one action.**
- **Sentence case. No exclamation marks. Numbers in figures.**

---

## 3 · Speak the client's language

Every prototype is for one client in one industry. **Its words come from that client**: their decks, briefs, call transcripts, screens. Before building, write down at least three phrases the client actually uses, verbatim, with the source (the acceptance gate, check 1). Anything taken from a public website rather than from the client is marked `[UNVERIFIED]`.

**Maison Aurelle (luxury retail) glossary.** Use the left column, never the right.

| Say | Not |
|---|---|
| client | customer, user, shopper, lead |
| client advisor, advisor | sales rep, agent, associate |
| boutique | store, shop, outlet, location |
| the house, the maison | the brand, the company |
| piece, style, reference; SKU only in mono | product, item |
| colourway | colour variant |
| drop, allocation | release, distribution |
| waitlist, wishlist | queue, favourites |
| private viewing, appointment | meeting, demo |
| full-price sell-through | conversion, sales rate |
| weeks of cover | stock level |
| markdown | discount, sale |
| open-to-buy | budget |
| grey market, serial trace | leakage, fraud |
| sample round, costing, line review | iteration, pricing, review |
| £4,950 (no decimals on luxury prices) | £4,950.00 |

Use British spelling (colour, jewellery, centre) for a European house.

**For another client**, replace this table with theirs before the first screen, and keep this one as the model for its shape.

---

## 4 · Content rules

- **Names are real-sounding and local to the client's market**, never placeholders: Victoria Ashcombe, Haruto Kein, Camille Laurent.
- **Figures are plausible for the business and agree with each other across screens**: the same client has the same lifetime value everywhere.
- **Unknown facts become visible placeholders**, such as [TARGET PRICE] or [OWNER], never invented values.
- **Every chart and KPI says its period and scope.**
- **AI output is labelled as AI (D9) and cites its sources.** At least one AI suggestion shows what it did *not* do, or why.

---

## 5 · Before you hand it over

Run `AurelleOrbit.slopCheck(document.body)` on each screen; it must return **0 fails**. Then check the rest by eye:

1. Cover the logo. Could this be another client's screen? It must not be.
2. Read every line aloud. Would the client's advisor or merchandiser say it? Delete anything a vendor deck would say.
3. Count: text sizes ≤ 6 · one tag height · one primary action · champagne only on AI.
4. Are the three client phrases from the brief on screen?
5. Do any numbers appear without a unit, period or source?
6. Is there any emoji, exclamation mark, gradient filler or card border?

If a rule must be broken, say which and why in the hand-over message, not in the screen.
