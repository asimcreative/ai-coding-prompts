# {{project_name}}: project instructions for Gemini

<!--
WordPress plugin template from ai-coding-prompts by Muhammad Asim Saleem (CC BY 4.0).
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

- **What it is:** {{plugin_name}}, a WordPress plugin that {{plugin_purpose}}
- **Who uses it:** {{users}} (site admins, shop managers, customers)
- **Status:** {{project_status}}
- **Decisions on scope and product go to:** {{decision_owner_role}}

## Tech stack

- PHP {{php_version}}+, WordPress {{wp_version}}+{{woocommerce_requirement}}
- Prefix: `{{prefix}}` (functions, hooks, options, transients, tables); PHP namespace: `{{php_namespace}}`
- Text domain: `{{text_domain}}`
- Front-end build: {{asset_build}} (for example @wordpress/scripts, or none)
- Local environment: {{local_environment}} (for example wp-env, Laragon, LocalWP, Docker)
- Tests: {{test_stack}} (for example PHPUnit with the WordPress test suite)

## Commands

Run from the plugin root. Use these exact commands; do not substitute others.

| Task | Command |
| --- | --- |
| Install | `{{install_command}}` |
| Start local WordPress | `{{local_start_command}}` |
| Run tests | `{{test_command}}` |
| Run one test | `{{single_test_command}}` |
| Coding standards (PHPCS with WordPress rules) | `{{phpcs_command}}` |
| Auto-fix standards | `{{phpcbf_command}}` |
| Build assets | `{{build_command}}` |
| Build release zip | `{{release_command}}` |

## Project structure

- `{{main_plugin_file}}`: plugin header, bootstrapping only
- `{{includes_dir}}`: core classes (hooks registered in one place, for example a Plugin or Loader class)
- `{{admin_dir}}`: admin screens and settings
- `{{public_dir}}`: front-end output, shortcodes and blocks
- `assets/` or `build/`: compiled CSS and JS (do not edit build output)
- `languages/`: translation files
- `tests/`: automated tests
- `uninstall.php`: cleanup when the plugin is deleted

## Coding standards

- Follow the WordPress Coding Standards (enforced by PHPCS) and the existing style of the file.
- Every PHP file starts with a direct-access guard (exit if `ABSPATH` is not defined).
- Prefix or namespace everything global: functions, classes, constants, hooks, options, transients, post types, meta keys and database tables.
- Register hooks in one central place; keep callbacks small and delegate to classes.
- Use WordPress APIs before custom code: Settings API, Options API, transients, WP_Query, REST API, HTTP API (`wp_remote_get`), filesystem API.
- Enqueue scripts and styles with `wp_enqueue_script` and `wp_enqueue_style`, only on screens that need them, with version strings for cache busting.
- All user-facing strings are translatable with the `{{text_domain}}` text domain.
- WooCommerce code uses the WooCommerce CRUD objects and functions (for example `wc_get_order` and order getters and setters), never direct post meta access for orders, so it stays compatible with High-Performance Order Storage.
- {{project_specific_standard}}

## Do

- Read the related classes, hooks and existing tests before changing a feature.
- For changes touching more than a couple of files, propose a short plan first and wait for approval.
- Check that a hook exists in the supported WordPress or WooCommerce versions (search the installed source) before using it.
- Provide filters or actions at sensible extension points so site developers can customise without editing the plugin.
- Keep activation, deactivation and uninstall routines in sync with any new options, tables, cron events or capabilities.

## Don't

- Don't modify WordPress core, other plugins or themes.
- Don't add Composer or npm dependencies without asking.
- Don't use `query_posts()`, `extract()`, `eval()`, or `unserialize()` on data a user can influence.
- Don't make remote HTTP requests or heavy queries on every page load; cache with transients or the object cache.
- Don't flush rewrite rules on every request; only on activation or when settings that affect rewrites change.
- Don't load assets globally or output inline scripts with unescaped data.
- Don't commit or push unless asked.

## Security rules

- Check capabilities with `current_user_can()` on every admin page, form handler, AJAX action and REST route. `is_admin()` is not an authorization check.
- Verify a nonce on every state-changing request (forms, AJAX, admin-post) before acting.
- REST routes always define a real `permission_callback`; use `__return_true` only for genuinely public, read-only data.
- Sanitise input on arrival with the function that matches the type (`sanitize_text_field`, `absint`, `sanitize_email`, `sanitize_key`, `wp_kses_post` and so on).
- Escape output late, at the point of output, for its context (`esc_html`, `esc_attr`, `esc_url`, `wp_kses_post`, `wp_json_encode` for scripts).
- Use `$wpdb->prepare()` for every query that includes a variable.
- Never write API keys, licence keys or passwords into code, logs or docs. Never log personal or payment data.

## Testing

- Every behaviour change comes with a test where the test setup allows it. Bug fixes start with a failing test.
- Tests run against a disposable WordPress test database, never a real site.
- Test permission and nonce failures, not only the happy path.
- For WooCommerce features, test with High-Performance Order Storage enabled.
- Manually check the admin screens and front end you changed, with debugging enabled and no notices or warnings in the debug log.

## Git and pull requests

- Branch names: `{{branch_naming}}`
- Commit messages: `{{commit_convention}}`
- One logical change per commit. Separate refactors from behaviour changes.
- Pull request descriptions cover what, why, how to test, and compatibility notes (WordPress, WooCommerce and PHP versions).

## Definition of done

A task is done only when all of these are true:

1. The change does what was asked, and nothing that wasn't.
2. `{{test_command}}` and `{{phpcs_command}}` pass.
3. Every new entry point has a capability check, nonce check (if state-changing), sanitised input and escaped output.
4. No PHP notices, warnings or deprecation messages in the debug log for the changed screens.
5. Strings are translatable; new options, tables and cron events are cleaned up on uninstall.
6. The version number, changelog and readme are updated if this is part of a release.
7. You have summarised what changed, how you verified it, and anything left unresolved.

## When unsure

- Ask instead of guessing, especially about business rules, data deletion and anything customer-facing.
- If a command fails in a way you do not understand, stop and report the output rather than trying random fixes.
- If these instructions conflict with a direct request, follow the request and point out the conflict.
