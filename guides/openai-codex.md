# OpenAI Codex

Codex is OpenAI's coding agent. It runs in the terminal (Codex CLI), in IDEs and in the cloud. This guide focuses on the parts you configure per project: `AGENTS.md` and the safety settings. For installation, see the [official docs](https://learn.chatgpt.com/docs/cli).

*Last checked against the official documentation: December 2026.*

## Project instructions: `AGENTS.md`

Codex reads instructions from `AGENTS.md` files before it starts work.

**Discovery order:**

1. **Global:** your Codex home directory (`~/.codex` by default, or `CODEX_HOME` if set). Codex uses `AGENTS.override.md` there if it exists, otherwise `AGENTS.md`.
2. **Project:** starting at the project root (normally the git root) and walking down to your current working directory, Codex checks each directory for `AGENTS.override.md`, then `AGENTS.md`, then any configured fallback names. It includes at most one file per directory.

**Merging:** files are concatenated from the root down, separated by blank lines. Files closer to your current directory appear later, so their guidance takes precedence. This lets you keep general rules in the root `AGENTS.md` and add folder-specific rules, for example in `frontend/AGENTS.md`.

**Size limit:** Codex stops adding files once the combined size reaches `project_doc_max_bytes`, which defaults to 32 KiB. Empty files are skipped. Keep the root file concise and push detail into nested files where it applies.

**Overrides:** `AGENTS.override.md` replaces the regular file in the same directory. It is intended for temporary or specialised instructions, for example a personal or experimental variant you do not commit.

**Fallback filenames:** if your repository already uses a different instruction file name, list it under `project_doc_fallback_filenames` in your Codex configuration (for example `~/.codex/config.toml`). Names not listed are ignored.

**Starting a file:** the `/init` command creates an `AGENTS.md` with instructions for Codex. Review and trim it, or start from the [templates](../templates/README.md) in this repository.

## Sandbox and approvals

Codex separates two questions: what it is technically able to do (the sandbox) and when it must ask you (the approval policy).

- Sandbox modes: `read-only`, `workspace-write` (edits within the workspace) and `danger-full-access`.
- In `workspace-write`, network access is off by default and can be enabled in configuration.
- A common preset for local work is `workspace-write` with `on-request` approvals, for example `codex --sandbox workspace-write --ask-for-approval on-request`.
- Inside a session, `/permissions` changes what Codex may do without asking.
- Named presets can be defined as profiles in `config.toml` and selected with `codex --profile <name>`.

Approval policy values have changed between releases, so check the current [configuration reference](https://developers.openai.com/codex/config-reference) before copying settings from older blog posts. Reserve `danger-full-access` for isolated environments such as containers or disposable VMs.

## Useful commands

| Command | What it does |
| --- | --- |
| `/init` | Creates an `AGENTS.md` for the project |
| `/review` | Reviews changes and finds issues |
| `/model` | Chooses the model and reasoning effort |
| `/permissions` | Chooses what Codex can do without asking |
| `/status` | Shows the current session configuration |
| `codex exec "<task>"` | Runs Codex non-interactively, for scripts and pipelines |

## Sharing instructions with other tools

`AGENTS.md` is a convention shared by several tools, which makes it a good single source of truth:

- Claude Code reads `AGENTS.md` when a project has no `CLAUDE.md`, and a `CLAUDE.md` can import it with `@AGENTS.md`.
- Google Antigravity reads `AGENTS.md` as a workspace rule.
- Gemini CLI can be configured to read it via the `context.fileName` setting.

See [Using more than one tool](../templates/README.md#using-more-than-one-tool).

## Tips that pay off

1. Put exact build, test and lint commands in `AGENTS.md`; Codex runs them to check its own work.
2. Use nested `AGENTS.md` files in monorepos so each package gets its own commands and rules without bloating the root file.
3. Keep an eye on the 32 KiB combined limit; long root files can crowd out nested ones.
4. Start new projects with `workspace-write` and on-request approvals, and widen permissions only when you trust the setup.
5. Run `/review` before you commit, then review the diff yourself.

## Sources

- [AGENTS.md in Codex](https://learn.chatgpt.com/docs/agent-configuration/agents-md)
- [Codex CLI](https://learn.chatgpt.com/docs/cli)
- [Codex configuration reference](https://developers.openai.com/codex/config-reference)
- [Codex sandboxing](https://learn.chatgpt.com/docs/sandboxing)
