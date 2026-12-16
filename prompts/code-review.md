# Code Review

Prompts for reviewing changes before they merge: security, performance, readability, API contracts, and writing the pull request description. They assume the assistant can run `git` in your repository; in plain chat, paste the diff instead.

## Security review of a diff

**When to use:** Before merging any change that touches authentication, authorization, user input, file handling, payments or database queries.

**Prompt:**

```text
Do a security review of the changes between {{base_branch}} and the current branch (`git diff {{base_branch}}...HEAD`). The application is a {{app_description}} built with {{stack}}.

Look specifically for:
- Injection: SQL (raw queries, string-built WHERE clauses), command, template, header
- XSS: unescaped output, raw HTML rendering, user content in attributes or scripts
- Broken access control: missing authorization checks, IDOR (IDs taken from the request without ownership checks), mass assignment
- Authentication and session issues: weak token handling, missing CSRF protection, insecure cookies
- File uploads: type and size validation, storage location, executable uploads, path traversal
- Secrets: keys, tokens or passwords in code, config or logs
- Sensitive data exposure: personal data in logs, verbose error messages, over-broad API responses
- Insecure defaults introduced in config

For each finding output:
- Severity (critical/high/medium/low) and a one-line title
- File and line
- A realistic exploit scenario in 1-2 sentences
- The fix, as a code snippet in the project's style

Do not report theoretical issues without a plausible path to exploitation. If you find nothing serious, say so and list what you checked.
```

**Tips and variations:**

- Add your framework's protections so it does not flag false positives, for example "Blade's escaped output and Laravel's CSRF middleware are in use".
- For a full-repository audit instead of a diff, scope it by area ("only `app/Http/Controllers/Api`") or the review will be shallow.
- Treat the output as a lead list, not a guarantee. Confirm each finding by reading the code or writing a failing test.

**Good output looks like:**

- Each finding has an exploit path you can reproduce.
- Fixes use the framework's built-in mechanisms (policies, prepared statements, escaping helpers) rather than hand-rolled ones.

## Performance review of a change

**When to use:** When a change touches hot paths, loops over database results, list endpoints, or anything that runs per request or per item.

**Prompt:**

```text
Review `git diff {{base_branch}}...HEAD` for performance problems. Expected scale: {{scale}} (for example rows per table, requests per minute, items per page).

Check for:
- N+1 queries and queries inside loops
- Missing pagination or unbounded result sets
- Loading full models or rows when only a few columns or a count are needed
- Missing indexes implied by new WHERE, ORDER BY or JOIN clauses
- Repeated expensive work that could be cached or computed once
- Synchronous work (emails, API calls, image processing) that belongs in a queue
- Front end: large bundles, unnecessary re-renders, unoptimised images, layout shift

For each issue: file and line, why it is slow at the stated scale, estimated impact (low/medium/high), and the fix.
Finish with what you would measure to confirm (a query log, a profiler, an EXPLAIN, a Lighthouse run).
```

**Tips and variations:**

- Scale matters: a query in a loop over 5 settings rows is fine; over 5,000 orders it is not. Always give realistic numbers.
- Pair with [Index recommendations from EXPLAIN output](database.md#index-recommendations-from-explain-output) once you have a suspect query.

## Readability and maintainability review

**When to use:** When code works but you want it easier for the next developer to understand and change.

**Prompt:**

```text
Review {{file_or_diff}} for readability and maintainability. Our conventions: {{conventions}}.

Comment on:
- Names that do not say what something is or does
- Functions doing more than one thing, or longer than about 40 lines
- Deep nesting that early returns would flatten
- Duplicated logic that should be shared, and premature abstractions that should be inlined
- Comments that explain what instead of why, or that are out of date
- Magic numbers and strings that should be named constants or enums
- Inconsistency with the surrounding code

Rank suggestions by value. For the top five, show before and after snippets. Do not suggest changes that are purely a matter of taste unless they fix inconsistency with existing code.
```

**Tips and variations:**

- "Do not change behaviour" is implied, but say it explicitly if you will let the assistant apply the suggestions.
- Ask for "only blockers and majors" on a busy day to avoid nitpick lists.

## Write a pull request description from the diff

**When to use:** When your branch is ready and you want a clear PR description that reviewers can act on.

**Prompt:**

```text
Write a pull request description for the changes in `git diff {{base_branch}}...HEAD` and the commit messages in `git log {{base_branch}}..HEAD`.

Related ticket: {{ticket_reference}}

Use this structure:
## What
One or two sentences on what changed, in plain language.
## Why
The problem or requirement this solves.
## How
Key implementation decisions, as bullets. Mention alternatives you rejected, if obvious from the code.
## How to test
Numbered steps a reviewer can follow, including setup (migrations, seeders, env vars by name only).
## Risk and rollout
Breaking changes, migrations, feature flags, anything to watch after deploy.
## Screenshots
Write "N/A" unless UI files changed, in which case list which screens need screenshots.

Keep it factual. Do not claim tests exist unless they are in the diff.
```

**Tips and variations:**

- Paste the ticket text into `{{ticket_reference}}` and the description will map changes to requirements.
- For tiny PRs, ask for "What" and "How to test" only.

**Good output looks like:**

- A reviewer can test the change from the "How to test" steps alone.
- Risks mention concrete things like "migration locks the orders table".

## Check a pull request against its requirements

**When to use:** When you want to confirm a change actually does what the ticket asked, nothing missing and nothing extra.

**Prompt:**

```text
Here are the requirements for this change:

---
{{requirements}}
---

Compare them against the implementation in `git diff {{base_branch}}...HEAD`.

Produce a table: Requirement | Implemented? (yes/partly/no) | Where (file:line) | Notes.
Then list:
1. Changes in the diff that no requirement asked for (scope creep), and whether they are risky.
2. Acceptance criteria that have no test covering them.
3. Edge cases implied by the requirements that the code does not handle.
```

**Tips and variations:**

- Works well for client work where "done" is defined by an agreed scope document.
- If requirements are vague, the "partly" rows become your list of questions for the client.

## Breaking change check for a public API

**When to use:** Before releasing changes to a REST/GraphQL API, a package, or any interface other code depends on.

**Prompt:**

```text
Analyse `git diff {{base_tag}}...HEAD` for changes that could break consumers of our {{api_type}} (for example REST API, PHP package, npm library, webhook payloads).

Report:
- Removed or renamed endpoints, routes, functions, classes, config keys, events or fields
- Changed request or response shapes: types, nullability, required fields, enum values, date formats
- Changed status codes, error formats or default behaviour
- Changed authentication or rate limits

For each: Breaking (yes/no/maybe), who is affected, and a backwards-compatible alternative if one exists (deprecate first, add a new field, version the endpoint).
Finish with a suggested semantic version bump and draft release notes for the breaking items.
```

**Tips and variations:**

- Include an example client or SDK call in the prompt if you have one; it helps the assistant judge real impact.
- For packages, ask it to also check the declared minimum PHP or Node version against new syntax used.

## Review error handling and logging

**When to use:** When a feature fails silently in production, or before shipping code that calls external services.

**Prompt:**

```text
Review the error handling and logging in {{scope}}.

Find:
- Exceptions that are caught and ignored, or caught too broadly
- External calls (HTTP, payment gateway, mail, storage) without timeouts, retries or failure handling
- Errors shown to users that leak internals (stack traces, SQL, file paths)
- Logs that include passwords, tokens, card data or personal data
- Missing context in logs (no IDs, so incidents cannot be traced)
- Places where a failure leaves data half-written (no transaction, no compensation)

For each: file and line, what happens today when it fails, what should happen, and the code change.
```

**Tips and variations:**

- Name your logging and error tracking setup ("Laravel log channel to daily files, Sentry in production") so suggestions fit it.
- Ask for a short table of "failure mode → user sees → we see in logs" to spot gaps quickly.

## Review a dependency upgrade

**When to use:** When bumping a framework or library version and you want to know what might break before running the upgrade.

**Prompt:**

```text
We are upgrading {{package_name}} from {{current_version}} to {{target_version}}.

1. Read the lock file and manifest to confirm the current version and what depends on this package.
2. Using the package's official upgrade guide or changelog (ask me to paste it if you cannot access it), list breaking changes between these versions.
3. Search our code for usages affected by each breaking change and list file:line for each.
4. Propose an upgrade plan: order of steps, code changes, config changes, and tests to run after each step.
5. Flag anything you are unsure about rather than guessing.
```

**Tips and variations:**

- Paste the official upgrade guide if the assistant has no web access; never rely on its memory of changelogs for exact version details.
- Upgrade one major version at a time for frameworks such as Laravel or Next.js.

**Good output looks like:**

- Every breaking change is tied to a concrete location in your code, or marked "not used".

## Look for race conditions and concurrency bugs

**When to use:** When code handles money, stock, counters, bookings or anything two users or two jobs might update at the same time.

**Prompt:**

```text
Review {{scope}} for concurrency problems. This code can run concurrently because: {{concurrency_context}} (for example multiple web workers, queue workers, cron overlap, double-clicked buttons, webhook retries).

Look for:
- Read-modify-write sequences without locking or atomic updates
- Check-then-act patterns (check stock, then decrement) that can interleave
- Non-idempotent handlers for webhooks, jobs or form submissions that may run twice
- Missing unique constraints that would catch duplicates at the database level
- Cache stampedes and shared temp files

For each issue, describe the interleaving step by step (Request A does X, Request B does Y...), then give a fix: atomic query, row lock, unique index, idempotency key, or job uniqueness.
```

**Tips and variations:**

- Ask for a test that reproduces the race (for example two processes or a loop of parallel requests) before fixing it.
- Database constraints are the last line of defence; ask for them even if application-level locking is added.

## Turn review comments into a fix plan

**When to use:** When you have received many review comments and want to work through them systematically.

**Prompt:**

```text
Here are the review comments on my pull request:

---
{{review_comments}}
---

1. Group them: must fix, should fix, question to answer, disagree.
2. For "must" and "should" items, propose the code change and the file it belongs in.
3. For questions, draft a short, polite reply that answers using facts from the code.
4. For items I might disagree with, give the strongest argument for the reviewer's position and a suggested reply if I still disagree.
5. Order the work so related changes are done together.

Do not apply any change until I confirm the plan.
```

**Tips and variations:**

- Paste comments with their file and line references to get accurate fixes.
- Ask it to draft one commit per group so the reviewer can see each concern addressed.
