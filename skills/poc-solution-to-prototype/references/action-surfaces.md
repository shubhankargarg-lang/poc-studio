# Action surfaces — scope every action before building it

A journey step such as "the manager approves the plan" is not scope until it is written down as a surface: where it opens, what it holds in what order, which states it has and what changes when it is done. Without this, every drawer and modal is invented during the build and they drift apart (McCain Demo 5: main buttons in the body on some drawers and the footer on others, three different footers, six tiles where the rule says three, Send back on emails only).

Scope it at Gate B and record it in BRD §7b.

## 1. Action inventory

List every action in the app, not only the hero's. Sources:
- every step of every action plan (hero and archetypes, every persona);
- every to-do type, every signal type, every notification that asks for something;
- every row button and every primary button on every screen.

One row per action kind (not per record): "Approve a volume plan", "Send a follow-up email", "Place a sample order", "Prep a customer call", "Ask a manager to approve".

## 2. The contract (one row per action kind)

| Field | What to write |
|---|---|
| Trigger | Where it is clicked: to-do row, plan step, signal "Know more", notification, record header |
| Surface | Inline, right drawer, centred modal, viewer overlay or full page (rule below) |
| Parts | The anatomy below, filled with this action's content, in order |
| States | Before · working (agent drafting) · waiting on someone else · done (trace) · sent back or rejected |
| Buttons | One primary named after the real tool and verb ("Send with Gmail", "Place the order in SAP", "Join with Google Meet", "Ask Marcus on Slack"); Send back and Reject wherever a person judges agent work |
| Write-back | The record that changes, shown before → after |
| Cascade | Every counter, badge, list, chip, notification and agent sentence that changes, and for whom (the approver's own view included) |
| Next | The step that appears next, or the outcome that closes it |

## 3. Which surface

| Surface | Use it when | Never for |
|---|---|---|
| Inline | One-click, reversible accept on the thing in view: a field update, a suggested strip, a "Mark done" | Anything that needs reading, evidence or a decision |
| Right drawer | Reading or doing in detail without leaving the page: a to-do, a plan step, a signal, a meeting prep, a commitment, an email draft | Approvals that commit money, volume or terms |
| Centred modal (≤ 520 px) | A decision with consequences: approve a plan, confirm volumes, an approval over someone's limit | Messages, documents, long reading |
| Viewer overlay | A document; opens above whatever opened it and returns there on close | Actions |
| Full page | A record, or a working session (a live call, a review of many items) | A single action |

The same kind of object uses the same surface everywhere (every signal opens the same drawer, internal or external).

## 4. Standard anatomy

**Right drawer**
1. Header: logo or tile icon · title (what this is) · one context line (account, source, when) · close.
2. AI summary: one or two sentences, then in bold what happens next and whose turn it is. Plans add "X of N steps done" and a thin progress bar.
3. Evidence: at most 3 number tiles, then one chart or one quote, with its source.
4. The work: stepper, draft (the one mail card), form, table or talking points.
5. Footer: secondary on the left ("Open the account", "Send back to agent"), the primary on the right, named after the tool. **The primary action always sits in the footer** (a plan drawer's current step puts its action in the footer too, not in the step card).

**Decision modal**
1. Title: the decision as a verb phrase ("Approve the Q1 plan for Brightway").
2. One line on what the agent prepared and from which sources.
3. At most 3 numbers, each against its limit.
4. Conditions as checkboxes (the terms that come with it).
5. Optional note.
6. Attestation ("I have checked … against …").
7. Footer: Reject · Send back · Approve (primary). Each opens its own small card when chosen (situations.md).

**Inline**
- A soft strip or a single outline button beside the thing it changes. After the click, the trace replaces the button in place ("Sent at 09:07", "Saved 9 Dec").

## 5. States every surface shows
- **Before:** the work and the primary action.
- **Working:** the agent's steps streaming, the action disabled.
- **Waiting on someone else:** who, since when, what was sent, and no action except a nudge.
- **Done:** a check, when and by whom, the output (opens), and no primary action.
- **Sent back / rejected:** the reason, and the next draft as Revision 2.

## 6. Global rules
- At most 2 toasts on screen; a newer one replaces the oldest. A toast never replaces the trace on the screen where the action happened.
- A drawer opened from a list keeps the list visible; the row shows the new state when the drawer closes.
- Nothing that has not happened is shown (final-check.md §2): another person's step appears only when it is their turn.

## Gate B shows
The action inventory as one table (action kind · trigger · surface · primary button · write-back), plus one rendered drawer and one rendered modal in the anatomy above with real content.
