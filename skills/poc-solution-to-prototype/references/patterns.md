# Patterns — read at Phase 4 when laying out screens

Proven layouts for recurring situations. Use one only when its situation is in the screen brief; final-check.md then verifies it. Most came from one client's account-management app (McCain), so their tab and page names are examples. A pattern never adds a page, tab or nav item that no function asks for.

## Calls read like a record, not a transcript dump
- A calls tab lists the upcoming calls first (2–3, each with a when-tag such as Tomorrow or In 6 days), then several past calls (4 or more). Each row shows the date, the length and how many commitments are still open.
- The selected call's pane has a header with the title, date, length, source and attendee avatars, plus an Overview | Transcript toggle.
- Overview has three parts in this order:
  1. An AI summary card.
  2. Suggested CRM field updates, each shown as before → after with Accept and Accept all. Older calls show "Saved <date>".
  3. Commitments taken from the call.
- Clicking a commitment opens the drawer. It shows the quoted line where it was promised (with its timestamp), owner, due date and status, 2–3 data tiles, and suggested actions such as a quick mail or marking it done in the CRM. A commitment that is done says so and offers no actions.
- An upcoming call opens its AI prep pack in the same pane. The header has the invite (calendar logo, time, who sent it), the attendees and the join button. Below it come:
  1. A prep pack card naming the agent and when it was updated, with "Why this call matters".
  2. 3 number tiles.
  3. Numbered talking points.
  4. "What they may ask", each with a suggested answer.
  5. "What you owe them": open commitments from earlier calls, which open the commitment drawer.
  6. "Bring to the call": real files that open in the viewer, and only this customer's own files.
- The calls tab never scrolls the page. It fills the viewport, and only the call list and the selected pane scroll inside it. The list has a search box at the top that matches titles, people, summaries, transcript lines and prep text.
- The transcript has timestamps. Lines that hold a commitment are highlighted and carry a chip that opens the same drawer.

## Overview shows the top 3 only
- The account Overview shows the **top 3 signals** (by impact) and the **top 3 commitments** (overdue, then open). Each card has a link to see everything on the Intelligence tab. Leave out extra lists such as "Coming up".

## One Intelligence tab, no Contacts tab
- An account's signals and people live in one **Intelligence** tab, with a **Signals | Stakeholders** toggle showing counts. There is no separate History or Contacts tab, and no summary, impact strip or record tables on it.
- **Signals** has two full-width cards, stacked, and quiet. Impact is one line of small text (`+$940K revenue · +$169K profit · High confidence`), not a row of chips. The suggested action is a soft grey strip with an outline button.
  - **Internal intelligence:** numbered signals with their source chip, with one meta line (type · source · impact). Each opens the signal drawer, which shows the same impact as tiles plus a one-line basis.
  - **External intelligence:** each item is its own full-width card, stacked one above the other. It shows the **real site logo** of the source the agent read, then the site name, domain and date, the headline, why it matters (plain text), and the impact line if it is tied to a signal. The **suggested action sits right under it** as a soft strip with an outline button, with no drawer. Once it is done, it shows a check and what was done.
    - To get real logos when the shell can't reach the web, open Google's favicon service (t*.gstatic.com/faviconV2?…&url=<site>&size=128) in the browser, lay the icons out on a sheet, save a zoom screenshot, and cut it with scripts/sheet_cut.py.
    - A customer's own site uses the customer logo already in the app.
    - Credit real publications only as sources of the item; keep fictional customers fictional.
- **Stakeholders** are cards on the page, not a drawer. Each shows the photo, name and role, a feeling tag, their part in the decision, last contact, what they care about and a one-line AI note. It carries the action that fits, such as "Last call" or "Draft a short note".
- Impact numbers must match the figures already stated on the signal, the prep pack and the news. Check every place a number appears.

## Nothing looks hardcoded
Before you hand over, run a pass whose only question is "would this look canned to someone clicking around?"
- **Greetings and clocks are live.** "Good morning / afternoon / evening" follows the viewer's clock. Times stamped by an action ("sent at 09:07") use the real time.
- **Signatures and names come from the signed-in persona**, never a literal name in a draft.
- **Every action leaves a trace.** After a send, approve, add or accept, the screen changes where it happened: the button becomes "Sent at 09:07", last contact updates, a disengaged tag softens, a strip shows a check. A toast on its own is not enough.
- **No template text across records.** Render every record and collect sentences that repeat on 4 or more of them. Anything that should differ (last contact, feeling, notes, impact) is derived from that record's own data, or seeded stably per record, not one fallback string. Labels like "Influencer" may repeat.
- **Numbers agree everywhere.** The same figure must match on the card, the drawer, the prep pack, the news and the impact strip.
- **The home orb moves.** Above "Hello <name>" sits the client logo inside slowly turning dotted rings: an outer ring at 40s, an inner ring counter-turning at 28s, a dashed ring at 60s, a soft 4s breathing on the logo, and a 700ms entrance. Motion stops under prefers-reduced-motion. This is the same motion as the Sirion portal orb.

## Hand over on clean demo data
- Saved state lives in the viewer's browser. Before handing a build over for a demo, bump `DATA_VERSION` in app.js, so every viewer opens on the clean demo story rather than their own clicks.

## Lists put their tools in one row; homes put the table first
- A list page puts its filter pills and its search box on **one row**: pills on the left, search on the right. The title row above holds only the title, count and bell.
- A book-of-business home puts the **accounts table on the left at full height**. The **morning brief (top) and today's actions (below)** stack in a ~400px right column. Metric cards stay across the top. Shorten table headers so they never overlap in the narrower column.

## Every record shares one structure
- Every record of a kind (every account, every case) has the **same tabs in the same order**. The tabs come from the functions done on that record (step 16), in the client's words; for an account manager's app they were Overview · Orders & supply · Calls · Follow-ups · Intelligence. The hero record is not special.
- Records without a hand-written story get the same kinds of records (deliveries, orders, batches, a 12-week trend, recorded and upcoming calls with a prep pack, an account brief). Derive them from that record's own numbers and signals, seeded by its id so they never change between visits. See `templates/app/a-acctdata.example.js`.
- An empty tab says what will appear there and when. It never disappears.
- Generated calls fall on weekdays, and weekday names match their dates.

## The agent thinks before it answers
- When someone asks the chat a question, the agent shows a live walk through the context graph before answering. Each node it reads appears with its type (Account, Person, Signal, Delivery, Email, Call, Commitment, Plan, Rule, Order, Supply), what it looked up and what it found. A spinner sits on the current node, steps take about 0.6–1.3s each, and the input is blocked while it thinks.
- It then collapses to "Thought for 4.8s · checked 6 nodes in the context graph ›", which reopens on click. Under it comes a **1–2 line answer in plain words**, then the cards and chips.
- The nodes and their counts come from the real data behind the answer, never generic filler.

## Files look like files
- Every file in the app (drawer file cards, file lists, attachment chips, table "Open" buttons, the viewer header) uses `A.fileBadge(name, size)`: a document with a folded corner and a coloured type label (PDF red, XLSX/CSV green, DOCX blue, PPTX orange). Never use a generic grey icon in a tinted square. Use 36px in cards and lists, 18px in chips and buttons, and 40px in the viewer header.

## Stat cards earn their place
Audit every stat row against the persona who reads it:
- **Each card answers a question this persona acts on.** For a key account manager: how much we delivered, which accounts are at risk, what they owe, and the money in view. On an account: delivered, ordered this week, bought vs plan, and health. For a leader: team-level outcomes and productivity.
- **The figure is the level, and the variance sits beside it** with an explicit comparison: "−5.3 pts · vs usual 96.9%", "+1.3% · vs 6-week average", "−2.7% · vs plan of 66.0M lb". Only the change is coloured, by whether it is good. The comparison stays grey.
- **No lines or bars inside the cards** (`craft.md` §10). A trend worth showing gets one real chart, built from the same series as the change. Two or three cards are fine; never add one to fill the row.
- **Counts match the lists they summarise.** "Accounts at risk 2" uses the same rule as the table's At risk tab. Commitments count only this persona's book. Never hard-code a change.
