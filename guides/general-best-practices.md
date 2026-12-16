# General best practices

These habits matter more than which tool or model you use. They apply equally to Claude Code, Codex, Gemini CLI, Antigravity and plain chat.

## 1. Give context, not just instructions

An assistant only knows what is in its context: your prompt, the files it reads, and your project instruction file. Most bad output comes from missing context, not a weak model.

- **Commit a project instruction file** (`CLAUDE.md`, `AGENTS.md` or `GEMINI.md`) with your commands, conventions and rules. Start from the [templates](../templates/README.md).
- **Point at the relevant code.** "Fix the discount bug in `app/Services/CartTotals.php`; the failing test is `CartTotalsTest::test_coupon_applies_once`" beats "fix the cart".
- **Say what done looks like.** Expected behaviour, constraints, and how to verify it.
- **Share evidence.** Full error messages, stack traces, logs, screenshots and EXPLAIN output, with sensitive values redacted.
- **Keep context clean.** Long sessions accumulate stale or contradictory information. Start a new session for a new task, and use your tool's compaction or handoff features for long ones (see [Write a session handoff note](../prompts/ai-workflow.md#write-a-session-handoff-note)).

## 2. Plan first, then work in small steps

- For anything beyond a small fix, ask for a plan before any edits ([Plan before writing any code](../prompts/ai-workflow.md#plan-before-writing-any-code)). Correcting a plan costs seconds; correcting a 600-line diff costs an afternoon.
- Execute one step at a time, with tests run after each step.
- Commit after each working step so you can roll back cleanly.
- If the assistant goes in circles (the same fix failing twice), stop it. Clear the context, restate the problem with what you have learned, or solve that piece yourself.

## 3. Verify everything

Generated code is a draft from a fast, confident colleague who sometimes invents things.

- **Run it.** Tests, linters, type checks and the build, every time. Make "run the tests" part of your instruction file's definition of done.
- **Prefer tests over assurances.** "I've fixed it" means nothing; a test that failed before and passes now means something.
- **Watch for invented APIs.** Functions, config keys, CLI flags, hooks and package versions that do not exist are common. Check unfamiliar ones in the official docs or the installed source.
- **Check versions.** Frameworks such as Next.js, Laravel and Livewire change between major versions. Tell the assistant which version you use and ask it to check the installed version before writing framework code.
- **Test the unhappy paths.** Invalid input, missing permissions, empty states and failures of external services are where generated code is weakest.

## 4. Review every diff as if a stranger wrote it

You are responsible for every line you commit, whoever typed it.

- Read the full diff (`git diff`, including new untracked files) before committing.
- Look for scope creep: renamed variables, reformatted files and "improvements" you did not ask for.
- Look for weakened tests: deleted assertions, skipped tests, or expected values changed to match buggy output.
- Look for security basics: authorization checks, input validation, output escaping, parameterised queries.
- Ask the assistant to review its own diff in a fresh context ([Review your own diff before I commit](../prompts/ai-workflow.md#review-your-own-diff-before-i-commit)), then review it yourself anyway.
- If you cannot explain a change, do not merge it.

## 5. Secrets and data hygiene

- **Never paste credentials into a prompt.** That includes API keys, passwords, tokens, private keys, database connection strings and the contents of `.env` files. Refer to variables by name.
- **Do not let an agent print secrets.** Ask it not to `cat` env or credential files, and use your tool's permission or ignore settings to block reading them where available.
- **Redact before you share.** Remove tokens, emails, phone numbers, addresses and customer names from logs, stack traces and screenshots.
- **Use synthetic data.** Ask for factories and fake data rather than pasting real customer records.
- **Keep secrets out of instruction files.** They are committed to the repository and sent to the model on every session.
- **Rotate anything that leaks.** If a secret ends up in a prompt, a commit or a log, assume it is compromised and rotate it. Deleting it afterwards is not enough.
- **Respect client agreements.** Some clients prohibit sending their code to third-party services, or require specific providers or settings. Check before you start.

## 6. Control what the agent can do

Agentic tools can run commands and edit files. Use their safety controls deliberately.

- Start with the more restrictive modes (approval for edits and commands) on unfamiliar or sensitive projects; loosen them as trust and tests grow.
- Deny dangerous commands explicitly where your tool supports it (for example force-pushing, dropping databases, deploying).
- Run unattended or fully autonomous modes only in isolated environments such as containers, VMs or disposable branches, never against production systems or production databases.
- Keep backups and version control; an agent can delete files as quickly as it writes them.

## 7. Write prompts that age well

- Use placeholders (like the `{{double_braces}}` in this library) and save prompts you reuse.
- Ask for a specific output format: a table, a checklist, a diff, numbered steps.
- Ask for assumptions and open questions to be listed explicitly.
- Ask the assistant to say "I don't know" or "check the docs" rather than guess on version-specific details.
- When you correct the same mistake twice, turn the correction into a rule in your instruction file ([Turn a correction into a project rule](../prompts/ai-workflow.md#turn-a-correction-into-a-project-rule)).
