# Documentation

Prompts for documentation people actually read: READMEs, API references, architecture decision records, changelogs, runbooks and client handover notes. The recurring rule is "document from the code, not from memory", so the assistant reads the source before writing.

## Write a project README

**When to use:** When a project has no README, or the existing one is out of date and new developers keep asking the same questions.

**Prompt:**

```text
Write a README.md for this project. Read the code, manifests, scripts and config first; do not invent features.

Audience: {{audience}} (for example new team members, open-source users, the client's future developers).

Sections:
1. Name and a one-sentence description of what it does and for whom
2. Key features (only ones that exist in the code)
3. Requirements with versions
4. Installation and local setup, as numbered, copy-pasteable commands
5. Configuration: every environment variable by name with a description (no real values)
6. Usage: the most common tasks with examples
7. Running tests and linters
8. Deployment, briefly, or a link to deployment docs
9. Project structure: the key directories only
10. Contributing and licence, if relevant

Keep it scannable. Mark anything you could not confirm from the code with "TODO: confirm".
```

**Tips and variations:**

- Follow the setup steps yourself in a clean environment (or a fresh container) to catch missing steps.
- For packages, put a minimal usage example near the top; people decide in the first screen.

**Good output looks like:**

- Every command in the README exists in the project's scripts or tooling.
- Environment variables match the example env file exactly.

## Generate API documentation from the code

**When to use:** When an API has no reference documentation, or the docs have drifted from the implementation.

**Prompt:**

```text
Document the API endpoints in {{routes_location}} by reading the routes, controllers, validation rules, resources or serializers, and middleware.

For each endpoint:
- Method and path
- Purpose in one sentence
- Authentication and authorization required
- Path, query and body parameters: name, type, required or optional, validation rules, example value
- Response: status codes, and an example success body derived from the resource or serializer
- Error responses with example bodies (validation, unauthorised, forbidden, not found)
- Rate limits, pagination and sorting if applicable

Output format: {{output_format}} (for example Markdown grouped by resource, or an OpenAPI 3 YAML file).
Flag endpoints where behaviour is unclear or inconsistent with others.
```

**Tips and variations:**

- OpenAPI output can feed tools that render interactive docs and generate client SDKs.
- The "inconsistent" flags are a free API design review.

## Write an architecture decision record

**When to use:** When the team makes a significant technical decision (framework, database, hosting, auth approach) that future developers will question.

**Prompt:**

```text
Write an Architecture Decision Record (ADR) for this decision:

Decision: {{decision}}
Context and constraints: {{context}}
Options we considered: {{options}}

Use this structure:
# ADR-{{adr_number}}: {{adr_title}}
Status: {{status}}
Date: {{date}}
## Context
The forces at play: requirements, constraints, team skills, budget, deadlines.
## Options considered
Each option with honest pros and cons.
## Decision
What we chose, in one or two sentences.
## Consequences
Positive, negative and neutral consequences, including what becomes harder, and what would make us revisit this decision.

Keep it under one page. Write it so someone joining in two years understands why, not just what.
```

**Tips and variations:**

- Store ADRs in the repository (for example `docs/adr/`) and never edit old ones; supersede them with a new ADR instead.
- "What would make us revisit this" is the most useful line for future readers.

## Draft a changelog from git history

**When to use:** When preparing a release and you need user-facing release notes from a pile of commits.

**Prompt:**

```text
Draft a changelog entry for version {{version}} from the commits between {{previous_tag}} and {{current_ref}} (`git log {{previous_tag}}..{{current_ref}}`), plus merged PR titles if available.

Format: Keep a Changelog style, with sections Added, Changed, Deprecated, Removed, Fixed, Security (omit empty ones).

Rules:
- Write for users of the product or package, not developers of it: describe effects, not implementation
- Merge related commits into one entry; drop internal-only changes (refactors, CI, typo fixes) unless they affect users
- Put breaking changes first, marked clearly, with migration instructions
- Reference PR or issue numbers if present in the commit messages

List any commits you were unsure how to classify.
```

**Tips and variations:**

- Conventional commit prefixes (feat, fix) make classification more reliable, but still ask for user-facing wording.
- For client projects, ask for a second, non-technical version for the client update email.

## Add comments and docblocks to complex code

**When to use:** When a module works but is hard to understand, and comments would help the next person (including you in six months).

**Prompt:**

```text
Add documentation comments to {{file_or_module}}.

Rules:
- Docblocks for public classes and methods: purpose, parameters, return values, exceptions thrown, in the project's existing style ({{doc_style}}, for example PHPDoc or JSDoc)
- Inline comments only where the code cannot explain itself: why something is done, business rules, workarounds with a link to the reason, non-obvious performance decisions
- No comments that restate the code ("increment i")
- Where a comment would be long, consider whether a better name or a small extracted function would remove the need, and suggest it instead

Do not change any code behaviour. Show the diff.
```

**Tips and variations:**

- Typed signatures make many parameter docblocks redundant; ask the assistant to skip comments that only repeat types.
- Business rules ("orders over the limit need manual approval because of the payment provider's rules") are the most valuable comments.

## Write a runbook for an operational task

**When to use:** When a recurring or emergency task (restoring a backup, rotating keys, clearing a stuck queue) lives only in one person's head.

**Prompt:**

```text
Write a runbook for: {{operational_task}}

Environment: {{environment_description}}
How it is done today (rough notes): {{current_notes}}

Structure:
1. When to use this runbook (symptoms or triggers)
2. Prerequisites: access needed, tools, who to inform before starting
3. Steps: numbered, each with the exact command or click path, the expected result, and what to do if the result differs
4. Verification: how to confirm the task succeeded
5. Rollback: how to undo it
6. Escalation: when to stop and who to contact (by role)

Use placeholders for hostnames and credentials; never include real secrets. Flag any step in my notes that looks risky or unclear.
```

**Tips and variations:**

- Have someone other than the author follow the runbook once; the gaps show up immediately.
- Keep runbooks next to the code or in the team wiki, and date the last review.

## Client handover document

**When to use:** At the end of a client project, so the client (or their next developer) can run and maintain what you built.

**Prompt:**

```text
Write a handover document for the client {{client_name}} for the project {{project_name}}.

Project facts: {{project_facts}} (hosting, domains, services, integrations, admin areas, scheduled tasks)

Two parts:
Part 1, for the client (non-technical):
- What was delivered, in plain language
- How to do common tasks in the admin (with steps)
- Accounts and services they own and must keep paying for, with renewal reminders (domain, hosting, SSL if not automatic, third-party subscriptions)
- Who to contact for what, and what is covered by support

Part 2, for a future developer:
- Architecture overview and repository location
- Setup and deployment steps
- Environment variables by name and where secrets are stored (not the secrets themselves)
- Known issues and limitations, and recommended next improvements

Avoid jargon in Part 1. Do not include passwords; state that credentials are shared separately through a secure channel.
```

**Tips and variations:**

- A clear list of renewals (domain, hosting, paid plugins and apps) prevents the most common post-handover emergency.
- Ask for a one-page summary version for the client's management.

## Document a module with a diagram

**When to use:** When a part of the system (checkout flow, sync job, auth) is complex enough that a diagram would save explanations.

**Prompt:**

```text
Document how {{module_or_flow}} works, by reading the code.

1. A short overview: purpose, entry points, and the main components involved.
2. A Mermaid diagram of the flow: a sequence diagram for request or event flows, or a flowchart for decision-heavy logic. Use real class, job and service names from the code.
3. A table of the components: name, file path, responsibility.
4. Failure points: what happens when each external dependency fails, and where that is handled.
5. Configuration that changes behaviour, by name.

Keep the diagram readable: at most about 15 nodes. Split into two diagrams if needed.
```

**Tips and variations:**

- GitHub and many documentation tools render Mermaid diagrams directly in Markdown.
- Regenerate the diagram when the flow changes; an outdated diagram is worse than none.

## Check documentation for drift after a change

**When to use:** After a feature or refactor, to find documentation that is now wrong.

**Prompt:**

```text
The changes in `git diff {{base_branch}}...HEAD` may have made documentation out of date.

1. Search the docs (README, docs folder, code comments, docblocks, API docs, example env file, CHANGELOG) for references to anything the diff changed: names, commands, config keys, endpoints, behaviour.
2. List each outdated passage with file and line, why it is now wrong, and the corrected text.
3. List new behaviour in the diff that is not documented anywhere and suggest where it belongs.

Apply only after I confirm.
```

**Tips and variations:**

- Running this as part of your pre-merge self-review keeps docs honest with little effort.
- Ask it to include the example env file explicitly; new variables are often forgotten there.
