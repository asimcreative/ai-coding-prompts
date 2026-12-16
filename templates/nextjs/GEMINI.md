# {{project_name}}: project instructions for Gemini

<!--
Next.js template from ai-coding-prompts by Muhammad Asim Saleem (CC BY 4.0).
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

- Node.js {{node_version}}, package manager: {{package_manager}} (use only this one; do not create other lock files)
- Next.js {{nextjs_version}} with the {{router}} (App Router or Pages Router), React {{react_version}}, TypeScript
- Styling: {{styling}} (for example Tailwind CSS {{tailwind_version}})
- Data and back end: {{data_layer}} (for example a REST API, a headless CMS, a database through an ORM)
- Tests: {{test_stack}} (for example Vitest and Testing Library, Playwright for end-to-end)
- Hosting and deployment: {{hosting_and_deploy}}

## Next.js version warning

Next.js changes APIs and conventions between major versions (routing, data fetching, caching, configuration). Before writing framework code, check the installed version in `package.json` and read the documentation for that version. Recent versions ship their docs inside `node_modules/next/dist/docs/`; otherwise use the versioned docs on nextjs.org. Do not rely on memory for Next.js APIs, and heed deprecation warnings in the build output.

## Commands

Run from the repository root. Use these exact commands; do not substitute others.

| Task | Command |
| --- | --- |
| Install | `{{install_command}}` |
| Run locally | `{{dev_command}}` |
| Run all tests | `{{test_command}}` |
| Run one test file | `{{single_test_command}}` |
| Lint | `{{lint_command}}` |
| Type check | `{{typecheck_command}}` |
| Production build | `{{build_command}}` |
| End-to-end tests | `{{e2e_command}}` |

## Project structure

- `{{routes_dir}}`: routes, layouts, loading and error states
- `{{components_dir}}`: shared UI components (check here before creating new ones)
- `{{lib_dir}}`: data access, utilities and server-only code
- `public/`: static files
- `{{tests_dir}}`: tests
- Generated code you must not edit: {{generated_dirs}}

## Coding standards

- Follow existing patterns in the codebase first, then the conventions of the installed Next.js version.
- TypeScript strict mode. No `any`, no `@ts-ignore`; if a type is genuinely unknown, use `unknown` and narrow it.
- With the App Router: components are Server Components by default. Add the client directive only to components that need state, effects, event handlers or browser APIs, and keep those components small.
- Fetch data on the server where possible. Be explicit about caching and revalidation for every data fetch, following the docs for the installed version.
- Use the framework's `Image`, `Link` and metadata APIs instead of raw `img`, `a` for internal links, or manual head tags.
- Reuse components from `{{components_dir}}` and design tokens from `{{design_tokens_location}}`; no one-off colours or spacing values.
- Accessible by default: semantic HTML, labels for form controls, keyboard support, visible focus, alt text.
- {{project_specific_standard}}

## Do

- Read the related route, components and existing tests before changing a feature.
- For changes touching more than a couple of files, propose a short plan first and wait for approval.
- Handle loading, empty and error states for anything that fetches data.
- Add metadata (title, description) for new pages.
- Keep server-only code (database access, secrets, privileged API calls) in server-only modules.

## Don't

- Don't add, remove or upgrade npm packages without asking.
- Don't mix routers or introduce patterns from a different Next.js version than the one installed.
- Don't import server-only modules or secrets into client components.
- Don't use `useEffect` to fetch data that can be fetched on the server, or to derive state that can be computed during render.
- Don't suppress hydration, lint or type errors to make the build pass; fix the cause.
- Don't edit `.next/`, `node_modules/` or generated files.
- Don't commit or push unless asked.

## Security rules

- Never write secrets into code, tests, logs or docs. Never print env file contents.
- Only variables prefixed with `NEXT_PUBLIC_` are exposed to the browser. Never give a secret that prefix. New variables get a placeholder in `{{env_example_file}}`.
- Validate all input on the server (route handlers, server actions, API routes), even if the client already validates it.
- Check authentication and authorization inside every server action and route handler that reads or changes protected data; do not rely on hidden UI or middleware alone.
- Never render untrusted HTML without sanitising it.
- Do not log tokens, personal data or payment data.

## Testing

- Every behaviour change comes with a test. Bug fixes start with a failing test.
- Component tests query by role and label (Testing Library), not by class names or test IDs where an accessible query exists.
- Mock network calls at the boundary; tests must not call real external services.
- Critical user flows ({{critical_flows}}) have end-to-end tests.
- Run `{{single_test_command}}` while working, and `{{test_command}}`, `{{typecheck_command}}` and `{{build_command}}` before finishing.

## Git and pull requests

- Branch names: `{{branch_naming}}`
- Commit messages: `{{commit_convention}}`
- One logical change per commit. Separate refactors from behaviour changes.
- Pull request descriptions cover what, why, how to test, screenshots for UI changes, and risks.

## Definition of done

A task is done only when all of these are true:

1. The change does what was asked, and nothing that wasn't.
2. `{{test_command}}`, `{{lint_command}}`, `{{typecheck_command}}` and `{{build_command}}` pass.
3. New or changed behaviour is covered by tests.
4. UI changes work on mobile and desktop widths, by keyboard, and have no console errors or hydration warnings.
5. No `console.log` leftovers, commented-out code or stray TODOs.
6. Env example file and docs are updated if configuration or behaviour changed.
7. You have summarised what changed, how you verified it, and anything left unresolved.

## When unsure

- Ask instead of guessing, especially about business rules, data deletion and anything user-facing.
- If a command fails in a way you do not understand, stop and report the output rather than trying random fixes.
- If these instructions conflict with a direct request, follow the request and point out the conflict.
