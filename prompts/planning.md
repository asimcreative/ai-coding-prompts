# Planning

Prompts for the work before the code: turning vague requests into specifications, breaking features into tasks, estimating honestly, finding risks early and cutting scope to something shippable.

## Break a feature into tasks

**When to use:** When a feature is too big to start on directly and you need a list of small, ordered, shippable tasks.

**Prompt:**

```text
Break this feature into development tasks:

{{feature_description}}

Codebase context: {{codebase_context}} (or explore the repository to find where this fits)

Rules for tasks:
- Each task is completable and reviewable in at most {{max_task_size}} (for example half a day)
- Each task leaves the app working, so tasks can be merged one by one (use feature flags if needed)
- Order by dependency; mark tasks that can be done in parallel
- Include the unglamorous work: migrations, seed data, permissions, emails, admin screens, tests, documentation, deployment steps

For each task: title, description, files or areas likely affected, acceptance criteria, and dependencies.
Finish with open questions that block any task.
```

**Tips and variations:**

- Ask for the output as a Markdown checklist or CSV to paste into your issue tracker.
- If the first task is not obvious, ask for a "walking skeleton" task that connects every layer with minimal functionality.

**Good output looks like:**

- No task is vaguer than "build the backend".
- Testing and deployment work appear as tasks, not as an afterthought.

## Estimate a feature with honest ranges

**When to use:** When a client or manager asks "how long will this take?" and you want an estimate you can defend.

**Prompt:**

```text
Help me estimate this work:

{{work_description}}

Context: {{context}} (team experience with the stack, existing code quality, third-party integrations, who provides content or designs)

1. Break it into tasks (if not already broken down).
2. For each task give three estimates in hours: optimistic, likely, pessimistic, and the main reason it could take longer.
3. Calculate an expected total (for example using (optimistic + 4 x likely + pessimistic) / 6) and a range.
4. List the assumptions the estimate depends on. These go into the proposal.
5. List what is explicitly NOT included.
6. Identify the two or three biggest uncertainties and suggest how to reduce them (a spike, a question to the client, a prototype).

Be realistic about overhead: communication, code review, testing, deployment, bug fixing after feedback.
```

**Tips and variations:**

- Compare against actual times from similar past projects if you track them; that beats any formula.
- Quoting a range with clear assumptions protects both you and the client when requirements change.

## Turn a vague client request into a specification

**When to use:** When a client sends a short message like "we need a booking system" and you need something concrete to quote and build from.

**Prompt:**

```text
A client sent this request:

---
{{client_request}}
---

What I know about the client: {{client_context}} (industry, size, current website or systems, budget range if known)

Produce a draft specification:
1. Problem statement: what the client is trying to achieve, in their terms.
2. Users and roles.
3. Core user flows, step by step, for each role.
4. Functional requirements as a numbered list, each marked Must, Should or Could.
5. Non-functional requirements: performance, security, accessibility, languages, devices, hosting.
6. Integrations (payment gateways, couriers, SMS, accounting software) and what each requires from the client.
7. Out of scope (explicitly).
8. Assumptions I am making.
9. Questions for the client, grouped by topic and ordered by importance.

Keep the language plain so the client can read and confirm it.
```

**Tips and variations:**

- Send the questions section to the client before quoting; their answers often change the scope significantly.
- The "out of scope" section prevents the most painful disagreements later.

## Write user stories with acceptance criteria

**When to use:** When a feature needs to be written up as stories for a backlog, with testable acceptance criteria.

**Prompt:**

```text
Write user stories for: {{feature_description}}

Users and roles: {{roles}}

For each story:
- "As a [role], I want [capability], so that [benefit]"
- Acceptance criteria in Given / When / Then form, including at least one unhappy path (invalid input, no permission, empty state)
- Notes: design references, analytics events, edge cases, out of scope

Keep each story small enough for one developer to finish in a few days. Split stories that combine several capabilities. Flag any story whose benefit is unclear.
```

**Tips and variations:**

- Given / When / Then criteria translate almost directly into feature tests.
- Ask for the stories ordered so the first one delivers a usable, if minimal, slice.

## Run a pre-mortem on a project

**When to use:** Before starting a significant project, to surface risks while they are still cheap to address.

**Prompt:**

```text
Imagine it is {{future_date}} and this project has failed badly:

{{project_description}}

Team and constraints: {{constraints}}

1. Write the most plausible story of why it failed, in one paragraph.
2. List 10 specific risks that could cause failure, across technical, client and communication, scope, third-party, people, and operational categories.
3. For each risk: likelihood (low/medium/high), impact (low/medium/high), an early warning sign, and a mitigation we can do now.
4. Highlight the three risks to address this week.
```

**Tips and variations:**

- Third-party dependencies (payment gateway approvals, client content delivery, app store reviews) are frequent hidden schedule risks.
- Revisit the list at each milestone; early warning signs only help if someone looks for them.

## Cut scope to a minimum viable release

**When to use:** When a project is too big for the deadline or budget and you need to decide what ships first.

**Prompt:**

```text
We cannot build everything by {{deadline}} with {{capacity}}. Here is the full feature list:

{{feature_list}}

The core goal of the release: {{core_goal}}

1. Identify the smallest set of features that achieves the core goal for real users.
2. For each remaining feature: defer, simplify (describe the simpler version), or replace with a manual process for now.
3. Point out dependencies that force some features into the first release.
4. Estimate whether the reduced scope fits the deadline, using rough sizes.
5. Draft a short message I can send the client explaining the phased plan in terms of their goals, not our constraints.
```

**Tips and variations:**

- Manual processes (an admin emails a report instead of a dashboard) are often the best first version.
- Get the client to agree on the core goal in one sentence before discussing features.

## Plan a technical spike

**When to use:** When an estimate or decision depends on something unknown (an unfamiliar API, a performance question, a library's limits) and you need to find out quickly.

**Prompt:**

```text
I need a time-boxed spike to answer this question: {{question}}

Context: {{context}}
Time box: {{time_box}}

Plan the spike:
1. The exact questions to answer, and what answer would change our plan.
2. The smallest experiment for each question (a script, a prototype endpoint, a benchmark), with steps.
3. What to measure or observe, and the success criteria.
4. What to deliberately skip (production quality, tests, UI polish).
5. The format for reporting results: findings, recommendation, remaining unknowns, and an updated estimate.

Remind me that spike code is throwaway unless we decide otherwise.
```

**Tips and variations:**

- Run the spike in a separate branch or scratch project so throwaway code does not leak into production.
- Agree beforehand which result would make you choose a different approach.

## Compare technical options with a decision matrix

**When to use:** When choosing between options (Laravel vs Next.js back end, WooCommerce vs Shopify, shared hosting vs VPS) for a specific project.

**Prompt:**

```text
Help me choose between these options for {{project_description}}:

Options: {{options}}

Constraints and priorities: {{priorities}} (for example budget, time to launch, client's ability to self-manage, team skills, expected growth, hosting in a particular region)

1. List the criteria that matter for this project, with a weight for each based on my priorities.
2. Score each option per criterion (1-5) with a one-line justification. Be specific to this project, not generic.
3. Show the weighted totals in a table.
4. Describe the situations in which the lower-scoring option would be the better choice.
5. Give your recommendation and the main risk of choosing it.

If a criterion depends on facts you are unsure about (pricing, feature limits), say so; those change over time and I will verify them.
```

**Tips and variations:**

- Platform pricing and plan limits change often; verify them on the vendor's site before putting them in a proposal.
- Total cost of ownership over two or three years (hosting, apps or plugins, maintenance) often decides it.

## Plan a week of work from a backlog

**When to use:** At the start of a week, when you have more tasks than time across several projects or clients.

**Prompt:**

```text
Here is my backlog across projects:

{{backlog}}

Available time this week: {{available_hours}} hours. Fixed commitments: {{fixed_commitments}}.
Deadlines and client priorities: {{priorities}}

1. Flag anything urgent or blocking other people (client waiting, production bug, dependency for a teammate).
2. Propose a plan for the week: what to do each day, with realistic time blocks and buffer for interruptions (leave at least 20 percent unplanned).
3. Group similar work to reduce context switching.
4. List what will NOT get done this week, and draft short messages to set expectations with anyone affected.
```

**Tips and variations:**

- Paste the list straight from your tracker; it does not need to be tidy.
- The "what will not get done" messages are often the most valuable output.
