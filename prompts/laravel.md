# Laravel

Prompts for everyday Laravel work: migrations, Eloquent performance, API resources, validation, queues, authorization, Livewire and Inertia. They ask the assistant to read your existing code first and match your Laravel version, because conventions changed noticeably between major versions.

## Write a safe, reversible migration

**When to use:** When you need a new table or a schema change and want a migration that is correct, indexed and reversible.

**Prompt:**

```text
Write a Laravel migration for this change: {{schema_change}}

First check composer.json for the Laravel version and read two recent migrations in database/migrations to match their style (anonymous classes, naming).

Requirements:
- Correct column types and sizes for the data (money as integer minor units or decimal with explicit precision, never float)
- Nullable only where the business allows missing values; sensible defaults
- Foreign keys with an explicit on-delete behaviour that matches the business rule, and indexes for columns used in WHERE, ORDER BY or joins
- Unique constraints for anything that must not be duplicated
- A down() method that fully reverses up(), or a comment explaining why it cannot
- Update the model: fillable or guarded, casts, relationships

Also tell me if this migration could lock a large table or fail on existing data (for example adding a non-nullable column without a default).
```

**Tips and variations:**

- Give approximate row counts for tables being altered; the advice on locking depends on it.
- Ask for a matching factory update so tests keep working.

**Good output looks like:**

- Every foreign key has an index and a deliberate on-delete choice.
- It warns about existing rows that would violate new constraints.

## Plan a zero-downtime schema change

**When to use:** When altering a large, busy production table (renaming or changing a column, adding a constraint) without taking the site down.

**Prompt:**

```text
We need to {{schema_change}} on the {{table_name}} table, which has about {{row_count}} rows and receives {{write_rate}}. Database: {{database_engine_and_version}}. We deploy with {{deploy_method}}.

Plan it as an expand and contract change across multiple deploys:
1. Expand: add the new structure without breaking the current code.
2. Dual-write or backfill: how to copy existing data in batches (chunk size, throttling, how to resume), with an Artisan command.
3. Switch reads to the new structure.
4. Contract: remove the old structure once nothing uses it.

For each phase give the migration, the code changes, how to verify it, and how to roll back. Note which operations lock the table on this database engine and version, and alternatives if a lock is unacceptable.
```

**Tips and variations:**

- Locking behaviour differs between MySQL, MariaDB and PostgreSQL versions; always state the exact engine and version, and verify the advice against its documentation.
- On shared hosting without shell access, add "every step must be runnable through a web-triggered or scheduled command".

## Audit Eloquent for N+1 queries

**When to use:** When a page or API endpoint runs far more queries than it should, or before a feature goes live with real data volumes.

**Prompt:**

```text
Audit {{scope}} (controllers, resources, views, Livewire components or jobs) for N+1 query problems.

1. Trace each request path and list relationships accessed inside loops, including in Blade views, API resources, accessors and appended attributes.
2. For each N+1: the file and line where the loop happens, the relationship, and the fix (with(), load(), loadMissing(), withCount(), withSum() or a subquery select).
3. Watch for over-eager loading too: relationships loaded but never used, or whole models loaded when only a count or one column is needed.
4. Suggest how to prevent regressions, for example Model::preventLazyLoading() in non-production environments.

Show the code changes. If you can run the app or tests, compare the query count before and after (for example with DB::listen or the project's debugbar).
```

**Tips and variations:**

- Nested resources are the most common hidden source: a resource that loads a relationship of a relationship for every item.
- `preventLazyLoading()` can be noisy on a legacy codebase; enable it in tests first.

**Good output looks like:**

- Each fix states the expected query count change (for example "51 queries to 3 for 50 orders").

## Create API resources for a model

**When to use:** When building or cleaning up a JSON API and you want consistent, explicit response shapes.

**Prompt:**

```text
Create Laravel API resources for {{model_name}}: a single resource and, if useful, a collection with pagination metadata.

Read the model, its relationships and casts, and any existing resources in app/Http/Resources to match conventions.

Requirements:
- Expose only fields the client needs: {{fields_needed}}. Never expose passwords, tokens, internal flags or other users' personal data.
- Include relationships only when loaded (whenLoaded) and counts only when present (whenCounted).
- Consistent formats: ISO 8601 dates, money as {{money_format}}, enums as their value plus a label if the client needs it.
- Conditional fields for authorised users only (when() with a policy check), where relevant.
- Use the resource in {{controller}} and update or add a feature test that asserts the JSON structure.
```

**Tips and variations:**

- Paste an example response your front end expects to make the assistant match it exactly.
- Ask for the resource to avoid triggering queries itself; it should only read what the controller loaded.

## Write a form request with thorough validation

**When to use:** When a controller validates input inline, or validation is incomplete and bad data is reaching the database.

**Prompt:**

```text
Create a form request for {{action}} handled by {{controller_method}}.

Fields and business rules:
{{fields_and_rules}}

Requirements:
- authorize() uses the relevant policy or returns true only if authorization happens elsewhere (say where)
- Rules for type, size, format and existence (exists: with any scoping needed, for example to the current tenant or user)
- Unique rules that ignore the current record on update
- Conditional rules where fields depend on each other
- Custom, human-readable messages and attribute names for anything the default message makes confusing
- prepareForValidation() for normalisation (trim, lowercase emails, strip formatting from phone numbers) when appropriate

Then update the controller to use $request->validated() only, and add tests for the important rules.
```

**Tips and variations:**

- An `exists:` rule without tenant or owner scoping lets users attach records that belong to someone else; ask the assistant to check this.
- For local phone numbers, describe the accepted formats explicitly rather than relying on a generic regex.

## Design a reliable queued job

**When to use:** When moving slow or failure-prone work (emails, API calls, imports, image processing) into a queue.

**Prompt:**

```text
Create a queued job for {{task}}. Queue driver: {{queue_driver}}. It is dispatched from {{dispatch_location}}.

Design it for failure:
- Idempotent: safe to run twice for the same input (explain how)
- Retries: tries, backoff and a sensible timeout; which exceptions should fail immediately instead of retrying
- Uniqueness or overlap protection if duplicates are harmful (ShouldBeUnique or the WithoutOverlapping middleware)
- Rate limiting if it calls an external API with limits
- failed() method that records or notifies something useful
- Pass IDs or small data to the constructor, not large objects; handle the model having been deleted before the job runs
- Dispatch after the database transaction commits if it is dispatched inside one

Write a test that fakes the queue for dispatch, and a test that runs the job's handle method directly for its logic.
```

**Tips and variations:**

- On shared hosting where a long-running worker is not possible, ask how to process the queue from the scheduler instead, and what limits that implies.
- Ask for a short note on how to monitor failed jobs (the failed jobs table, Horizon, or alerts).

## Add authorization with policies

**When to use:** When authorization checks are scattered or missing, or you are adding roles and permissions.

**Prompt:**

```text
Add authorization for {{model_name}} using a Laravel policy.

Business rules:
{{authorization_rules}}

1. Read the existing policies, gates, and any roles or permissions package in use, and follow that approach.
2. Write the policy methods (viewAny, view, create, update, delete, plus any custom abilities like {{custom_abilities}}).
3. Apply authorization everywhere the model is accessed: controllers, form requests, Livewire actions, API routes, queued actions triggered by users. List each place.
4. Scope list queries so users only ever see records they are allowed to see. A policy check on a single record does not protect an index page.
5. Write tests for each rule, including a user trying to access another user's record by ID.
```

**Tips and variations:**

- Step 4 is the one most often missed: index endpoints and exports leak data even when show() is protected.
- For multi-tenant apps, mention how tenancy is implemented (global scope, tenant_id column, separate databases).

## Build a Livewire component

**When to use:** When building an interactive UI piece (filterable table, multi-step form, live search) in a Livewire project.

**Prompt:**

```text
Build a Livewire component for {{feature}}. Check composer.json for the Livewire version and follow the conventions of existing components in this project.

Requirements:
- Public properties only for state the view needs; never put secrets or models with sensitive attributes in public properties, because they are sent to the browser
- Validate every action's input on the server; do not trust public property values
- Authorize every action that changes data, using the existing policies
- Debounce live inputs that trigger queries, and paginate results
- Avoid N+1 queries in the render method
- Loading states for slow actions, and accessible markup (labels, focus management after actions)

Write a Livewire test covering the main interactions, validation errors and an unauthorised user.
```

**Tips and variations:**

- Livewire's API changed between major versions; ask the assistant to confirm which version's syntax it is using.
- Paste a screenshot or wireframe if the layout matters.

## Build an Inertia page

**When to use:** When adding a page to a Laravel + Inertia app with a Vue or React front end.

**Prompt:**

```text
Add an Inertia page for {{feature}} using {{frontend_framework}} (Vue or React), matching existing pages in resources/js/Pages.

Back end:
- Controller method that returns Inertia::render with only the props the page needs (no full models with hidden attributes; use resources or explicit arrays)
- Validation through a form request; errors surface automatically to the page
- Authorization through the existing policies

Front end:
- Use the project's existing layout and components
- Use Inertia's form helper for submission, showing validation errors per field and a processing state
- Accessible form controls with labels, and focus moved to the first error on failure

Add a feature test that asserts the Inertia component name and the props (AssertableInertia), plus validation and authorization tests.
```

**Tips and variations:**

- Ask the assistant to check for shared data in the Inertia middleware so it does not duplicate props already shared globally.
- For large datasets, ask for server-side pagination and filtering rather than sending everything as props.

## Write an Artisan command for a one-off data fix

**When to use:** When production data needs correcting or backfilling and a raw SQL query in a database client is too risky.

**Prompt:**

```text
Write an Artisan command that {{data_fix}}.

Safety requirements:
- A --dry-run option that is the default; the command only writes with an explicit --force (or similar) flag
- Process records in chunks (chunkById) so memory stays flat on large tables
- Wrap each chunk in a transaction where partial updates would be harmful
- Log what changed (IDs and old and new values for key fields) to a dedicated log or table so the change can be audited or reversed
- Idempotent: running it twice does not change already-fixed records
- Print a summary at the end: records scanned, changed, skipped, failed

Also write a test that seeds a few broken and correct records and asserts the result, and tell me how to run it on the server.
```

**Tips and variations:**

- Take a database backup before running data fixes in production, even with a dry run.
- On hosts without SSH, ask for a way to trigger the command safely (for example a temporary scheduled run) and a reminder to remove it afterwards.

## Production readiness audit for a Laravel app

**When to use:** Before launching a Laravel app or moving it to a new server.

**Prompt:**

```text
Audit this Laravel application for production readiness. Target server: {{server_description}}.

Check the code and config (not the real .env; ask me for values by name if needed) for:
- APP_DEBUG off and APP_ENV set for production; no debug or development packages active in production
- Config, route, view and event caching in the deploy process
- Session, cookie and HTTPS settings (secure cookies, trusted proxies, HSTS if appropriate)
- Queue workers and the scheduler: how they are kept running on this server
- Storage: the public storage link, writable directories, backups of uploaded files
- Logging: channel, rotation, and that personal data is not logged
- Mail: real transport configured, and failure handling
- Rate limiting on login, password reset and public APIs
- Error pages that do not leak details
- Database: migrations up to date, backups and a tested restore

Output a checklist with pass, fail or unknown for each item and the fix for each fail.
```

**Tips and variations:**

- Pair with [cPanel deployment checklist](devops.md#cpanel-deployment-checklist) if you deploy to shared hosting.
- "Unknown" items are your list of things to verify on the actual server.

## Send a notification on multiple channels

**When to use:** When users need to be notified by email and another channel (database, SMS, WhatsApp, Slack) for an event.

**Prompt:**

```text
Create a Laravel notification for {{event}} sent to {{recipients}} through these channels: {{channels}}.

Requirements:
- Use the built-in channels where possible; for third-party channels, use a well-maintained package or a small custom channel class (tell me which and why)
- via() respects user preferences if the project stores them
- Queue the notification so a slow provider does not slow the request
- Email: a clear subject, plain language and one primary action; localisation through the existing translation files if the app is multilingual
- Database channel: a payload the front end can render without extra queries
- Do not include sensitive data (full card numbers, passwords, one-time codes in previews) in message bodies

Write tests using Notification::fake() that assert who receives it and on which channels.
```

**Tips and variations:**

- For SMS or WhatsApp providers, keep provider credentials in config and env variables only, and fake the HTTP calls in tests.
- Ask for a notification preview route in local development to check email layout quickly.
