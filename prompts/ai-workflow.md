# AI Workflow

Meta-prompts for working with a coding assistant itself: planning before editing, keeping changes small, reviewing what it produced, and carrying context between sessions. These work in any agentic tool (Claude Code, Codex, Gemini CLI, Antigravity) and in plain chat.

## Plan before writing any code

**When to use:** At the start of any change bigger than a one-line fix, so you can correct the approach before the assistant edits files.

**Prompt:**

```text
I want to {{goal}}.

Before you change anything, investigate and produce a plan. Do not edit files yet.

1. Read the code that is relevant to this change and list the files you looked at.
2. Describe how the current implementation works in 3-6 bullet points.
3. Propose the change as a numbered list of small steps. For each step give:
   - the files it touches
   - what changes and why
   - how we will verify it (test name, command, or manual check)
4. List assumptions you are making and questions you need me to answer.
5. Call out risks: data migrations, public API changes, performance, security.

Constraints: {{constraints}}
Stop after the plan and wait for my go-ahead.
```

**Tips and variations:**

- In Claude Code you can start in plan mode (`claude --permission-mode plan`, or Shift+Tab during a session) so file edits are held until you approve the plan. In Antigravity, planning mode produces an implementation plan artifact you can comment on.
- Add "Prefer the smallest change that solves the problem" if the assistant tends to over-engineer.
- If the plan has more than about 8 steps, ask it to split the work into separate tasks you can ship independently.

**Good output looks like:**

- Names real files and functions from your repository, not generic ones.
- Every step has a verification method.
- Questions are specific ("Should archived users be included?"), not filler.

## Ask clarifying questions first

**When to use:** When a request is vague or comes from a client or ticket and you suspect hidden requirements.

**Prompt:**

```text
Here is a task I have been given:

---
{{task_description}}
---

Do not start implementing. First, ask me the questions you need answered to do this well.

- Group questions under: Scope, Data, Edge cases, UX, Non-functional (performance, security, accessibility), Delivery.
- Ask at most 12 questions, most important first.
- For each question, give your default assumption in brackets so I can just reply "ok" to accept it.
- Skip questions the codebase can answer; look those up yourself and tell me what you found.
```

**Tips and variations:**

- The bracketed defaults make it fast to answer: you only correct the wrong ones.
- For client work, pair this with [Scope clarification questions for a client](agency.md#scope-clarification-questions-for-a-client) to produce a client-friendly version.

## Implement in small verified steps

**When to use:** After you have approved a plan and want the assistant to execute it without large, unreviewable diffs.

**Prompt:**

```text
Implement the approved plan one step at a time.

For each step:
1. Make only the changes for that step.
2. Run {{verify_command}} (and any narrower test that covers the step).
3. Show me: the files changed, a one-paragraph summary, and the test output.
4. If a test fails, fix it within the same step. If you cannot fix it in two attempts, stop and explain what you tried.

Rules:
- Do not refactor unrelated code or rename things outside the plan.
- Do not add dependencies without asking.
- If you discover the plan is wrong, stop and propose a revised plan instead of improvising.

Start with step 1.
```

**Tips and variations:**

- Commit after each green step so you can roll back cleanly. Ask: "Suggest a commit message for this step."
- If your tool supports checkpoints or rewind, small steps make them much more useful.

## Review your own diff before I commit

**When to use:** After the assistant finishes a change, as a self-check before you read the diff yourself.

**Prompt:**

```text
Review the uncommitted changes (run `git diff` and `git status`, including untracked files) as if you were a strict senior reviewer who did not write them.

Check for:
- Code that does not match the stated goal: {{goal}}
- Leftover debug output, commented-out code, TODOs you introduced
- Missing error handling, unhandled null/empty cases
- Security issues: unescaped output, missing authorization, unvalidated input, secrets in code
- Tests that were weakened, skipped or deleted
- Changes to files that should not have been touched

Output a table: File | Line | Severity (blocker/major/minor) | Issue | Suggested fix.
Then a verdict: ready to commit, or not. Do not make changes until I confirm.
```

**Tips and variations:**

- Assistants are better at reviewing code in a fresh context. If your tool supports it, run this in a new session or a subagent.
- Add "Also list anything you changed that I did not ask for" to catch scope creep.

**Good output looks like:**

- Points to exact lines, not general advice.
- Explicitly flags any test that was modified to pass rather than fixed.

## Write a session handoff note

**When to use:** Before ending a long session, clearing context, or handing work to a colleague or another tool.

**Prompt:**

```text
Write a handoff note for whoever continues this work (possibly you, in a fresh session with no memory of this one). Save it to {{handoff_file_path}}.

Include:
1. Goal: one sentence.
2. Done so far: bullet list with file paths.
3. Current state: what works, what is broken, the last test run result.
4. Decisions made and why (so they are not re-litigated).
5. Next steps: an ordered list, each small enough for one sitting.
6. Gotchas: anything surprising about this codebase that cost time.
7. Commands: exact commands to run the app and the relevant tests.

Keep it under 60 lines. No narrative, just facts.
```

**Tips and variations:**

- Start the next session with "Read {{handoff_file_path}} and continue from Next steps".
- Keep handoff notes out of version control unless your team wants them, for example by adding the folder to `.gitignore`.

## Turn a correction into a project rule

**When to use:** When you have corrected the assistant on the same thing twice and want the fix to stick in future sessions.

**Prompt:**

```text
You made this mistake: {{mistake}}
The correct approach in this project is: {{correct_approach}}

Draft a rule for our project instruction file ({{instruction_file}}) that would prevent this in future sessions.

Requirements:
- One to three lines, written as a direct instruction.
- Include the reason in a few words, so the rule can be applied sensibly to new cases.
- Say which section of the file it belongs in.
- Check the existing file for a rule that conflicts with or duplicates this one and tell me.

Show me the proposed edit before applying it.
```

**Tips and variations:**

- Rules with a reason ("Use `Money` value objects, never floats, because rounding errors broke invoices") generalise better than bare commands.
- Review instruction files every few weeks and delete rules that no longer apply; contradictory rules make assistants pick one arbitrarily.

## Draft a project instruction file from the repository

**When to use:** When adding an assistant to an existing project that has no `CLAUDE.md`, `AGENTS.md` or `GEMINI.md` yet, and you want a draft grounded in the real code.

**Prompt:**

```text
Explore this repository and draft a project instruction file for AI coding assistants, saved as {{instruction_file}}.

Find out (from config files, scripts, CI files and existing code, not guesses):
- What the project is and who uses it, in two sentences
- Tech stack with versions from lock or manifest files
- Exact commands to install, run, test, lint, format and build
- Directory layout: the 5-10 folders that matter and what lives in each
- Conventions that are visible in the code: naming, architecture patterns, error handling, test style

Then write the file with these sections: Project overview, Commands, Project structure, Coding standards, Do, Don't, Security rules, Definition of done.

Rules for the file:
- Under 150 lines. Only include what an assistant could not infer quickly by itself.
- Mark anything you could not confirm with "TODO: confirm".
- Do not include secrets, hostnames or credentials.
```

**Tips and variations:**

- Built-in commands can do a first pass: `/init` in Claude Code creates a starter `CLAUDE.md`, `/init` in Codex creates an `AGENTS.md`, and `/init` in Gemini CLI creates a `GEMINI.md`. Use this prompt when you want more control over the structure.
- Compare the draft against the ready-made files in [templates/](../templates/README.md) and keep the best of both.

**Good output looks like:**

- Commands are copied from `package.json`, `composer.json`, `Makefile` or CI config, not invented.
- No generic advice such as "write clean code".

## Get a second opinion on an approach

**When to use:** When you (or the assistant) have chosen a design and want it challenged before investing in it.

**Prompt:**

```text
Here is the approach we plan to take:

{{proposed_approach}}

Context: {{context}}

Argue against it. Act as an experienced engineer who has seen this kind of design fail.
1. The three most likely ways this goes wrong in production, with a concrete scenario for each.
2. What it will cost to change course later if we are wrong.
3. Two alternative approaches, with trade-offs in a short table (complexity, performance, time to build, operational risk).
4. Your recommendation, and what evidence would change your mind.

Be direct. If the approach is fine, say so and explain why the risks are acceptable.
```

**Tips and variations:**

- Asking an assistant to argue against an idea counters its tendency to agree with whatever you propose.
- Running the same prompt in a different tool or model gives you a genuinely independent read.
