# Debugging

Prompts that make the assistant debug like a careful engineer: reproduce first, form hypotheses, gather evidence, then fix with a regression test. The common thread is "do not guess and patch".

## Triage a stack trace

**When to use:** When you have an exception and stack trace and want the most likely cause and the next step to confirm it.

**Prompt:**

```text
I am getting this error in a {{stack}} application:

{{stack_trace}}

What I was doing when it happened: {{context}}

1. Identify the frame in OUR code (not vendor or framework code) where the problem most likely originates. Open that file and read the surrounding code.
2. Give up to three hypotheses for the root cause, ranked by likelihood, with the evidence for each.
3. For the top hypothesis, tell me how to confirm it (a command, a log line, a value to inspect) before changing anything.
4. Only then propose a fix, and a test that would have caught this.

Do not suggest wrapping the code in try/catch to hide the error.
```

**Tips and variations:**

- Include the full trace, not just the last line; the first frame in your own code is usually more useful than the exception message.
- Redact tokens, emails and customer data from traces before pasting them.
- Add the relevant versions (PHP, Node, framework) when the error mentions a vendor file.

**Good output looks like:**

- Points to a specific line in your code and explains how execution got there.
- Separates "confirm" from "fix".

## Explain this error message

**When to use:** When an error message is cryptic and you want to understand it before deciding what to do.

**Prompt:**

```text
Explain this error as if to a developer who knows {{language}} but has not seen this error before:

{{error_message}}

1. What it literally means, in one or two sentences.
2. The most common causes, most frequent first, with a short example of code that triggers each.
3. How to tell which cause applies to me: what to check, in order.
4. Common wrong fixes people try, and why they only hide the problem.
```

**Tips and variations:**

- Add "Relate it to this code:" followed by the relevant snippet for a specific answer rather than a generic one.
- For database errors, include the database engine and version; messages and error codes differ between MySQL, MariaDB and PostgreSQL.

## Build a minimal reproduction

**When to use:** Before fixing a bug that is reported but not yet reproducible, or when you need to report a bug to a library maintainer.

**Prompt:**

```text
Bug report: {{bug_report}}

Help me build a minimal, reliable reproduction before we touch any fix.

1. List the conditions that must be true for the bug to occur (data, user role, config, timing).
2. Write the smallest automated test (or script) that reproduces it in this project, using {{test_framework}}. It must fail now for the reason described in the report.
3. Run it and show me that it fails, with the output.
4. If it does not fail, list what is different between the test and the reported scenario and adjust, one variable at a time.

Do not fix the bug in this step.
```

**Tips and variations:**

- A failing test turns "it sometimes breaks" into a fact you can work with, and becomes the regression test once fixed.
- For library bugs, ask for a standalone reproduction with no application code so you can paste it in an issue.

## Investigate a flaky test

**When to use:** When a test passes and fails intermittently, locally or in CI.

**Prompt:**

```text
This test is flaky: {{test_name}} in {{test_file}}.
It fails roughly {{failure_rate}} of runs. Failure output when it fails:

{{failure_output}}

Investigate the common causes of flakiness and tell me which apply here, with evidence from the code:
- Dependence on test order or shared state (database rows, static properties, cache, files)
- Time: current date/time, time zones, midnight or month boundaries, sleeps and timeouts
- Randomness: random factories or seeds that sometimes generate edge-case values
- Async: unawaited promises, race between UI and assertion, queued jobs not processed
- External services or network calls that are not faked
- Unordered collections compared as if ordered

Then:
1. Give a command to run the test repeatedly (and in random order, if the framework supports it) to reproduce the failure.
2. Propose a fix for the root cause. Do not add retries or longer sleeps as the fix.
```

**Tips and variations:**

- Freezing time (for example `Carbon::setTestNow()`, `$this->travelTo()` in Laravel, or fake timers in Jest/Vitest) fixes a large share of date-related flakiness.
- If the failure only happens in CI, include CI details: parallelism, database engine, time zone and machine resources.

**Good output looks like:**

- Names a specific shared resource or timing assumption, with the line where it happens.
- Gives a repeat-run command that makes the flake show up locally.

## Plan a git bisect

**When to use:** When something used to work and now does not, and you do not know which commit broke it.

**Prompt:**

```text
Something broke between a known-good point and now.

- Known good: {{good_ref}} (commit, tag or date)
- Known bad: {{bad_ref}}
- Symptom: {{symptom}}

1. Count the commits in range (`git rev-list --count {{good_ref}}..{{bad_ref}}`) and tell me roughly how many bisect steps that takes.
2. Write a test script (bash) for `git bisect run` that exits 0 when the behaviour is good, 1 when bad, and 125 when the commit cannot be tested (for example it does not build). Include any setup each commit needs, such as installing dependencies or running migrations against a throwaway database.
3. Give me the exact command sequence: bisect start, good, bad, run, and reset.
4. List things that can mislead a bisect here (migrations, cached builds, dependency changes) and how the script guards against them.
```

**Tips and variations:**

- Make the check as narrow and fast as possible: one test, one HTTP request, or one CLI command.
- Make sure the script never touches a real database; bisecting through migrations can destroy data.

## Debug "works locally, fails in production"

**When to use:** When a feature behaves differently on the server than on your machine.

**Prompt:**

```text
This works locally but fails on {{environment}}:

Symptom in production: {{symptom}}
Relevant log output (redacted): {{logs}}

Local setup: {{local_setup}}
Server setup: {{server_setup}}

Go through the usual differences and tell me which could cause this symptom, most likely first:
- Environment variables and config caching
- PHP/Node version, extensions and ini settings (memory, upload size, timeouts)
- File permissions and writable directories, case-sensitive file systems
- Database version, SQL mode, collation, time zone
- Queue, cron or scheduler not running
- Build artefacts: stale compiled assets, cached routes/views/config, missing build step
- HTTPS, proxies, trusted hosts, cookie domains
- Third-party API keys or webhooks pointing at the wrong environment

For each candidate, give a command or check I can run on the server to rule it in or out.
```

**Tips and variations:**

- Case sensitivity catches many Windows and macOS developers: `Models/user.php` works locally and fails on Linux.
- Never paste production `.env` contents; list variable names and whether they are set.

## Add targeted logging to locate a bug

**When to use:** When you cannot attach a debugger (production, queue workers, webhooks) and need evidence about what the code is doing.

**Prompt:**

```text
I need to find out why {{symptom}} happens in {{code_area}}.

Propose temporary, targeted log statements that would let us confirm or rule out each of these hypotheses:
{{hypotheses}}

Rules:
- Log decisions and key values (IDs, counts, branch taken), not whole objects.
- Never log secrets, tokens, passwords or personal data; mask if needed.
- Use a consistent prefix like [debug-{{ticket_id}}] so the lines are easy to find and remove.
- Use the project's existing logger.

Show each log line in place, with the file and line. Then tell me what pattern in the output would confirm each hypothesis.
```

**Tips and variations:**

- Ask for a follow-up "remove all [debug-...] lines" step so temporary logging does not ship permanently.
- For high-traffic paths, log only for a specific user ID or request header to avoid flooding logs.

## Find why a page or request is slow

**When to use:** When a specific page, endpoint or job is slow and you need to find where the time goes.

**Prompt:**

```text
{{page_or_endpoint}} takes about {{current_time}} and should take under {{target_time}}.

Available evidence: {{evidence}} (for example query log, profiler output, timings from browser dev tools, server metrics)

1. Read the code path for this request from route to response and list every I/O operation: database queries, cache calls, HTTP calls, file reads, rendering.
2. Estimate which are likely expensive and why (counts, data size, missing indexes, loops).
3. Tell me exactly how to measure each suspect in this stack (tools, settings, commands), so we confirm before optimising.
4. Propose fixes in order of expected gain per hour of effort.
```

**Tips and variations:**

- Measure first. A query log or profiler output pasted into `{{evidence}}` gets far better answers than a description.
- Separate server time from front-end time; a fast response can still render slowly in the browser.

## Diagnose memory growth in a long-running process

**When to use:** When a queue worker, daemon or Node process uses more memory over time until it is killed or restarted.

**Prompt:**

```text
Our {{process_type}} (for example Laravel queue worker, Node server, cron script) grows from {{start_memory}} to {{end_memory}} over {{duration}} and then {{outcome}}.

Code entry point: {{entry_point}}

1. List patterns in this code that commonly retain memory in long-running {{language}} processes: static arrays or caches that only grow, event listeners added per job, query logging enabled, large collections kept in scope, unclosed resources, global singletons accumulating state.
2. Point to specific places in our code that match those patterns.
3. Describe how to measure memory per iteration to confirm (memory_get_usage, process.memoryUsage, heap snapshots), with code to add temporarily.
4. Propose fixes, and a safety net (for example worker max-jobs or max-memory restart options) that limits impact while the real fix ships.
```

**Tips and variations:**

- A safety net such as restarting workers after N jobs is sensible, but ask for the root cause too or it hides growing problems.
- Chunked processing (`chunkById`, cursors, streams) is the usual fix for "loads a whole table" leaks.

## Root cause analysis after a fix

**When to use:** After fixing a bug that reached production, to make sure the same class of bug does not come back.

**Prompt:**

```text
We fixed this bug: {{bug_summary}}
The fix: {{fix_summary}} (see `git show {{fix_commit}}`)

Do a short root cause analysis:
1. Ask "why" until you reach a process or design cause, not just "the code was wrong" (usually 3-5 levels). Show the chain.
2. Is there a regression test in the fix? If not, write one.
3. Search the codebase for the same pattern elsewhere and list any other places with the same bug.
4. Suggest one guard that would catch this class of bug earlier: a lint rule, a type, a database constraint, a test helper, or a review checklist item.

Keep it blameless and factual.
```

**Tips and variations:**

- Step 3 is often the most valuable: bugs come in families.
- For customer-facing incidents, combine with [Write a blameless incident postmortem](devops.md#write-a-blameless-incident-postmortem).
