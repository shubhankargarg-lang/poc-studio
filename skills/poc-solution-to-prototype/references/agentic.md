# Making a solution truly agentic

**The test: delete the AI.** If the product still works and only a search box is lost, the AI was bolted on. Agentic means the work happens because of the agent.

## The nine markers

1. **It starts before the user does.** Documents, signals and events are read, matched and routed before anyone logs in. Home opens on what agents did and what is left for a person.
2. **It does the whole job; the person makes one decision.** If the user is filling in forms, it is not agentic.
3. **It follows through after approval.** Sends the message, waits for the reply, chases on the due date, nets the credit note, updates the record, escalates when silent.
4. **Time passes on screen.** Replies, results and receipts land and re-route work without a click.
5. **Limits are visible and set by the business.** Each action labelled agent does it / you approve / human only; dials with a live split of "agents act alone / sent to a person"; an always-human list locked by policy; approval gates drawn with their thresholds. Autonomy matches how ready the buyer is: an analog-to-digital buyer gets suggestion only.
6. **It shows its work and says what it does not know.** Sources as chips; a collapsible trail ("Checked 6 things ›"); confidence in words; an uncertainty line ("X is not in my sources, so I'm asking you"); verbatim client quotes with timestamps where relevant.
7. **It learns from corrections, with approval.** Correction → rule candidate → replay on past cases → approve → next case handled alone → roll back available.
8. **Chat is part of the workspace.** Screen-aware; the answer leads to a working surface, not only words (messages still sit in bubbles, `craft.md` §5g); ambiguity asked back as chips; the thread remembers ("and in Miami?"); chat edits the canvas; one message with two issues gets two answers.

9. **Every action carries its evidence.** A "Key agent actions" timeline on records: the reason in one line with source chips, the step, and one evidence object that opens (document page with the field marked, a certificate, a call transcript, a graph of linked records). Hand-offs are visible: one agent's output starts another's work on the same record.

An agent can be fully agentic without touching the system of record when its actions are communicating, routing and chasing (e.g. a support agent that never changes the customer's setup but splits the complaint, checks known issues, drafts and sends, chases, and closes the loop).

## Fakes to avoid

- An insight card that restates a dashboard number with no action and no follow-through.
- Simulate buttons; canned answers to free-text questions; the agent claiming a change the screen doesn't show.
- An AI sparkle on everything.
- An agent pitched as a use case on its own.
- Autonomy beyond what the buyer is ready for.

## Named agents or one assistant

- **Named agents by job** (e.g. Intake, Match, Quality, Resolution, Supplier, Compliance) when the buyer evaluates the operation end to end.
- **One assistant** with a name when there is a single persona.
- Do not mix the two in one solution.

## Agent spec (required in the BRD for every agent)

If any row cannot be filled, cut or fix the agent.

| Field | What to write | Example |
|---|---|---|
| Name and job | One line | Quality agent: confirms what was accepted at the lab |
| Trigger | Event or schedule that starts it | Lab result lands, or an invoice arrives before it |
| Reads | Sources and fields | LIMS usage decision; supplier certificate |
| Does | Steps | Reconciles; computes accepted quantity; chases missing results |
| Tools | Workflows / connectors it calls | `get_lab_result`, `send_supplier_message`, `post_to_erp` |
| Output | What it produces | Accept 78.6 t; propose rejecting 20 t |
| Autonomy | Agent does / you approve / human only, per action | Chase automatically; rejection needs approval |
| Hands to a person when | Conditions | Whole lot fails; certificate and lab disagree |
| Follows through | What happens after approval | Debit note → claim → credit note netted |
| Learns | What correction becomes | Approved rule after replay |
| Guardrails | Limits and always-human items | Auto-pay ≤ €50k; bank-detail change always human |
| User sees | Where its work appears | Pipeline stage; "why it needs you"; trail; activity feed |
