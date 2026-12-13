# Build rules for UnifyApps Headless

These rules go into every build request **word for word**: the full build (`/poc-studio:start`, Stage 2), the one-off
app build (`/poc-studio:app`) and every scoped re-plan after the build (2c). They apply to every page, automation,
agent and fix line, including `ua-change` fixes. They hold unless the person explicitly asks for an exception in the
chat; an exception is logged in `context-log.md` with their words, and applies only to the item they named.

Everything between the two lines below is pasted into the build request as it is.

---

**BUILD RULES — follow all three for every task. A task that breaks one is not done.**

**Rule 1 · No hardcoded data. Every value on screen comes from a data object.**
- Every record, number, status, name, date and list shown in the app is read at runtime from a data object through a
  data source. The seed data is loaded into the objects as records; it is never written into page code, components,
  constants, JSON files bundled with the app, or mock arrays.
- KPI tiles, counts, totals, averages, percentages, charts, graphs and badges are **computed in the UI from the
  records the data source returns** (count, sum, group-by, average on the fetched rows, or the data source's own
  aggregation). Never type a KPI value, a chart series or a trend into the code.
- The HTML prototype shows target values. Treat every number in it as **what the seeded records must produce when
  aggregated**, never as a literal to copy. If a number in the prototype cannot be produced from the records, fix the
  seed records, not the page.
- Allowed as literals: UI labels and copy, column headings, icons, colours and theme tokens, the option lists that
  the object schema itself defines (`oneOf` values), and empty-state text.
- Self-check before marking a page task done: change or add one record in the object; every tile, chart, count and
  list on the page that depends on it must change after a reload. If anything stays the same, it is hardcoded: fix it.

**Rule 2 · Every agent journey runs on a real UnifyApps AI agent, opened in the Copilot component.**
- Wherever the app has an AI journey (chat, ask action, draft, summarise, recommend, triage, any "AI" button), build a
  real AI agent (`agentType: "ai-agent"`) for it, published, with:
  - instructions that state the agent's role, the objects and fields it works on (the entity guide), what it must and
    must not do, and how it ends each turn;
  - the tasks and tools the journey needs (tools that call deployed workflows or query the objects; write tools behind
    approval), so every answer and action comes from live data;
  - the behaviour rules repeated inside every task, not only in the agent prompt.
- **Never script or simulate an agent journey**: no canned replies, no pre-written conversation, no `setTimeout`
  "typing" with fixed text, no reply chosen by matching the user's words, no hardcoded steps or results. The same
  journey asked in different words must still work, and the answers must reflect the current records.
- Open every agent in the **Copilot component**, bound to that agent's id. The **agent id and the session id are part
  of the page URL** (as the Copilot component expects them, for example `?agentId=<agent id>&sessionId=<session id>`),
  so reloading or sharing the URL reopens the same agent and the same conversation. A new conversation creates a new
  session id and writes it into the URL. Never build a custom chat UI in place of the Copilot component.
- Self-check: open the journey, reload the page and confirm the conversation is still there; ask the journey's question
  in other words and about a different record, and confirm the agent answers from the data.

**Rule 3 · Automations are general. Nothing in them is tied to the demo journey.**
- Every automation works for **any record** that meets its trigger or inputs, not only the records in the demo story.
  It reads what it needs from its trigger record, its input parameters and the objects.
- Never put demo-specific values into an automation: no record ids, record codes, customer or person names, specific
  dates, amounts or statuses copied from the hero journey, and no branch that exists only to make the demo record
  come out a certain way.
- Business rules (thresholds, limits, routing rules, SLAs) come from the BRD and are applied to every record the same
  way; keep them as named workflow inputs or in a settings object, never as a condition on one record.
- Only build something demo-specific when the person explicitly asks for it; then name it as such in the task.
- Self-check: run each automation on a seeded record that is **not** in the demo journey; it must do the same job
  correctly.

**Plan check:** the build plan must show, for every page, which object and data source each tile, chart and list reads;
for every AI journey, the agent with its tasks and tools and the Copilot route with agent id and session id; for every
automation, its trigger and inputs with no demo-specific values. Report any task that cannot follow a rule before it
starts, instead of working around it.

---
