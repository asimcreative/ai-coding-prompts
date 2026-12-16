# {{project_name}}: project instructions for Gemini

<!--
Laravel template from ai-coding-prompts by Muhammad Asim Saleem (CC BY 4.0).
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

- PHP {{php_version}}, Laravel {{laravel_version}} (check `composer.json` before using version-specific features)
- Database: {{database_and_version}}
- Front end: {{frontend_stack}} (for example Blade with Alpine.js, Livewire, or Inertia with Vue or React), built with Vite
- Queue: {{queue_driver}}; cache and sessions: {{cache_driver}}
- Tests: {{test_framework}} (Pest or PHPUnit)
- Hosting and deployment: {{hosting_and_deploy}}

## Commands

Run from the repository root. Use these exact commands; do not substitute others.

| Task | Command |
| --- | --- |
| Install | `composer install && npm install` |
| Run locally | `{{dev_command}}` |
| Run all tests | `php artisan test` |
| Run one test | `php artisan test --filter={{example_test_name}}` |
| Format (Laravel Pint) | `./vendor/bin/pint` |
| Static analysis | `{{static_analysis_command}}` |
| Build assets | `npm run build` |
| Migrate (local only) | `php artisan migrate` |

## Project structure

- `app/Http/Controllers`: thin controllers, HTTP concerns only
- `app/Http/Requests`: form requests (validation and authorization)
- `app/Models`: Eloquent models, relationships, casts, scopes
- `{{domain_logic_dir}}`: business logic (for example `app/Actions` or `app/Services`)
- `app/Policies`: authorization rules
- `app/Jobs`, `app/Events`, `app/Listeners`, `app/Notifications`: async and side effects
- `database/migrations`, `database/factories`, `database/seeders`
- `resources/views`, `resources/js`: front end
- `routes/web.php`, `routes/api.php`, `routes/console.php`
- `tests/Feature`, `tests/Unit`

## Coding standards

- Follow existing patterns in the codebase first, then Laravel conventions. Formatting is enforced by Pint.
- Controllers validate with form requests, authorize with policies, delegate business logic to `{{domain_logic_dir}}`, and return responses or API resources.
- Use `$request->validated()`, never `$request->all()`, when creating or updating models.
- Call `env()` only inside `config/` files; read settings with `config()` elsewhere (env values are not available once config is cached).
- Prevent N+1 queries: eager load relationships (`with`, `load`, `withCount`) for anything used in loops, views or resources.
- Use API resources for JSON responses; never return models with hidden or sensitive attributes directly.
- Store money as integers in the smallest unit ({{money_unit}}) or as decimals with fixed precision, never floats.
- Use PHP backed enums for fixed sets of values, and casts for dates, enums and JSON.
- User-facing strings go through translation helpers if the app is multilingual.
- {{project_specific_standard}}

## Do

- Read the related controller, model, policy and existing tests before changing a feature.
- For changes touching more than a couple of files, propose a short plan first and wait for approval.
- Create a new migration for every schema change, with a working `down()` method.
- Queue slow work (emails, external APIs, imports, image processing), and make jobs safe to run twice.
- Add or update a model factory whenever you add or change a model.
- Use existing helpers, traits, components and packages before writing new ones.

## Don't

- Don't edit migrations that may have run in production; add a new migration instead.
- Don't run `migrate:fresh`, `db:wipe`, `migrate:reset` or seeders against any database other than a local or test one.
- Don't add or upgrade Composer or npm packages without asking.
- Don't edit `vendor/`, `node_modules/` or compiled assets in `public/build`.
- Don't put business logic in Blade views, routes files or migrations.
- Don't disable CSRF protection, mass-assignment protection or authorization to make something work.
- Don't commit or push unless asked.

## Security rules

- Never write secrets into code, tests, logs or docs. Never print `.env` contents. New settings go in `config/` and get a placeholder entry in `.env.example`.
- Authorize every action that reads or changes protected data (policies, `authorize()`, `can` middleware). Scope list and export queries to what the user may see, not only single-record views.
- Use Eloquent or the query builder with bindings. Never interpolate user input into `DB::raw`, `whereRaw`, `orderByRaw` or similar.
- Use escaped Blade echo for output. Use the unescaped echo only for trusted, sanitised HTML, and say why in a comment.
- Validate file uploads (type, size) and store them outside the public web root unless they are meant to be public.
- Scope `exists:` and `unique:` validation rules to the current tenant or user where data is tenant-owned.
- Do not log passwords, tokens, payment data or personal data.

## Testing

- Every behaviour change comes with a feature or unit test. Bug fixes start with a failing test.
- Feature tests use factories and the project's database refresh trait, and assert database state as well as responses.
- Fake external effects: `Mail::fake()`, `Queue::fake()`, `Notification::fake()`, `Event::fake()`, `Http::fake()` (with stray requests prevented where supported).
- Test authorization explicitly, including a user trying to access another user's record.
- Run `php artisan test --filter=...` while working and `php artisan test` before finishing.

## Git and pull requests

- Branch names: `{{branch_naming}}`
- Commit messages: `{{commit_convention}}`
- One logical change per commit. Separate refactors from behaviour changes.
- Pull request descriptions cover what, why, how to test (including migrations and env changes), and risks.

## Definition of done

A task is done only when all of these are true:

1. The change does what was asked, and nothing that wasn't.
2. `php artisan test`, `./vendor/bin/pint --test` and `{{static_analysis_command}}` pass.
3. New or changed behaviour is covered by tests, including authorization and validation.
4. Migrations run and roll back cleanly on a fresh local database.
5. No `dd()`, `dump()`, `ray()`, `Log::debug` leftovers or commented-out code.
6. `.env.example`, config and docs are updated if configuration or behaviour changed.
7. You have summarised what changed, how you verified it, and anything left unresolved.

## When unsure

- Ask instead of guessing, especially about business rules, data deletion, money and anything user-facing.
- If a command fails in a way you do not understand, stop and report the output rather than trying random fixes.
- If these instructions conflict with a direct request, follow the request and point out the conflict.
