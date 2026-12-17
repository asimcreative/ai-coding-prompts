# AI Coding Prompts: reusable prompts and CLAUDE.md, AGENTS.md and GEMINI.md templates

AI Coding Prompts is a free, open-source library of 144 reusable prompts and ready-to-copy project instruction files for developers who use AI coding assistants (Claude Code, OpenAI Codex, Gemini CLI, Google Antigravity or plain chat) to plan, review, debug, test and ship real work. It is curated by [Muhammad Asim Saleem](https://www.asimsaleem.dev).

Built from day-to-day work on Laravel, WordPress and WooCommerce, Shopify, and React and Next.js projects for agency clients. Every prompt says when to use it, has `{{placeholders}}` you fill in, and asks the assistant to plan, verify and show its evidence instead of guessing.

**Get a template:** `curl -fsSL -o AGENTS.md https://raw.githubusercontent.com/asimcreative/ai-coding-prompts/main/templates/laravel/AGENTS.md` · **Browse the prompts:** [prompt index](prompts/README.md)

[![CI](https://github.com/asimcreative/ai-coding-prompts/actions/workflows/ci.yml/badge.svg)](https://github.com/asimcreative/ai-coding-prompts/actions/workflows/ci.yml) [![Content: CC BY 4.0](https://img.shields.io/badge/content-CC%20BY%204.0-lightgrey.svg)](LICENSE) [![Scripts: MIT](https://img.shields.io/badge/scripts-MIT-blue.svg)](LICENSE-MIT) [![Prompts: 144](https://img.shields.io/badge/prompts-144-brightgreen.svg)](prompts/README.md) [![Templates: 5 stacks](https://img.shields.io/badge/templates-5%20stacks-orange.svg)](templates/README.md) [![PRs welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

## Contents

- [Features](#features)
- [Quick start](#quick-start)
- [How to use these prompts](#how-to-use-these-prompts)
- [Prompt categories](#prompt-categories)
- [Project instruction templates](#project-instruction-templates)
- [Tool guides](#tool-guides)
- [Example](#example)
- [Repository checks](#repository-checks)
- [FAQ](#faq)
- [Contributing](#contributing)
- [License](#license)

## Features

| Folder | What you get |
| --- | --- |
| [`prompts/`](prompts/README.md) | 144 prompts in 15 categories, from security reviews and flaky tests to client proposals |
| [`templates/`](templates/README.md) | `CLAUDE.md`, `AGENTS.md` and `GEMINI.md` for Laravel, Next.js, WordPress plugins, Shopify themes, and a generic version |
| [`guides/`](guides/README.md) | Concise, source-linked guides for Claude Code, OpenAI Codex, Gemini CLI and Google Antigravity, plus general best practices |
| [`scripts/`](scripts/) | A zero-dependency checker that validates every prompt, link and template (`npm test`) |

## Quick start

**1. Give your assistant the rules of your project.** Copy the instruction file for your stack into your project root and fill in the placeholders:

```bash
# Laravel project, using AGENTS.md (read by Codex, Antigravity, and by Claude Code when no CLAUDE.md exists)
curl -fsSL -o AGENTS.md https://raw.githubusercontent.com/asimcreative/ai-coding-prompts/main/templates/laravel/AGENTS.md

# Prefer a tool-specific file? Use CLAUDE.md or GEMINI.md from the same folder instead.
```

Then open the file, replace every `{{placeholder}}`, delete what does not apply, and check that each command actually runs. See [templates/README.md](templates/README.md) for using several tools with one file.

**2. Use a prompt.** Browse the [prompt index](prompts/README.md), copy a prompt, replace the placeholders, and paste it into your assistant. Good first picks:

- [Plan before writing any code](prompts/ai-workflow.md#plan-before-writing-any-code)
- [Security review of a diff](prompts/code-review.md#security-review-of-a-diff)
- [Triage a stack trace](prompts/debugging.md#triage-a-stack-trace)
- [Audit Eloquent for N+1 queries](prompts/laravel.md#audit-eloquent-for-n1-queries)
- [Turn a vague client request into a specification](prompts/planning.md#turn-a-vague-client-request-into-a-specification)

**3. Read the guide for your tool.** Five minutes with the [guide](guides/README.md) for your tool covers the settings that make the biggest difference.

## How to use these prompts

Every prompt follows the same format:

- **When to use**: the situation it is designed for.
- **Prompt**: the text to copy. Anything in `{{double_braces}}` is a placeholder for you to replace, for example `{{base_branch}}` becomes `main`.
- **Tips and variations**: how to adapt it and common pitfalls.
- **Good output looks like** (on many prompts): criteria for judging the answer.

A few habits make them work much better:

1. **Fill in every placeholder with specifics.** "Laravel 12, MySQL 8, about 2 million orders" gets a far better answer than "a Laravel app".
2. **Let agents read your code.** In agentic tools (Claude Code, Codex, Gemini CLI, Antigravity), the prompts tell the assistant to read files and run commands itself. In plain chat, paste the relevant code, diff or output where the prompt refers to it.
3. **Keep the verification steps.** Most prompts ask for tests, evidence or a plan before changes. That is the point; do not delete those lines to save time.
4. **Never paste secrets.** No API keys, passwords, tokens, `.env` contents or customer personal data. Redact logs and stack traces. See [secrets and data hygiene](guides/general-best-practices.md#5-secrets-and-data-hygiene).
5. **Review everything.** You are responsible for what you commit and send to clients, whoever drafted it.
6. **Save your variants.** When you adapt a prompt for your team, keep it in your own repository or your tool's custom command feature.

## Prompt categories

| Category | Prompts | Highlights |
| --- | ---: | --- |
| [AI workflow](prompts/ai-workflow.md) | 8 | Plan first, small verified steps, self-review, session handoff notes |
| [Code review](prompts/code-review.md) | 10 | Security, performance, readability, PR descriptions, breaking changes |
| [Debugging](prompts/debugging.md) | 10 | Stack trace triage, flaky tests, git bisect plans, "works locally" |
| [Testing](prompts/testing.md) | 10 | Pest and PHPUnit feature tests, Jest and Vitest, Playwright, edge cases |
| [Refactoring](prompts/refactoring.md) | 10 | Extract services, remove duplication, legacy PHP to Laravel |
| [Laravel](prompts/laravel.md) | 12 | Migrations, N+1 audits, API resources, queues, policies, Livewire, Inertia |
| [Frontend](prompts/frontend.md) | 10 | React and Next.js components, accessibility audits, Tailwind cleanup |
| [WordPress and WooCommerce](prompts/wordpress-woocommerce.md) | 10 | Secure plugin scaffolding, hooks, checkout fields, HPOS, performance |
| [Shopify](prompts/shopify.md) | 9 | Sections with schema, metafields and metaobjects, theme performance |
| [Database](prompts/database.md) | 9 | Index advice from EXPLAIN, query tuning, schema review, safe SQL updates |
| [DevOps](prompts/devops.md) | 10 | Dockerfile review, CI pipelines, cPanel deploys, incident postmortems |
| [Documentation](prompts/documentation.md) | 9 | READMEs, API docs, ADRs, changelogs, client handover |
| [Planning](prompts/planning.md) | 9 | Task breakdown, honest estimates, specs from vague requests |
| [Agency and client work](prompts/agency.md) | 10 | Proposals, scope questions, updates, explaining bugs in plain language |
| [Learning](prompts/learning.md) | 8 | Map a codebase, trace requests, onboarding guides |

The full list of prompt titles is in the [prompt index](prompts/README.md).

## Project instruction templates

Instruction files are the single most effective way to improve an assistant's output on your project. They are loaded at the start of every session and tell the assistant your commands, conventions, security rules and definition of done.

| Stack | Files |
| --- | --- |
| Laravel | [CLAUDE.md](templates/laravel/CLAUDE.md), [AGENTS.md](templates/laravel/AGENTS.md), [GEMINI.md](templates/laravel/GEMINI.md) |
| Next.js | [CLAUDE.md](templates/nextjs/CLAUDE.md), [AGENTS.md](templates/nextjs/AGENTS.md), [GEMINI.md](templates/nextjs/GEMINI.md) |
| WordPress plugin | [CLAUDE.md](templates/wordpress-plugin/CLAUDE.md), [AGENTS.md](templates/wordpress-plugin/AGENTS.md), [GEMINI.md](templates/wordpress-plugin/GEMINI.md) |
| Shopify theme | [CLAUDE.md](templates/shopify-theme/CLAUDE.md), [AGENTS.md](templates/shopify-theme/AGENTS.md), [GEMINI.md](templates/shopify-theme/GEMINI.md) |
| Generic | [CLAUDE.md](templates/generic/CLAUDE.md), [AGENTS.md](templates/generic/AGENTS.md), [GEMINI.md](templates/generic/GEMINI.md) |

The three files in each folder contain identical rules with tool-specific headers, and the repository checks keep them in sync.

## Tool guides

- [General best practices](guides/general-best-practices.md): context, small steps, verification, reviewing diffs, secrets hygiene
- [Claude Code](guides/claude-code.md): `CLAUDE.md` memory, imports, `.claude/rules/`, plan mode, permissions
- [OpenAI Codex](guides/openai-codex.md): `AGENTS.md` discovery and size limit, sandbox and approvals, `codex exec`
- [Gemini CLI](guides/gemini-cli.md): `GEMINI.md` context files, `/memory`, and the 2026 move to Antigravity CLI
- [Google Antigravity](guides/google-antigravity.md): rule locations and triggers, planning artifacts, `agy`

Tool facts were checked against official documentation in December 2026, and each guide lists its sources. These tools change quickly; if you spot something outdated, please open an issue.

## Example

From [Debugging](prompts/debugging.md#investigate-a-flaky-test), a prompt for flaky tests (shortened):

```text
This test is flaky: {{test_name}} in {{test_file}}.
It fails roughly {{failure_rate}} of runs. Failure output when it fails:

{{failure_output}}

Investigate the common causes of flakiness and tell me which apply here,
with evidence from the code: shared state, time and time zones, randomness,
async timing, unfaked external services, unordered comparisons.

Then give a command to reproduce the failure by running the test repeatedly,
and propose a fix for the root cause. Do not add retries or longer sleeps.
```

## Repository checks

The repository validates itself with a small Node.js script and no dependencies (Node 18 or newer):

```bash
npm test        # check prompts, placeholders, duplicate titles, links, anchors and templates
npm run index   # regenerate prompts/README.md after adding or renaming prompts
```

The checker verifies that every prompt has the required sections in order, placeholders are well-formed `{{lower_snake_case}}`, no two prompts share a title, every relative link and anchor resolves, the prompt index is up to date, and the three files in each template folder share identical rules.

## FAQ

### Are these prompts free to use?

Yes. The prompts, templates and guides are licensed under CC BY 4.0 and the scripts under MIT. You do not need to credit anyone when you paste a prompt into your AI tool or copy a template into your own project; attribution applies only when you republish or redistribute the material itself.

### Which AI coding assistants do the prompts work with?

They are written for agentic tools such as Claude Code, OpenAI Codex, Gemini CLI and Google Antigravity, which can read files and run commands themselves. They also work in plain chat: paste the relevant code, diff or output where the prompt refers to it.

### What is the difference between CLAUDE.md, AGENTS.md and GEMINI.md?

They are project instruction files that each tool loads at the start of a session: Claude Code reads `CLAUDE.md` (and `AGENTS.md` when no `CLAUDE.md` exists), Codex reads `AGENTS.md`, Gemini CLI reads `GEMINI.md`, and Antigravity reads either `AGENTS.md` or `GEMINI.md`. In this repository the three files in each template folder contain identical rules with tool-specific headers, and `npm test` keeps them in sync.

### Which stacks do the instruction templates cover?

Laravel, Next.js, WordPress plugins and Shopify themes, plus a generic version for any other project. Copy the file into your project root, replace every `{{placeholder}}`, delete what does not apply, and check that each command actually runs.

### How do I get the best results from a prompt?

Fill in every placeholder with specifics, keep the verification steps the prompt asks for, never paste secrets such as API keys or `.env` contents, and review everything before you commit it. The [general best practices guide](guides/general-best-practices.md) covers these habits in more detail.

## Contributing

Improvements are very welcome, especially sharper versions of existing prompts and corrections to tool facts. Please read [CONTRIBUTING.md](CONTRIBUTING.md) for the prompt format and the accuracy rules, and run `npm test` before opening a pull request.

## License

- **Content** (prompts, templates, guides and other documentation): [Creative Commons Attribution 4.0 International (CC BY 4.0)](LICENSE).
- **Code** (`scripts/` and `package.json`): [MIT](LICENSE-MIT).

[LICENSE](LICENSE) holds the standard, unmodified CC BY 4.0 legal text, so GitHub and licence scanners can recognise it. Everything outside `scripts/` and `package.json` falls under it.

When you republish or redistribute the material, credit it like this: "ai-coding-prompts by Muhammad Asim Saleem (https://github.com/asimcreative/ai-coding-prompts), licensed under CC BY 4.0".

You do not need to credit anyone when you paste a prompt into your AI tool or copy a template into your own project. Attribution applies when you republish or redistribute the material itself.

Copyright 2026 Muhammad Asim Saleem.

---

Curated by **Muhammad Asim Saleem**, full-stack developer and agency owner in Karachi, Pakistan, working with Laravel, PHP, Vue, React, Next.js, Shopify and WordPress. [asimsaleem.dev](https://www.asimsaleem.dev) · [GitHub @asimcreative](https://github.com/asimcreative)
