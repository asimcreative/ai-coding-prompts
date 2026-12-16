# {{project_name}}: project instructions for Gemini

<!--
Generic template from ai-coding-prompts by Muhammad Asim Saleem (CC BY 4.0).
Save as GEMINI.md in your project root, replace every {{placeholder}}, and
delete anything that does not apply to your project.
Gemini CLI loads GEMINI.md context files (your global ~/.gemini/GEMINI.md plus
files in the workspace and its parent directories); /memory show displays what
was loaded. Google Antigravity also reads GEMINI.md as a workspace rule.
Gemini CLI was replaced by Antigravity CLI for consumer plans on 18 June 2026;
see guides/gemini-cli.md in ai-coding-prompts and check the current docs.
-->

Read this file before making changes. These rules override your defaults for this repository.

## Project overview

- **What it is:** {{one_sentence_description}}
- **Who uses it:** {{users}}
- **Status:** {{project_status}}
- **Decisions on scope and product go to:** {{decision_owner_role}}

## Tech stack

- Language and runtime: {{language_and_version}}
- Framework: {{framework_and_version}}
- Database and storage: {{database_and_version}}
- Key libraries: {{key_libraries}}
- Hosting and deployment: {{hosting_and_deploy}}

## Commands

Run from the repository root. Use these exact commands; do not substitute others.

| Task | Command |
| --- | --- |
| Install dependencies | `{{install_command}}` |
| Run locally | `{{dev_command}}` |
| Run all tests | `{{test_command}}` |
| Run a single test | `{{single_test_command}}` |
| Lint | `{{lint_command}}` |
| Format | `{{format_command}}` |
| Static analysis or type check | `{{static_analysis_command}}` |
| Build | `{{build_command}}` |

## Project structure

- `{{source_dir}}`: application code
- `{{tests_dir}}`: tests, mirroring the source layout
- `{{config_dir}}`: configuration (no secrets committed)
- `{{docs_dir}}`: documentation and decision records
- Generated or vendored code you must not edit: {{generated_dirs}}

## Coding standards

- Follow the existing style of the file you are editing; consistency beats personal preference.
- Formatting is handled by `{{format_command}}`. Do not hand-format or reformat unrelated code.
- Names describe intent. No abbreviations except well-known ones ({{allowed_abbreviations}}).
- Keep functions small and focused. Prefer early returns over deep nesting.
- Handle errors explicitly. Never swallow exceptions silently.
- Comments explain why, not what.
- {{project_specific_standard}}

## Do

- Read the relevant code and existing tests before changing anything.
- For changes touching more than a couple of files, propose a short plan first and wait for approval.
- Make the smallest change that solves the problem, in small steps.
- Reuse existing helpers, components and patterns before creating new ones.
- Update tests and documentation in the same change as the code.
- State your assumptions, and ask when requirements are ambiguous.

## Don't

- Don't add, remove or upgrade dependencies without asking first.
- Don't rename, move or refactor code unrelated to the task.
- Don't edit generated files, lock files by hand, or vendored code.
- Don't disable, skip or weaken tests or lint rules to make a check pass.
- Don't run destructive commands (dropping databases, force-pushing, deleting data or branches) unless explicitly asked.
- Don't commit or push unless asked.

## Security rules

- Never write secrets (API keys, passwords, tokens, private keys) into code, tests, logs, docs or commit messages. Read them from environment variables or the secret store.
- Never print or echo the contents of env files or credential files.
- Validate all external input on the server; escape output for its context (HTML, SQL, shell, URLs).
- Use parameterised queries only. No string-built SQL with user input.
- Check authorization on every action that reads or changes protected data, not just authentication.
- Do not log personal data, payment data or credentials.
- Flag any security concern you notice, even if it is outside the task.

## Testing

- Every behaviour change comes with a test. Bug fixes start with a failing test that reproduces the bug.
- Run `{{single_test_command}}` while working and `{{test_command}}` before declaring the task done.
- Tests must not call real external services; use the project's fakes or mocks.
- Test names describe behaviour, for example "rejects expired coupons".

## Git and pull requests

- Branch names: `{{branch_naming}}`
- Commit messages: `{{commit_convention}}`
- One logical change per commit. Separate refactors from behaviour changes.
- Pull request descriptions cover what, why, how to test, and risks.

## Definition of done

A task is done only when all of these are true:

1. The change does what was asked, and nothing that wasn't.
2. `{{test_command}}`, `{{lint_command}}` and `{{static_analysis_command}}` pass.
3. New or changed behaviour is covered by tests.
4. No debug output, commented-out code or stray TODOs were added.
5. Documentation and the example env file are updated if behaviour or configuration changed.
6. You have summarised what changed, how you verified it, and anything left unresolved.

## When unsure

- Ask instead of guessing, especially about business rules, data deletion and anything user-facing.
- If a command fails in a way you do not understand, stop and report the output rather than trying random fixes.
- If these instructions conflict with a direct request, follow the request and point out the conflict.
