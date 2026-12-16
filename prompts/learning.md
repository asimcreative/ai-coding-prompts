# Learning

Prompts for understanding unfamiliar code and technologies: mapping a new codebase, tracing requests, writing onboarding guides, and learning in a way that builds real understanding rather than copy-paste dependence.

## Explain an unfamiliar codebase

**When to use:** On your first day with a new project, or when inheriting a client codebase with no documentation.

**Prompt:**

```text
I am new to this codebase. Explore it and give me a map.

1. What the application does and who uses it, inferred from routes, models, views and README.
2. Tech stack and versions (from manifests and lock files).
3. Architecture: how a request flows through the system, main layers, and where business logic lives.
4. The 10 most important files or directories to understand first, with one line each on why.
5. Domain glossary: project-specific terms, model names and abbreviations, and what they mean.
6. Conventions I should follow (naming, patterns, testing style), with an example file for each.
7. Anything surprising, risky or unusual (custom frameworks, magic, global state, dead code areas).

My background: {{my_background}}. Explain at that level and relate unfamiliar patterns to what I know.
```

**Tips and variations:**

- Follow up with "trace one real request" (the next prompt) to make the map concrete.
- Save the useful parts as notes, or as a draft project instruction file for your AI tool.

**Good output looks like:**

- Real file paths and class names throughout, not generic architecture descriptions.
- Clearly separates what it confirmed from the code and what it inferred.

## Trace a request from start to finish

**When to use:** When you need to understand exactly what happens when a user does something, for debugging or before changing it.

**Prompt:**

```text
Trace what happens when {{user_action}} (for example a customer submits the checkout form).

Follow the code from the entry point to the response and list each step in order:
- File and function or method
- What it does, in one line
- Data read or written (tables, cache keys, sessions, files)
- Side effects: events, jobs, emails, external API calls
- Where it can fail and what happens then

Include middleware, validation, authorization, model events and observers, and queued work that happens after the response. End with a short sequence diagram in Mermaid syntax.
```

**Tips and variations:**

- Model events, observers and listeners are easy to miss; ask specifically for "anything that runs implicitly".
- Use this before changing a flow to find hidden side effects.

## Write an onboarding guide for new developers

**When to use:** When a new developer (or contractor) is joining and you want them productive in days, not weeks.

**Prompt:**

```text
Write an onboarding guide for a developer joining this project. Explore the repository to ground everything in the real code.

Audience: {{audience}} (for example a mid-level Laravel developer new to this domain)

Sections:
1. What we are building and for whom (one paragraph)
2. Day 1: access needed (by system name, not credentials), local setup steps, how to run the app and the tests
3. Architecture overview with the key directories
4. How we work: branching, commits, code review, deployment, definition of done
5. A guided tour: three real files to read in order, and what to notice in each
6. A good first task: suggest two small, low-risk improvements from the codebase that would teach the main patterns
7. Glossary of domain terms
8. Who to ask about what (by role)

Mark anything you could not confirm with "TODO: confirm".
```

**Tips and variations:**

- Ask the newest team member to follow the guide and fix whatever was wrong; they are the best tester.
- Keep it in the repository so it changes with the code.

## Explain a piece of code line by line

**When to use:** When you have found code you do not understand (a regex, a complex query, clever functional code, unfamiliar syntax).

**Prompt:**

```text
Explain this {{language}} code to me:

{{code}}

1. What it does overall, in one or two sentences.
2. A line-by-line or block-by-block explanation, including any unfamiliar syntax or language features.
3. Example inputs and the outputs they produce, including an edge case.
4. Anything risky, buggy or surprising about it.
5. A simpler or more readable version, if one exists, that behaves the same.

My level: {{my_level}}.
```

**Tips and variations:**

- For regular expressions, ask for a table of each part of the pattern and test strings that match and do not match.
- Ask for references to official documentation for any language feature you want to read more about.

## Learn a new framework through one you know

**When to use:** When moving to a new stack (for example Laravel to Next.js, React to Vue, WordPress to Shopify) and you want to map existing knowledge across.

**Prompt:**

```text
I know {{known_stack}} well and I am learning {{new_stack}}.

1. Map the core concepts: for each concept in {{known_stack}} (routing, controllers, models and ORM, templates, middleware, validation, auth, queues, configuration, testing, deployment), give the closest equivalent in {{new_stack}}, and say where the analogy breaks down.
2. The three biggest mindset differences I need to adjust to.
3. Common mistakes developers coming from {{known_stack}} make in {{new_stack}}.
4. A small project that would exercise the most important concepts, broken into steps.

Base this on the current version of {{new_stack}}. If something changed recently or you are unsure about the current API, say so and point me to the official documentation.
```

**Tips and variations:**

- Frameworks evolve quickly; verify version-specific details in the official docs rather than trusting any summary, including this one.
- Build the small project yourself; reading explanations is not the same as learning.

## Check my understanding with questions

**When to use:** After reading code or docs, to test whether you really understood them, without the assistant just giving answers.

**Prompt:**

```text
I have just studied {{topic_or_code_area}}. Quiz me to check my understanding.

Rules:
- Ask one question at a time and wait for my answer.
- Mix question types: explain why, predict the output, find the bug, what would happen if.
- Start easy and get harder based on how I answer.
- After each answer, tell me what was right, what was missing or wrong, and point me to the exact file, line or documentation section to review.
- After 8 questions, summarise my weak spots and suggest what to study next.

Do not reveal answers before I attempt them.
```

**Tips and variations:**

- Point it at your own codebase ("questions about how our checkout works") for onboarding.
- Useful before interviews or certification exams, too.

## Make a learning plan for a technology

**When to use:** When you want to learn a technology properly for work, with limited time each week.

**Prompt:**

```text
Make a learning plan for {{technology}}.

My current level: {{current_level}}
Goal: {{goal}} (for example build and deploy a production app, pass an interview, maintain an existing codebase)
Time available: {{hours_per_week}} hours per week for {{weeks}} weeks

Plan:
- Weekly milestones, each with a concrete thing I will have built or be able to do
- For each week: concepts to learn, a hands-on exercise, and how to check I have learned it
- Prefer official documentation and primary sources; for any other resources, describe the kind of resource rather than inventing titles or links
- Build towards one portfolio-worthy project by the end

Keep it realistic for the time available.
```

**Tips and variations:**

- Assistants sometimes invent course names or URLs; that is why the prompt asks for resource types instead.
- Revisit the plan every two weeks and adjust based on what was harder than expected.

## Review my code as a mentor

**When to use:** When you want feedback that teaches you, not just a list of fixes, for example on a side project or practice exercise.

**Prompt:**

```text
Review this code as a supportive senior developer mentoring me:

{{code_or_file}}

Context: {{context}} (what it should do, my experience level)

1. Start with what is done well and why it is good.
2. The three most important improvements, each with: what to change, why it matters (the principle behind it), and a small example.
3. One concept I should study next based on this code, with an explanation of how it would have helped here.
4. Questions that make me think about trade-offs I may not have considered.

Do not rewrite the whole thing for me. Show small examples only, so I make the changes myself.
```

**Tips and variations:**

- "Do not rewrite it for me" is the key line; the learning happens when you make the change.
- After applying the feedback, ask for a second review focused only on the changes.
