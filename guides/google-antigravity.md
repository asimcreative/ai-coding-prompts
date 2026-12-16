# Google Antigravity

Google Antigravity is Google's agent-first development platform. It includes a desktop application with an editor and an Agent Manager for running and supervising agents, and a terminal tool, Antigravity CLI (`agy`), which in 2026 succeeded Gemini CLI for consumer plans. Antigravity is changing quickly; this guide sticks to what the official documentation states and links to it throughout. If something here disagrees with the current docs, trust the docs.

*Last checked against the official documentation: December 2026.*

## Rules: how Antigravity reads project instructions

Antigravity calls persistent instructions **rules**. According to the official [rules documentation](https://antigravity.google/docs/rules), it reads:

**Workspace rules** (the folder you open, plus parent folders up to the repository root):

- `AGENTS.md` or `GEMINI.md`
- `.agents/AGENTS.md` or `.agents/GEMINI.md`
- `.agents/rules/*.md` (the older `.agent/rules/*.md` location also works)

**Global rules** (all projects on your machine):

- `~/.gemini/AGENTS.md` or `~/.gemini/GEMINI.md`
- `~/.gemini/config/AGENTS.md` or `~/.gemini/config/GEMINI.md`
- `~/.gemini/config/rules/*.md`

Two differences from other tools are worth knowing:

- Antigravity does **not** load rules from subfolders below the workspace folder, so nested per-folder files (a pattern Codex and Claude Code support) are not picked up. Put folder-specific guidance in a rule with a `glob` trigger instead.
- Within `.agents/rules/`, only the files directly in that folder are scanned.

This means the `AGENTS.md` and `GEMINI.md` [templates](../templates/README.md) in this repository work in Antigravity without changes: copy one to your project root.

## Rule files and triggers

`AGENTS.md` and `GEMINI.md` need no frontmatter and are always active. Every file in a `rules/` folder needs frontmatter with a valid `trigger`, or it is silently ignored:

| Trigger | Behaviour |
| --- | --- |
| `always_on` | Full content is included on every turn |
| `model_decision` | Only the path and description are included up front; the agent reads the full rule when the task matches. A `description` is required |
| `glob` | Activates when the agent works on files matching `globs` |
| `manual` | Loaded only when you `@`-mention it |

Example of a rule that applies only to Laravel back-end files:

```markdown
---
trigger: glob
globs: "app/**/*.php, routes/**/*.php"
description: "Laravel HTTP and domain layer conventions."
---

- Validate with form requests and authorize with policies.
- Never interpolate user input into raw SQL.
```

Limits from the documentation: a single rule file is truncated beyond 24,000 bytes, and active global and `always_on` rules share a budget of 20,000 tokens. Beyond that, the largest files are reduced to pointers. Keep always-on content short and move specialised guidance into `glob` or `model_decision` rules.

In the IDE, you can manage rules from the agent side panel's menu under **Customizations**, on the **Rules** tab. In the CLI, create the files yourself; the docs also mention a `/learn` command that turns corrections from a session into rules.

## Planning and artifacts

In **Planning mode**, the agent produces **artifacts**: reviewable outputs such as implementation plans, code diffs, architecture diagrams, images and browser recordings. Artifacts are available in both the Antigravity app and Antigravity CLI (run `/artifacts` in the terminal to review them).

- An **implementation plan** describes the intended changes before code is touched. You can comment on it to narrow the scope or change the approach, and approve it to let the agent proceed.
- The documentation also covers walkthroughs and screenshots that show what was done and how it was verified.

The habit to build is the same as with any agent: review and correct the plan before approving it, then review the diff before committing. See [Plan before writing any code](../prompts/ai-workflow.md#plan-before-writing-any-code).

## Antigravity CLI

- The command is `agy`.
- Sign in by running `agy` (or `agy login`; `agy login --no-browser` prints a URL for SSH or headless machines).
- Installation commands differ by platform and have changed during 2026; use the [official installation page](https://antigravity.google/docs/cli/install).

If you are moving from Gemini CLI, see the [Gemini CLI guide](gemini-cli.md) for the transition timeline. Your `GEMINI.md` and `AGENTS.md` files are read as rules.

## What this guide leaves out

Antigravity's customisation system (rules, skills, workflows and plugins) has been reorganised several times, and community articles often describe older layouts. Features not listed here may exist; check the [official documentation](https://antigravity.google/docs) for the current details rather than relying on third-party posts.

## Tips that pay off

1. Keep one `AGENTS.md` at the project root as your single source of truth; Antigravity, Codex and Claude Code all read it.
2. Move file-type-specific rules into `.agents/rules/` with `glob` triggers instead of nested files, which Antigravity does not load.
3. Keep `always_on` content small to stay inside the shared rules budget.
4. Always read the implementation plan before approving it; it is the cheapest point to change direction.

## Sources

- [Antigravity rules documentation](https://antigravity.google/docs/rules)
- [Antigravity implementation plans](https://antigravity.google/docs/implementation-plan)
- [Antigravity artifacts](https://antigravity.google/docs/artifacts)
- [Antigravity CLI installation and authentication](https://antigravity.google/docs/cli/install)
- [Google Developers Blog: Transitioning Gemini CLI to Antigravity CLI](https://developers.googleblog.com/en/an-important-update-transitioning-gemini-cli-to-antigravity-cli/)
