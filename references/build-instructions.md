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

**Rule 2 · AI in the app: two routes. Pick the route by where the AI appears.**

Every place the prototype uses AI is one of two kinds. Label each one in the plan as **2a** (on screen) or **2b**
(inside an automation).

*2a · AI the user talks to on screen (chat, ask action, copilot panel) → a real agent in the Copilot component.*
- By default, build **one** published AI agent (`agentType: "ai-agent"`) for the whole app, serving every on-screen AI
  journey in the prototype. Give it:
  - instructions that cover all of those journeys: the agent's role, the objects and fields it works on (the entity
    guide), what it must and must not do, and how it ends each turn;
  - the tasks and tools each journey needs (tools that call deployed workflows or query the objects; write tools
    behind approval), so every answer and action comes from live data;
  - the behaviour rules repeated inside every task, not only in the agent prompt.
- Build more than one agent only when the use case needs it: the BRD names separate agents, personas need different
  permissions or tool sets, or one set of instructions would contradict another. Name the reason in the plan.
- Open the agent in the **Copilot component**, bound to its agent id. The **agent id and the session id are part of
  the page URL** (as the Copilot component expects them, for example `?agentId=<agent id>&sessionId=<session id>`),
  so reloading or sharing the URL reopens the same agent and the same conversation. A new conversation creates a new
  session id and writes it into the URL. Never build a custom chat UI in place of the Copilot component.
- **Never script or simulate an agent journey**: no canned replies, no pre-written conversation, no `setTimeout`
  "typing" with fixed text, no reply chosen by matching the user's words, no hardcoded steps or results. The same
  journey asked in different words must still work, and the answers must reflect the current records.

*2b · AI inside an automation (classify, extract, score, summarise, draft, generate an asset) → an automation step.*
- **Default: the Simple Call LLM automation**, called as a sub-automation from the workflow, for any single AI task.
  Pass it the prompt, the input read from the records and the expected output shape; check the output's shape
  before storing it, then write the result to the object.
- **Use the Invoke AI Agent step instead** when the use case needs to **show the agent's session** in the app (its
  steps, tool calls and work), or when producing the final asset takes several steps with tools. The agent is a
  published agent with instructions and tools, running in the background: the automation invokes it, waits for the
  final asset, writes the asset to the object, and stores the **agent session id on the record** so the app can open
  that session to show the work.
- The background agent can be the app's agent from 2a if its instructions and tools fit; create a separate one only
  when the job needs different instructions or tools.
- Never fake AI in an automation: no fixed output text, no lookup table posing as AI.

- Self-check: for 2a, open each journey, reload the page and confirm the conversation is still there; ask the
  journey's question in other words and about a different record, and confirm the agent answers from the data. For
  2b, run the automation on a record outside the demo journey and confirm the AI result is new and right for that
  record; for Invoke AI Agent, confirm its session opens from the record.

**Rule 3 · Automations are general. Nothing in them is tied to the demo journey.**
- Every automation works for **any record** that meets its trigger or inputs, not only the records in the demo story.
  It reads what it needs from its trigger record, its input parameters and the objects.
- Never put demo-specific values into an automation: no record ids, record codes, customer or person names, specific
  dates, amounts or statuses copied from the hero journey, and no branch that exists only to make the demo record
  come out a certain way.
- Business rules (thresholds, limits, routing rules, SLAs) come from the BRD and are applied to every record the same
  way; keep them as named workflow inputs or in a settings object, never as a condition on one record.
- AI steps inside an automation follow Rule 2b.
- Only build something demo-specific when the person explicitly asks for it; then name it as such in the task.
- Self-check: run each automation on a seeded record that is **not** in the demo journey; it must do the same job
  correctly.

**Plan check:** the build plan must show:
- for every page, which object and data source each tile, chart and list reads;
- every AI use in the prototype with its route (2a, 2b Simple Call LLM, or 2b Invoke AI Agent) and the agent it uses,
  with the reason wherever there is more than one agent or Invoke AI Agent is used;
- for every on-screen journey, the Copilot route with agent id and session id;
- for every automation, its trigger and inputs with no demo-specific values.

Report any task that cannot follow a rule before it starts, instead of working around it.

---
