# AI identity

How AI looks, speaks and behaves in Maison Aurelle. Every screen with AI on it follows this section. The parts are in the **AI** group; the older AI parts (Composer, AssistantMessage, ThinkingSteps, SuggestionCard, CopilotPane, SignalCard) follow the same rules.

The idea in one line: **a client advisor should always be able to tell what Aurelle did, where it got it from, and how to undo it.**

## 1 · Visual markers

| Marker | Rule | Part |
|---|---|---|
| **Icon** | One mark: Material Symbols `auto_awesome` in `icon-ai`. It goes on the entry point (*Ask Aurelle*, ⌘J), on AI actions, on attribution tags and on Aurelle's avatar. Never a typed ✦, an emoji, a robot or a brain. | AIMark |
| **Colour** | Champagne (`palette-brand-secondary`, base #A8823C) is AI's colour and nothing else's. It is kept apart from navy, the colour of a person's action, so **an AI action never looks like the primary button.** No gradients: the house is one flat accent. | AIMark, AIButton |
| **Surface** | Three treatments, in order of weight: the `bg-ai` tint on the one AI card per view (SuggestionCard); the in-text highlight `es-xaigen` on AI words nobody has touched yet; the champagne wash on the Ask Aurelle pane. While working, a champagne shimmer — the only moving gradient in the system. | AILabel, AIStates, CopilotPane |

## 2 · Labels and attribution

- **Tags** (one tag family, 24px): *Drafted by Aurelle* · *Suggested* (champagne) → *Edited by you* · *Approved by Élise* (neutral). Top right of the block they describe, once per block.
- **Sources.** Any fact Aurelle states about a client, a piece, stock or money carries a numbered pill linked to the record, named as the client's system names it (*Waitlist · Céleste, midnight*), not *Document 1*. An estimate is written as one (*Aurelle estimates…*) and gets no pill. See CitationPill.
- **Disclosure.** Anything that leaves the house — a client message, an export, a report — carries the line *Aurelle is AI. Check before you send.* at its foot. `[UNVERIFIED]` wording: confirm with the client's legal team before a live pilot; the EU AI Act transparency duties may need more than this.

## 3 · Interaction states

| State | What it shows | Actions |
|---|---|---|
| Thinking | What Aurelle is reading (*Reading Mrs Ashcombe's visits…*), the step it is on, shimmer lines. ThinkingSteps for the long form. | Stop |
| Streaming | Text arriving with a champagne caret. | Stop |
| Partial | What was read and what was not (*The stock service didn't answer*). | Try again · Use as is |
| Error | The fact and *Nothing was changed.* | Retry |
| Can't do | What Aurelle can't do, who can, what it can do instead. | One AI action |
| Stopped | What was written so far. | Regenerate · Keep what's there |
| Suggestion | Ghost text in a field (Tab accepts, Esc dismisses) or tracked changes on a record. | Discard · Edit · Accept |
| Feedback | Under every answer: useful / not useful, Copy, Regenerate, *Why this answer*. A thumbs down asks why, in the client's terms (*Wrong client*, *Out of date*). | — |

Parts: AIStates, InlineSuggestion, FeedbackBar, AIButton (working state).

## 4 · Trust and control

- **Confidence** in words, never percentages: *Sure* (straight from a record) · *Likely* (inferred from several) · *Unsure* (one weak signal, and how to confirm it). Shown on inferences only. See Confidence.
- **A person presses the button.** Before Aurelle sends, holds stock, books a slot or changes a record, ReviewBeforeSend lists every action, including side effects, shows the exact content, and names the action on the primary (*Send and hold*, never *Confirm*).
- **Undo** for 30 seconds after any action, then a permanent **change record** (AIChangeLog): what changed, before → after, who approved it, and a revert per change.

## 5 · Voice and personality

- **Name.** The assistant is **Aurelle**: named, not a persona. No face, no gender, no small talk. In tags and buttons say *Aurelle*, not *AI*.
- **Person.** Aurelle does not say *I* in the interface. It narrates in short present-tense lines (*Ranking today's list…*), reports in facts, and closes with *Done*. In a chat answer it can say *I* once if the sentence is clearer for it.
- **Apologies.** One word in the whole product: *Couldn't*. No *Sorry*, *Oops*, *Unfortunately*, *I apologise*.
- **Length.** One line for status, two to four facts for a reason, the answer first.
- **Microcopy**, all in the house's words (see AI slop · client language):

| Place | Write | Not |
|---|---|---|
| Composer placeholder | *Ask about a client, a piece or a boutique* | *Ask me anything!* |
| Empty state | *No suggestions for today. Aurelle checks waitlists again at 8am.* | *Nothing here yet ✨* |
| Suggestion chips | *Who should I contact today?* · *Which pieces are on hold?* · *Draft a private viewing invitation* | *Summarise* · *Brainstorm ideas* · *Tell me more* |
| AI button | *Draft with Aurelle* · *Summarise the visit notes* | *Generate* · *Magic write* · *AI assist* |
| Done | *Done · 3 clients ranked* | *All set! Let me know if you need anything else.* |

## 6 · Components

| Part | Group | What it is for |
|---|---|---|
| AIMark | AI *new* | The mark, the avatar, the entry point |
| AIButton | AI *new* | Ask Aurelle to do one thing; rest, working, disabled |
| AILabel | AI *new* | Attribution tags, untouched-text highlight, disclosure |
| CitationPill | AI *new* | Numbered sources linked to records |
| AIStates | AI *new* | Thinking, streaming, partial, error, can't, stopped |
| InlineSuggestion | AI *new* | Ghost text and tracked changes |
| FeedbackBar | AI *new* | Useful or not, copy, regenerate, why |
| Confidence | AI *new* | Sure, likely, unsure, with the reason |
| ReviewBeforeSend | AI *new* | Confirm every action, then undo |
| AIChangeLog | AI *new* | What changed, who approved, revert |
| Composer · AssistantMessage · ThinkingSteps | Chat | Prompt input, chat bubble, agent-step timeline |
| SuggestionCard · SignalCard | Cards · Insight | The one tinted AI card; an AI signal |
| CopilotPane | Panes | Ask Aurelle beside the work |

Behaviours live in `components/bundle.js` (`window.AurelleAI`, wired into `AurelleOrbit.init`): `data-ai="work | ghost | diff | fb | cite | review | log"`.

**SlopCheck covers this section too:** V5 fails champagne outside AI, V7 fails a typed ✦, and V13 fails an AI button dressed as the primary action.
