# Agency and Client Work

Prompts for freelancers and agency developers: proposals, scope questions, status updates, explaining bugs and delays in plain language, change requests and difficult conversations. Always review client-facing text before sending; you are accountable for every promise in it. Leave out personal data the assistant does not need.

## Write a client proposal

**When to use:** When you have understood a client's needs and need a clear, professional proposal to send.

**Prompt:**

```text
Write a project proposal for {{client_name}}.

What they need: {{requirements_summary}}
Our approach: {{approach}}
Timeline: {{timeline}}
Pricing: {{pricing}} (fixed, milestones, or hourly with an estimate range)
Our relevant experience: {{experience}}

Structure:
1. Understanding of your goals (in the client's words, showing we listened)
2. Proposed solution, in plain language, with the key features
3. Deliverables (concrete list)
4. Timeline with milestones and what we need from the client at each one (content, approvals, access)
5. Investment: price, payment schedule, what is included
6. Assumptions and exclusions
7. After launch: warranty period and support or maintenance options
8. Next steps

Tone: confident, friendly, no jargon, no exaggerated claims. Keep it to about two pages.
```

**Tips and variations:**

- The client's responsibilities (content, approvals, access) belong in the timeline; late content is the most common cause of delays.
- Exclusions and assumptions are where future disputes are prevented; take them from your spec.

**Good output looks like:**

- A non-technical reader understands what they get, when, and for how much.
- Every promise in it is something you actually intend to deliver.

## Scope clarification questions for a client

**When to use:** Before quoting or starting, when a request leaves important decisions open and you need answers from a non-technical client.

**Prompt:**

```text
A client asked for: {{client_request}}

Write a short, friendly message with the questions I need answered before I can give an accurate quote.

Rules:
- At most 10 questions, grouped under simple headings (for example Your customers, Content, Payments and delivery, Admin and reports, Timeline and budget)
- Plain language, no technical terms; where a choice exists, offer two or three options with a one-line explanation each
- Ask about things that change cost or timeline significantly first
- Mention what I will assume if they do not have an answer yet
- End with a clear next step

Also give me a separate internal list of technical questions I should answer myself (not ask the client).
```

**Tips and variations:**

- Offering options ("A: customers pay online, B: cash on delivery, C: both") gets faster, clearer answers than open questions.
- Combine with [Turn a vague client request into a specification](planning.md#turn-a-vague-client-request-into-a-specification) once you have answers.

## Weekly project update email

**When to use:** When sending a regular status update to a client and you want it clear, short and honest.

**Prompt:**

```text
Write a weekly project update email to {{client_name}} for {{project_name}}.

This week's notes (rough): {{notes}}
Planned for next week: {{next_week}}
Blockers or things we need from the client: {{client_actions}}
Overall status: {{status}} (on track, at risk, or delayed, and why)

Structure:
- One-line summary with the overall status
- Done this week (3-6 bullets, in terms of what the client can see or use)
- Next week
- What we need from you, with dates
- Risks or changes, stated plainly with what we are doing about them

Under 200 words. Friendly and direct. No technical jargon; translate technical work into business outcomes.
```

**Tips and variations:**

- Put "what we need from you" near the top if the client is the blocker.
- Bad news is better delivered early, with a plan; ask for that framing when status is "at risk".

## Explain a bug to a client in plain language

**When to use:** When a bug affected a client's site or customers and you need to explain what happened without jargon or excuses.

**Prompt:**

```text
Write a message to {{client_name}} about this issue.

Technical summary: {{technical_summary}}
Impact: {{impact}} (who was affected, for how long, any data or orders affected)
Status: {{status}} (fixed, workaround in place, or under investigation)
Prevention: {{prevention}}

Structure:
1. What happened, in one or two plain sentences
2. Who was affected and how
3. What we have done (and anything the client needs to do, such as contacting affected customers)
4. What we are doing so it does not happen again
5. When they will hear from us next, if it is not fully resolved

Tone: honest, calm, accountable. No blame on third parties unless it is a fact relevant to the client, and no technical terms without a short explanation.
```

**Tips and variations:**

- If orders, payments or personal data were affected, say so clearly and early; clients find out anyway.
- Ask for a short version for WhatsApp and a fuller version for email.

## Respond to a change request

**When to use:** When a client asks for something outside the agreed scope and you need to respond without damaging the relationship.

**Prompt:**

```text
The client asked for this change: {{change_request}}

Agreed scope (relevant part): {{agreed_scope}}
Impact of the change: {{impact}} (extra hours, timeline shift, technical risk)
Our rate or pricing: {{pricing}}

Write a reply that:
- Acknowledges the request positively and shows we understand why they want it
- Explains clearly that it is outside the agreed scope, referencing the agreement politely
- Gives options: (a) add it now with the cost and timeline impact, (b) schedule it for a later phase, (c) a simpler alternative within scope, if one exists
- Asks them to choose, and says we will continue with the current plan until they confirm

Keep it short, warm and non-defensive.
```

**Tips and variations:**

- Small, cheap changes can be goodwill; say so explicitly ("no charge this time") so it does not set an expectation.
- Always get the decision in writing before starting extra work.

## Polite reminder for an overdue invoice

**When to use:** When a client invoice is overdue and you need to follow up firmly without sounding hostile.

**Prompt:**

```text
Write a payment reminder to {{client_name}} for invoice {{invoice_number}} for {{amount}}, due on {{due_date}}, now {{days_overdue}} days overdue.

This is reminder number {{reminder_number}}. Relationship context: {{relationship_context}}.

Tone by reminder number:
- 1: friendly and assumes an oversight
- 2: polite but direct, asks for a payment date
- 3: firm, references the payment terms, and states the next step (for example pausing work) without threats

Include the invoice details and payment methods ({{payment_methods}}), and keep it under 120 words.
```

**Tips and variations:**

- State consequences that are in your contract, and only those.
- Do not put full bank details in prompts you share with third-party tools if you can avoid it; add them yourself before sending.

## Explain a delay or technical decision to a client

**When to use:** When a timeline slips or you made a technical choice the client may question, and you need to explain it in business terms.

**Prompt:**

```text
I need to explain this to {{client_name}}: {{situation}}

Technical reason: {{technical_reason}}
Effect on them: {{effect}} (new date, cost, or trade-off)
What we are doing: {{plan}}

Write a message that:
- Leads with the effect on them, not the technical story
- Explains the reason in one or two sentences with a simple analogy if helpful
- Shows the options considered and why this one serves their goals
- Gives a clear new commitment and how we will keep them updated
- Takes responsibility where it is ours

Under 200 words, no jargon.
```

**Tips and variations:**

- Clients care about "what does this mean for me" first; the technical reason is supporting detail.
- Do not promise a new date you are not confident about; give a range and a date when you will confirm.

## Offer a maintenance or support plan

**When to use:** Near the end of a project, when proposing ongoing maintenance to the client.

**Prompt:**

```text
Write a short maintenance plan offer for {{client_name}}, whose {{project_type}} we just delivered.

What the site depends on: {{dependencies}} (for example WordPress core, plugins and licences, Laravel and packages, hosting, SSL, third-party APIs)
Plans we offer: {{plans}} (what is included in each, response times, price)

Structure:
1. Why maintenance matters for this specific site (security updates, backups, compatibility, small changes), with concrete examples rather than fear
2. The plans in a simple comparison table
3. What happens without a plan (they can still request paid help, at what rate and response time)
4. How to start

Friendly and factual. No scare tactics.
```

**Tips and variations:**

- Be specific about response times and what counts as "small changes"; vague plans cause friction.
- List what is not included (new features, third-party outages) to set expectations.

## Turn meeting notes into action items

**When to use:** After a client call or meeting, to send a clear summary with decisions and next steps.

**Prompt:**

```text
Here are my rough notes from a meeting with {{client_name}} on {{meeting_date}}:

{{meeting_notes}}

Produce:
1. A short summary (3-5 bullets) of what was discussed
2. Decisions made (only what was actually decided)
3. Action items in a table: Action | Owner (us or client, by role) | Due date
4. Open questions that still need an answer, and from whom
5. A ready-to-send follow-up email containing the above, asking the client to reply if anything is incorrect

Do not invent decisions or dates that are not in the notes; mark unclear items with "to confirm".
```

**Tips and variations:**

- Sending this within a few hours of the meeting creates a written record that prevents "we never agreed to that".
- If you record meetings and use transcripts, get the client's consent first and remove personal details you do not need.

## Respond to an unhappy client

**When to use:** When a client sends an angry or disappointed message and you need to respond calmly and constructively.

**Prompt:**

```text
A client sent this message:

---
{{client_message}}
---

The facts from my side: {{facts}}
What I can offer: {{possible_remedies}}

1. Briefly analyse the message: what are they actually upset about, what do they need, and what parts are fair criticisms?
2. Write a reply that:
   - Acknowledges their frustration without being defensive or over-apologetic
   - Addresses each valid concern specifically
   - Corrects factual misunderstandings politely, with evidence where possible
   - Proposes a concrete next step or remedy and a time frame
   - Offers a call if the issue is complex
3. Note anything I should not put in writing, or should check before sending.

Keep the reply under 200 words.
```

**Tips and variations:**

- Wait before sending; read the reply again after a break.
- If the relationship is at risk, a short call often resolves more than a long email.
