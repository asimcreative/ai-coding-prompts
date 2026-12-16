# Refactoring

Prompts for changing the structure of code without changing what it does. Every prompt here insists on a safety net (existing or characterization tests) and small, reviewable steps.

## Extract a service from a fat controller

**When to use:** When a controller action has grown business logic, queries and side effects that should live elsewhere.

**Prompt:**

```text
Refactor {{controller_method}} so the controller only handles HTTP concerns (validation, authorization, calling the domain code, returning a response).

1. Read the method and list each responsibility it currently has.
2. Propose where each piece should go, following patterns already used in this project ({{existing_patterns}}, for example Action classes, Services, Form Requests, Jobs, Events). Do not introduce a new pattern if an existing one fits.
3. Check that tests cover the current behaviour. If not, write feature tests first and run them.
4. Move the logic in small steps, running the tests after each step.
5. Show the final controller method and the new class(es).

Keep public behaviour identical: same responses, status codes, events and database writes.
```

**Tips and variations:**

- Name the target pattern if your team has one ("single-method Action classes in app/Actions with an `execute` method").
- Ask for the new class to receive dependencies through the constructor so it can be unit tested.

**Good output looks like:**

- The controller method shrinks to a handful of lines.
- Tests were run before and after, and the output is shown.

## Remove duplication across files

**When to use:** When the same logic has been copied into several places and fixes keep being applied to only some copies.

**Prompt:**

```text
Find duplicated logic related to {{concern}} across {{scope}}.

1. List each copy with file and line, and show how the copies differ (even slightly).
2. Decide whether the differences are intentional. Ask me if you cannot tell.
3. Propose one shared implementation (function, class, trait, component or hook) that covers the intentional differences through parameters, without boolean flags that switch between unrelated behaviours.
4. Replace the copies one at a time, running tests after each.

If the copies are only superficially similar and would need many options to share code, say so and recommend leaving them separate.
```

**Tips and variations:**

- Duplication that differs in subtle ways is often hiding a bug in one copy; step 1 surfaces it.
- The "leave them separate" escape hatch prevents the over-general helper that is harder to change than three copies.

## Plan a migration from legacy PHP to Laravel

**When to use:** When a custom or procedural PHP application needs to move to Laravel without a risky big-bang rewrite.

**Prompt:**

```text
We have a legacy PHP application: {{legacy_description}} (for example procedural PHP with mysqli, includes for layout, sessions for auth).
We want to move it to Laravel {{laravel_version}} incrementally while it stays in production.

Explore the codebase and produce a migration plan:
1. Inventory: entry points (pages, form handlers, AJAX endpoints, cron scripts), database tables, authentication method, file uploads, third-party integrations.
2. Strategy: how to run both side by side (for example Laravel in front with a fallback route to legacy scripts, shared database, shared session or a login bridge). Explain the trade-offs.
3. Order: which parts to migrate first (low risk, high value) and which last.
4. For the first slice, a detailed step list: routes, controllers, Eloquent models for existing tables (with table names, primary keys and timestamps configured to match the existing schema), and tests.
5. Risks: password hashing compatibility, character sets and collation, date handling, SQL that depends on loose SQL modes.

Do not rename or alter existing database tables in early phases.
```

**Tips and variations:**

- Legacy MD5 or SHA1 password hashes can be rehashed on next successful login; ask for that flow explicitly.
- Run a characterization test or screenshot comparison on each legacy page before replacing it.

## Simplify a complex function

**When to use:** When a function has deep nesting, long conditionals or many flags and is hard to change safely.

**Prompt:**

```text
Simplify {{function_name}} in {{file_path}} without changing its behaviour.

1. Summarise what it does in plain language.
2. List the inputs and every distinct outcome (return values, exceptions, side effects).
3. Make sure tests cover each outcome; add the missing ones first and run them.
4. Apply simplifications in separate steps, testing after each:
   - Guard clauses and early returns instead of nested ifs
   - Extract well-named helper functions for distinct steps
   - Replace flag arguments with separate functions where it reads better
   - Replace complex boolean expressions with named variables
5. Show the before and after, and the test output.
```

**Tips and variations:**

- Ask for a cyclomatic complexity estimate before and after if you want a number to show in the PR.
- Stop after step 2 if you mainly need to understand the function.

## Rename safely across the codebase

**When to use:** When a name (class, function, database column, config key, route) is misleading and used in many places.

**Prompt:**

```text
Rename {{old_name}} to {{new_name}} across the project.

1. Find every reference, including the places text search misses: strings (route names, config keys, translation keys), dynamic calls, views and templates, JavaScript, tests, documentation, database columns and serialized data, API responses consumed by others.
2. Classify each as: safe to rename, needs a compatibility alias, or external (cannot change).
3. Propose the order of changes. For public APIs, database columns or config keys, include a deprecation or migration step instead of a hard rename.
4. Apply the internal renames and run the full test suite.
```

**Tips and variations:**

- Database column renames need a migration and possibly a deploy in two phases (add new, backfill, switch reads, drop old) to avoid downtime.
- Use your IDE's rename refactoring for symbol references and the assistant for the string and template references it misses.

## Replace a growing conditional with a strategy

**When to use:** When a switch or if/else chain on a type (payment method, shipping courier, user plan) keeps growing with every new case.

**Prompt:**

```text
{{file_path}} has a conditional that branches on {{discriminator}} in several places. New cases are added often.

1. Show every place that branches on {{discriminator}}.
2. Propose a strategy or polymorphic design: an interface, one class per case, and how the right class is resolved (a map, the container, an enum method).
3. Keep it as simple as the problem needs. If there are only two or three stable cases, tell me if a match expression or enum method is enough.
4. Write the new structure, migrate one case at a time, and keep tests green.
5. Show how adding a new case would look after the refactor.
```

**Tips and variations:**

- PHP 8.1+ backed enums with methods are often enough for simple per-case values or labels.
- Ask for the resolution mechanism to fail loudly on unknown cases.

## Convert JavaScript to TypeScript incrementally

**When to use:** When moving a JavaScript codebase to TypeScript without stopping feature work.

**Prompt:**

```text
Plan and start an incremental migration of {{project_or_directory}} from JavaScript to TypeScript.

1. Check the build setup ({{build_tool}}) and propose the minimal tsconfig changes to allow mixed JS and TS (allowJs, checkJs off at first), with strict mode as the end goal.
2. Order files for conversion: leaf utilities and shared types first, then modules that depend on them, entry points last.
3. Convert {{first_files}} now:
   - Add real types; no `any` unless you mark it with a TODO and a reason
   - Prefer type inference where it is clear; annotate function boundaries
   - Do not change runtime behaviour
4. Run the type checker and tests, and show the output.
```

**Tips and variations:**

- Convert files that change often first if you want the biggest day-to-day benefit.
- Track progress with a simple count of remaining .js files in the PR description.

## Break up a large file

**When to use:** When a file has grown to hundreds or thousands of lines and mixes several responsibilities.

**Prompt:**

```text
{{file_path}} is {{line_count}} lines and hard to work with.

1. Map its contents: list the groups of related functions, classes or components, and which groups depend on each other.
2. Propose a new file layout that follows the project's existing structure and naming. Show the proposed tree.
3. Identify anything that is imported from this file elsewhere, and keep those imports working (re-export from the original path if needed).
4. Move one group at a time, running tests and the build after each move.

Do not change logic while moving code. Moves and edits go in separate commits.
```

**Tips and variations:**

- "Moves and edits in separate commits" makes review far easier: a pure move shows up as identical code in a new place.
- Watch out for circular imports after splitting; ask the assistant to check for them.

## Remove dead code safely

**When to use:** When you suspect old features, unused functions or stale files are still in the codebase.

**Prompt:**

```text
Find code in {{scope}} that appears to be unused.

For each candidate:
- Evidence it is unused (no references found, feature flag permanently off, route not linked)
- Ways it might still be used that static search misses: dynamic calls, string-based references, scheduled tasks, webhooks, external callers, templates, reflection, admin-only pages
- Confidence: high, medium or low

Then propose removals for the high-confidence items only, one logical group per commit, and run tests after each. List medium-confidence items for me to verify (for example by adding a log line in production for a week before deleting).
```

**Tips and variations:**

- For PHP, also check for routes in route files and hooks registered by string name; for WordPress, actions and filters are commonly registered by name.
- Logging "this was called" for a week in production is a cheap way to confirm medium-confidence candidates.

## Replace jQuery with modern JavaScript

**When to use:** When an older site or theme uses jQuery for things that modern browsers do natively and you want to reduce dependencies.

**Prompt:**

```text
Replace jQuery usage in {{file_or_directory}} with plain modern JavaScript.

1. List each jQuery usage and its native equivalent (querySelector and querySelectorAll, addEventListener with delegation, classList, fetch, dataset, closest).
2. Flag anything without a simple equivalent (animations, plugins, AJAX setup shared globally) and propose an approach for each.
3. Rewrite the code, keeping behaviour identical, including event delegation for elements added after page load.
4. Tell me which other scripts or plugins on the site still depend on jQuery, so we know whether it can actually be removed.

Target browsers: {{browser_support}}.
```

**Tips and variations:**

- In WordPress, other plugins and themes may still enqueue jQuery; removing your own usage does not mean jQuery stops loading.
- Ask for the rewrite as an ES module if your build supports it.
