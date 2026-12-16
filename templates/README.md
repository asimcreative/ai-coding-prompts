# Project instruction templates

Ready-to-copy instruction files that tell an AI coding assistant how your project works: the commands to run, the conventions to follow, what it must never do, and when a task counts as done.

| Stack | Folder |
| --- | --- |
| Laravel (PHP, Eloquent, Blade, Livewire or Inertia) | [laravel/](laravel/) |
| Next.js (React, TypeScript, Tailwind) | [nextjs/](nextjs/) |
| WordPress plugin (optionally WooCommerce) | [wordpress-plugin/](wordpress-plugin/) |
| Shopify theme (Online Store 2.0, Liquid) | [shopify-theme/](shopify-theme/) |
| Anything else | [generic/](generic/) |

Each folder contains the same rules in three files:

| File | Read by |
| --- | --- |
| `CLAUDE.md` | Claude Code |
| `AGENTS.md` | OpenAI Codex, and other tools that support the AGENTS.md convention (Claude Code reads it when no `CLAUDE.md` exists; Google Antigravity reads it as a workspace rule) |
| `GEMINI.md` | Gemini CLI and Google Antigravity |

Only the title and a short comment at the top differ. Everything from the first `## ` heading down is identical, and `npm test` in this repository fails if the files drift apart.

## Quick start

```bash
# from your project root, for example a Laravel app
curl -fsSL -o AGENTS.md https://raw.githubusercontent.com/asimcreative/ai-coding-prompts/main/templates/laravel/AGENTS.md
```

Or copy the file manually. Then:

1. Replace every `{{placeholder}}`. Search for `{{` to find them all.
2. Delete rules that do not apply. A shorter file that is accurate beats a long one that is half true.
3. Check every command by running it. Wrong commands are worse than no commands.
4. Commit the file so the whole team (and every assistant session) gets the same rules.
5. Revisit it when the assistant makes the same mistake twice: add a one-line rule with the reason.

## Using more than one tool

Pick the setup that matches how your team works:

- **One tool.** Copy just the matching file (`CLAUDE.md`, `AGENTS.md` or `GEMINI.md`).
- **Several tools, one source of truth (recommended).** Keep `AGENTS.md` as the real file. Claude Code can read it directly when there is no `CLAUDE.md`, or you can create a `CLAUDE.md` containing the line `@AGENTS.md` to import it and add Claude-specific notes below. Google Antigravity reads `AGENTS.md` as a workspace rule. Gemini CLI can be pointed at it with the `context.fileName` setting in `.gemini/settings.json`.
- **Several tools, separate files.** Copy all three and keep them in sync yourself. Only do this if each tool genuinely needs different instructions.

Details and caveats for each tool are in the [guides](../guides/README.md).

## What makes a good instruction file

- **Short.** These files are loaded into the assistant's context on every session. The Claude Code docs, for example, recommend keeping each `CLAUDE.md` under about 200 lines; Codex stops adding instruction files once their combined size reaches a limit (32 KiB by default).
- **Specific.** "Run `php artisan test --filter=OrderTest`" beats "run the tests". "Money is stored as integer paisa" beats "be careful with money".
- **Explains why for unusual rules.** A reason lets the assistant apply the rule sensibly to cases you did not foresee.
- **Free of secrets.** Never put credentials, hostnames of private systems or customer data in these files; they are committed and sent to the model.
- **Consistent.** Contradictory rules make assistants pick one arbitrarily. Review the file when the project changes.
