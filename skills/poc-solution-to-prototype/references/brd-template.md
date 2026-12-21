# BRD template

Detailed enough that a builder reproduces every screen and behaviour without asking. Every requirement has an ID (R-01…) traced to a raw ask (A-01…) in `raw-asks.md`.

## 1. Summary
- One line: what the product does, for whom, and the outcome.
- The manual pain today, in the client's words.
- Solutions (2–3), each with its hero journey in one line.

## 2. Problem statement
Three pillars — current process, gaps and AI opportunities, data readiness — with every fact tagged `[client]`, `[client-research]` or `[industry]`.

## 3. Positioning and what we do not claim
Incumbent and competitors; what is never on screen; claims we do not make; items to verify.

## 4. Personas and typical day
The actor map (stage · who acts today · who acts in the new process · source line), then per persona: lead or supporting, role, goals, day in time slots, functions in scope, device and where they stand.

## 5. Solutions and hero journeys
The ask-to-journey table (step 9b) first. Then per solution: the asks it absorbs (A-IDs), the primary journeys, the edge cases considered and the hero chosen, the hero script in the beat table (hero-journey.md).

## 6. Information architecture
- The function table (step 13), then the nav derivation table per persona (step 16): item · functions (row numbers) · object · view (view-selection.md) · why it is not inside another item. The home choice and its reason (16b).
- The main object per solution and its lifecycle stages.
- **Step contract for every stage of every journey** (one row per stage, not only the hero's current step). A stage name alone is not scope.

  | Stage | Done by (AI agent / person, named) | What it does (one line) | Fields it collects or sets (label · source) | Checks it runs (rule · pass/watch/fail meaning) | Documents it uses | Output / done when | Actions at this step (button · flow it calls · who) | Waits on / SLA |

  Fill it for each ticket type or object type, with values for the hero and each archetype at their current step, so the prototype can show a step card for any step: done (when, by whom, output), now (status, open checks, the actions), next (what it will need).
- Links between modules: action in A → change in B.

## 7. Screen specs (one per screen, drawer and modal)
For each:
- **Screen brief:** persona, functions served (row numbers), first question, object, the one decision or action, situation, and why this layout.
- **Layout:** regions in order (header, stat row, main, rail, drawer/modal layer); for each region, the DS component name, its size/width class, and what sits in it top to bottom (placement-and-info.md).
- **Content:** each element's label (client words), data source (data-pack field or formula), and format.
- **Interactions:** what each click opens and what updates afterwards.
- **States:** empty, loading, error, after each action.
- **Agentic elements:** which agent's work shows here and how.
- **Traceability:** R-IDs.
- **Scroll check:** fits one view; what sits behind tabs/drawers.

## 7b. Action surfaces (action-surfaces.md)
- The action inventory: one row per action kind across all personas, with the contract — trigger · surface · parts · states · buttons (primary named after its tool; Send back / Reject) · write-back · cascade · next.
- For each drawer and modal kind, its parts in the standard anatomy, filled with real content for the hero and one archetype.
- The same object kind uses the same surface everywhere.

## 8. Agents
One agent spec table per agent (agentic.md), including tools and guardrails. Named agents or one assistant, and why.

## 9. Automations (workflows)
Per workflow: name; trigger (event, schedule, user action); steps; inputs and outputs; systems read and written; the write-back with before/after; error and retry handling; which agent calls it as a tool.

## 10. Data layer
- Objects: name, fields (type, key, required), relationships. Use the client's own schema and object names where they exist.
- Source system for each field.
- Derived metrics with formulas.
- Seed volumes (records per object).

## 11. Connectors and sources
| System | Connector | Objects / API | Read / write | Auth | Live / seeded / mocked | Used by |
|---|---|---|---|---|---|---|

## 12. Data pack
One "today"; the cast (name, role, owns); hero numbers locked; how every other number derives; reconciliation checks.

## 13. Behaviour and events
Per action (one row per action in §7b): decision card (terms, numbers vs limits, conditions, attestation; Send back and Reject paths); gate and approver; write-back; everything that updates. Story events queued for "Check for updates" (what lands at each press). Reset to start.

## 14. Design system
The Orbit client DS used (link), colour and logo rules, any client-specific rules.

## 15. Reference builds
Each reference build and what it contributes; deliberate differences.

## 16. Appendices
Glossary; decision log; raw asks; open questions with owner.
