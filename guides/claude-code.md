# Claude Code

Claude Code is Anthropic's agentic coding tool. It reads your code, edits files and runs commands from the terminal, and is also available in IDEs, a desktop app and on the web. This guide covers the project-level setup that makes it effective. For installation, see the [official docs](https://code.claude.com/docs).

*Last checked against the official documentation: December 2026.*

## Project memory: `CLAUDE.md`

Claude Code starts each session with a fresh context. `CLAUDE.md` files carry your instructions across sessions. They are plain Markdown, and Claude reads them at the start of every session.

| Scope | Location | Use for | Shared with |
| --- | --- | --- | --- |
| User | `~/.claude/CLAUDE.md` | Personal preferences for all projects | Only you |
| Project | `./CLAUDE.md` or `./.claude/CLAUDE.md` | Team conventions, commands, architecture | Team, through version control |
| Local | `./CLAUDE.local.md` | Personal notes for one project, such as your sandbox URLs | Only you (add it to `.gitignore`) |

How they load:

- Files in your working directory and the directories above it are loaded at launch. They are concatenated, not overridden, from the highest directory down, so instructions closer to where you started are read last.
- `CLAUDE.md` files in subdirectories load on demand, when Claude works with files in those directories.
- After `/compact`, the project-root `CLAUDE.md` is re-read from disk.

Useful commands:

- `/init` analyses the codebase and generates a starter `CLAUDE.md`. If one exists, it suggests improvements instead of overwriting it.
- `/memory` lists the memory files that apply, lets you open them in your editor, and toggles auto memory.

Keep each file focused. The docs recommend under about 200 lines per `CLAUDE.md`; longer files cost context and reduce how reliably instructions are followed. Contradictory instructions may be resolved arbitrarily, so review the files periodically.

The ready-made [templates](../templates/README.md) in this repository include a `CLAUDE.md` for each stack.

## Imports

A `CLAUDE.md` can pull in other files with `@path/to/file`:

```markdown
See @README.md for the project overview.

# Conventions
@docs/conventions.md
```

- Relative paths resolve relative to the file that contains the import.
- Imports can be nested up to four levels deep.
- Imports inside code spans and code blocks are ignored, so write `` `@README.md` `` to mention a path without importing it.
- On Windows, write import paths with forward slashes.
- Imported files load together with the importing file, so imports help organisation but do not save context.
- Imports that point outside the project trigger a one-time approval prompt.

## Modular rules: `.claude/rules/`

For larger projects, put topic-specific rules in `.claude/rules/*.md` (subfolders are discovered too). A rule can be limited to certain files with `paths` frontmatter, so it only loads when Claude works with matching files:

```markdown
---
paths:
  - "app/Http/**/*.php"
  - "routes/**/*.php"
---

# HTTP layer rules
- Validate with form requests; authorize with policies.
```

Personal rules for every project can live in `~/.claude/rules/`.

## Working with `AGENTS.md`

If your repository already uses `AGENTS.md` for other tools:

- Recent versions of Claude Code read `AGENTS.md` directly when there is no `CLAUDE.md` or `CLAUDE.local.md` in the working directory or above it. If a `CLAUDE.md` exists, by default only the `CLAUDE.md` files are read; a setting can load both.
- The portable approach that works on all versions: create a `CLAUDE.md` that imports it, then add any Claude-specific notes below:

  ```markdown
  @AGENTS.md

  ## Claude Code specifics
  - Use plan mode for changes touching more than two files.
  ```

Run `/memory` to confirm which files were loaded.

## Plan mode

Plan mode makes Claude research and propose a plan before editing. File edits are held until you approve the plan.

- Start in plan mode: `claude --permission-mode plan`
- Switch during a session: press Shift+Tab to cycle permission modes, or prefix a single prompt with `/plan`.
- At the approval prompt you can approve, keep planning, or edit the plan in your editor first.

Use it for any change you would want to review before it happens. Note from the docs: shell commands run while exploring can still change files, so plan mode is not a sandbox.

## Permissions

Permission modes set the baseline, and rules in settings files pre-approve or block specific tools.

| Mode | What runs without asking you |
| --- | --- |
| `default` (also called Manual) | Reading files in the project |
| `acceptEdits` | Reading, file edits and common filesystem commands such as `mkdir` and `mv` |
| `plan` | Reading, plus commands a classifier approves; edits wait for your approval of the plan |
| `auto` | Everything, with a classifier model reviewing actions instead of you |
| `dontAsk` | Reading and pre-approved tools; anything that would prompt is denied |
| `bypassPermissions` | Almost everything; only for isolated containers and VMs |

**Check which mode you start in.** Since version 2.1.283, a new session in the terminal or in VS Code starts in `auto`, not in the mode that asks before each edit and command. On Pro, Max, Ultra and Team plans this was already the case in earlier versions. To be asked again, start with `claude --permission-mode default`, or make it the default for a project in `.claude/settings.json`:

```json
{
  "permissions": {
    "defaultMode": "default"
  }
}
```

A project can choose a stricter mode this way, but not a looser one: `auto` and `bypassPermissions` are ignored in project settings. Scripts with `claude -p` start in `default`, where calls that need approval are denied unless a rule allows them.

Project rules live in `.claude/settings.json` under `permissions` with `allow`, `ask` and `deny` lists. Deny rules apply in every mode.

A sensible starting point for a web project is to allow your test and lint commands and deny destructive ones:

```json
{
  "permissions": {
    "allow": ["Bash(php artisan test *)", "Bash(npm run lint)"],
    "deny": ["Bash(git push *)", "Read(./.env)", "Read(./.env.*)"]
  }
}
```

Check the [permissions documentation](https://code.claude.com/docs/en/permissions) for the exact rule syntax supported by your version before relying on it, and only use the modes that skip approvals in isolated environments.

## Hooks

`CLAUDE.md` asks; a hook enforces. A hook is a command of yours that Claude Code runs at a fixed point, for example before a tool call (`PreToolUse`) or after one (`PostToolUse`). It gets the details as JSON on standard input. Exit code 0 means no objection; exit code 2 blocks the call and passes your error message to Claude.

This one refuses shell commands that name an `.env` file, which the `Read` deny rules above do not fully cover. Save it as `.claude/hooks/block-env.mjs`:

```js
let input = '';
for await (const chunk of process.stdin) input += chunk;

let command;
try {
  command = JSON.parse(input).tool_input?.command ?? '';
} catch {
  console.error('Blocked: the hook could not read its input.');
  process.exit(2);
}

// .env and .env.production, but not .env.example or process.env
if (/(^|[^\w.-])\.env(?!\.example\b)(\.[\w-]+)*(?![\w-])/.test(command)) {
  console.error('Blocked: this command names an env file. Read .env.example instead.');
  process.exit(2);
}
```

Register it in `.claude/settings.json`:

```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Bash|PowerShell",
        "hooks": [
          { "type": "command", "command": "node \"$CLAUDE_PROJECT_DIR\"/.claude/hooks/block-env.mjs" }
        ]
      }
    ]
  }
}
```

Test a hook by hand before you rely on it:

```bash
echo '{"tool_input":{"command":"cat .env"}}' | node .claude/hooks/block-env.mjs; echo "exit $?"
```

```text
Blocked: this command names an env file. Read .env.example instead.
exit 2
```

The script catches mistakes, not tricks: `cat .e*` still gets through. For a hard limit on what commands can read, use the [sandbox](https://code.claude.com/docs/en/sandboxing). Hooks run with your user's rights, so read the hooks of a repository before you trust it. All events and fields are in the [hooks guide](https://code.claude.com/docs/en/hooks-guide).

## Sessions and context

- `claude --continue` resumes the most recent session in the current directory; `claude --resume` (or `/resume` inside a session) lets you pick one.
- `/compact` summarises the conversation to free up context.
- Reference files in a prompt with `@`, for example `Explain the logic in @app/Services/CartTotals.php`.
- Ask Claude to "use a subagent to investigate ..." to keep large explorations out of your main context.
- `claude --worktree <name>` starts an isolated session in its own git worktree, useful for parallel tasks.
- `claude -p "<prompt>"` runs non-interactively, for scripts and CI.

## Tips that pay off

1. Start every non-trivial task in plan mode and approve the plan before edits.
2. Put the exact test and lint commands in `CLAUDE.md` and make running them part of the definition of done.
3. When Claude repeats a mistake, ask it to add a rule to `CLAUDE.md` (or edit the file via `/memory`).
4. Add `Read` deny rules for `.env` files in project settings so Claude's file tools do not pull secrets into context. This blocks the file tools, not every possible shell command, so keep the "never print env files" rule in `CLAUDE.md` too.
5. Clear or compact context between unrelated tasks.

## Sources

- [How Claude remembers your project (memory)](https://code.claude.com/docs/en/memory)
- [Permission modes](https://code.claude.com/docs/en/permission-modes)
- [Hooks guide](https://code.claude.com/docs/en/hooks-guide)
- [Common workflows](https://code.claude.com/docs/en/common-workflows)
