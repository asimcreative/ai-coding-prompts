# Contributing

Thanks for helping improve this library. The goal is a small number of prompts that are genuinely worth reusing, not the biggest list on GitHub. A pull request that sharpens one prompt is as welcome as one that adds ten.

## Ground rules

1. **Specific beats clever.** A good prompt names the inputs it needs, the constraints that matter, and the shape of the answer. If you cannot say when you would reach for it, it does not belong here.
2. **Accuracy over volume.** Only state tool behaviour (file names, commands, flags) that you have checked against the tool's current official docs. If something changes often, link to the docs instead of copying details.
3. **No hype, no filler.** No "10x", no "ultimate", no emoji walls.
4. **Never encourage pasting secrets.** Prompts must not ask for API keys, passwords, tokens, customer personal data or production `.env` files. Where real data would help, ask for a redacted or synthetic sample.
5. **Verification is part of the prompt.** Prompts that produce code should ask the assistant to state assumptions and say how to verify the result (tests to run, what to check by hand).

## Prompt format

Prompts live in `prompts/<category>.md`. Each file starts with a `# Title` and a one-paragraph description, followed by one `## ` section per prompt:

````markdown
## Short descriptive title

**When to use:** One sentence on the situation this prompt is for.

**Prompt:**

```text
The prompt itself. Use {{snake_case_placeholders}} for anything the user
must fill in. Keep instructions concrete and ask for a specific output format.
```

**Tips and variations:**

- How to adapt it, what to add for a stricter answer, common pitfalls.

**Good output looks like:**

- Optional. Checkable criteria for judging the answer.
````

Rules enforced by `npm test`:

- The three required labels (**When to use:**, **Prompt:**, **Tips and variations:**) appear in that order, exactly as written above.
- The **Prompt:** label is followed by a fenced code block.
- Placeholders are `{{lower_snake_case}}`. Do not put template syntax that uses double braces (Blade, Liquid, Vue, Handlebars) inside a prompt block, because it is indistinguishable from a placeholder. Describe it in words instead, for example "Liquid output tags".
- Prompt titles are unique across the whole library.
- Every relative link and `#anchor` resolves.
- `prompts/README.md` is generated. After adding or renaming prompts, run `npm run index` and commit the result.

## Templates

Each folder in `templates/` ships the same rules in three files: `CLAUDE.md`, `AGENTS.md` and `GEMINI.md`. Only the part above the first `## ` heading may differ (the title and a short tool-specific note). Everything from the first `## ` heading down must be byte-for-byte identical, and `npm test` fails if the files drift apart. Edit one file, then copy the shared part to the other two.

Keep templates short. Instruction files are loaded into the assistant's context on every session, so every line costs attention. Claude Code's documentation, for example, recommends keeping each `CLAUDE.md` under about 200 lines.

> Note for Claude Code users working on this repository: Claude Code can load `CLAUDE.md` files from subdirectories on demand when it reads files there, so it may pick up `templates/*/CLAUDE.md` as if they were instructions while you edit them. That is expected. Tell it the files are templates, or exclude them with the `claudeMdExcludes` setting described in the Claude Code memory docs.

## Running the checks

```bash
npm test          # validates prompts, links, templates and the index
npm run index     # regenerates prompts/README.md
```

No dependencies are needed; Node.js 18 or newer is enough.

## Commit messages

Use short, imperative messages with a type prefix, for example `feat(prompts): add queue retry audit` or `fix(templates): correct Pest command`.

## Licensing of contributions

By contributing you agree that your contribution is licensed under the same terms as the rest of the repository: content under CC BY 4.0 and code in `scripts/` under MIT. See [LICENSE](LICENSE) and [LICENSE-MIT](LICENSE-MIT).
