# Gemini CLI

Gemini CLI is Google's open-source terminal agent for Gemini models. This guide covers its `GEMINI.md` context files and the commands you use most, plus an important change in 2026.

*Last checked against the official documentation: December 2026.*

## Status in 2026: read this first

Google announced on 19 May 2026 that Gemini CLI is being succeeded by **Antigravity CLI**, part of Google Antigravity. According to Google's announcement:

- On 18 June 2026, Gemini CLI and the Gemini Code Assist IDE extensions stopped serving requests for Google AI Pro and Ultra subscribers and for users of Gemini Code Assist for individuals (including the free tier).
- Enterprise customers with a Gemini Code Assist Standard or Enterprise licence keep their access, and Gemini CLI remains usable with paid Gemini API keys and Gemini Enterprise Agent Platform API keys.
- Agent Skills, hooks, subagents and extensions carry over to Antigravity CLI (extensions as Antigravity plugins).

If you are starting fresh on a consumer plan, read the [Google Antigravity guide](google-antigravity.md). The good news for instruction files: Antigravity also reads `GEMINI.md` (and `AGENTS.md`) as workspace rules, so the `GEMINI.md` templates in this repository remain useful either way.

## Context files: `GEMINI.md`

Gemini CLI loads instructional context from `GEMINI.md` files and sends it with every prompt. Files are loaded in this order and concatenated:

1. **Global:** `~/.gemini/GEMINI.md`, defaults for all your projects.
2. **Workspace:** `GEMINI.md` files in your workspace directories and their parent directories.
3. **Just in time:** when a tool accesses a file or directory, the CLI also scans that location and its ancestors (up to a trusted root) for context files.

`GEMINI.md` files can import other files with `@file.md` (relative or absolute paths), for example `@./docs/conventions.md`.

The ready-made [templates](../templates/README.md) in this repository include a `GEMINI.md` for each stack.

## Using `AGENTS.md` instead

If your project already has an `AGENTS.md`, point Gemini CLI at it with the `context.fileName` setting in `settings.json` (for a project, `.gemini/settings.json`). It accepts a single name or a list:

```json
{
  "context": {
    "fileName": ["AGENTS.md", "GEMINI.md"]
  }
}
```

## Commands you will use

| Command | What it does |
| --- | --- |
| `/init` | Analyses the current directory and generates a tailored `GEMINI.md` |
| `/memory show` | Shows the full combined context loaded from all context files |
| `/memory list` | Lists the paths of the context files in use |
| `/memory refresh` | Reloads all context files after you edit them (some documentation pages call this `/memory reload`; check `/help` in your version) |
| `/compress` | Replaces the conversation with a summary to save tokens |
| `/chat` | Saves, lists and resumes conversation checkpoints |
| `/restore` | Restores project files to their state before a tool ran (requires checkpointing to be enabled) |
| `/stats` | Shows session and token usage |
| `@path` | Injects a file's contents into your prompt (git-ignored files are excluded by default) |
| `!command` | Runs a shell command; `!` on its own toggles shell mode |

## Tips that pay off

1. After editing `GEMINI.md`, run `/memory show` to confirm exactly what the model receives.
2. Keep global `~/.gemini/GEMINI.md` for personal preferences only; project rules belong in the repository.
3. Use `/init` for a first draft, then trim it to what the model cannot infer quickly by itself.
4. Enable checkpointing so `/restore` can undo file changes made by tools.
5. Plan your move to Antigravity CLI if you are on an affected plan; your `GEMINI.md` and `AGENTS.md` files carry over as rules.

## Sources

- [Gemini CLI documentation](https://geminicli.com/docs/)
- [Provide context with GEMINI.md files](https://geminicli.com/docs/cli/gemini-md/)
- [Gemini CLI commands reference](https://geminicli.com/docs/reference/commands)
- [Google Developers Blog: Transitioning Gemini CLI to Antigravity CLI](https://developers.googleblog.com/en/an-important-update-transitioning-gemini-cli-to-antigravity-cli/)
