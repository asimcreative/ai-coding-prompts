# Prompt index

<!-- This file is built by `npm run index`. Edit the category files instead. -->

144 prompts in 15 categories. Every prompt has a *When to use* note, the prompt itself (placeholders look like `{{this}}`), and tips. See [How to use these prompts](../README.md#how-to-use-these-prompts) if you are new here.

| Category | Prompts | What it covers |
| --- | ---: | --- |
| [AI Workflow](ai-workflow.md) | 8 | Meta-prompts for working with a coding assistant itself: planning before editing, keeping changes small, reviewing what it produced, and carrying context between sessions. These work in any agentic tool (Claude Code, Codex, Gemini CLI, Antigravity) and in plain chat. |
| [Code Review](code-review.md) | 10 | Prompts for reviewing changes before they merge: security, performance, readability, API contracts, and writing the pull request description. They assume the assistant can run `git` in your repository; in plain chat, paste the diff instead. |
| [Debugging](debugging.md) | 10 | Prompts that make the assistant debug like a careful engineer: reproduce first, form hypotheses, gather evidence, then fix with a regression test. The common thread is "do not guess and patch". |
| [Testing](testing.md) | 10 | Prompts for writing tests that catch real bugs: Laravel feature tests with Pest or PHPUnit, Jest and Vitest unit tests, component and end-to-end tests, edge cases and test data. Each prompt asks the assistant to follow the patterns already in your suite. |
| [Refactoring](refactoring.md) | 10 | Prompts for changing the structure of code without changing what it does. Every prompt here insists on a safety net (existing or characterization tests) and small, reviewable steps. |
| [Laravel](laravel.md) | 12 | Prompts for everyday Laravel work: migrations, Eloquent performance, API resources, validation, queues, authorization, Livewire and Inertia. They ask the assistant to read your existing code first and match your Laravel version, because conventions changed noticeably between major versions. |
| [Frontend](frontend.md) | 10 | Prompts for React, Next.js, Vue and Tailwind work: building components, accessibility audits, performance, responsive fixes and common Next.js problems. Front-end frameworks move fast, so several prompts tell the assistant to check your installed versions before writing code. |
| [WordPress and WooCommerce](wordpress-woocommerce.md) | 10 | Prompts for plugin and theme development, WooCommerce customisation, security and performance. WordPress has well-established security APIs (nonces, capabilities, sanitising and escaping functions, `$wpdb->prepare`), and these prompts insist the assistant uses them. |
| [Shopify](shopify.md) | 9 | Prompts for Shopify theme work: Online Store 2.0 sections with schema, metafields and metaobjects, performance, structured data and AJAX cart features. Liquid output tags use double curly braces, which this library reserves for placeholders, so the prompts describe Liquid in words; the assistant will write the real syntax. |
| [Database](database.md) | 9 | Prompts for MySQL, MariaDB and PostgreSQL work: reading EXPLAIN output, optimising queries, reviewing and designing schemas, and changing production data safely. Always tell the assistant the exact engine and version; optimiser behaviour and features differ between them. |
| [DevOps](devops.md) | 10 | Prompts for shipping and running applications: Dockerfiles, CI pipelines, deployments to VPS and shared hosting (cPanel), server configuration, monitoring and incident postmortems. None of them need production credentials; where real values matter, they ask for names, not secrets. |
| [Documentation](documentation.md) | 9 | Prompts for documentation people actually read: READMEs, API references, architecture decision records, changelogs, runbooks and client handover notes. The recurring rule is "document from the code, not from memory", so the assistant reads the source before writing. |
| [Planning](planning.md) | 9 | Prompts for the work before the code: turning vague requests into specifications, breaking features into tasks, estimating honestly, finding risks early and cutting scope to something shippable. |
| [Agency and Client Work](agency.md) | 10 | Prompts for freelancers and agency developers: proposals, scope questions, status updates, explaining bugs and delays in plain language, change requests and difficult conversations. Always review client-facing text before sending; you are accountable for every promise in it. Leave out personal data the assistant does not need. |
| [Learning](learning.md) | 8 | Prompts for understanding unfamiliar code and technologies: mapping a new codebase, tracing requests, writing onboarding guides, and learning in a way that builds real understanding rather than copy-paste dependence. |

## AI Workflow

- [Plan before writing any code](ai-workflow.md#plan-before-writing-any-code)
- [Ask clarifying questions first](ai-workflow.md#ask-clarifying-questions-first)
- [Implement in small verified steps](ai-workflow.md#implement-in-small-verified-steps)
- [Review your own diff before I commit](ai-workflow.md#review-your-own-diff-before-i-commit)
- [Write a session handoff note](ai-workflow.md#write-a-session-handoff-note)
- [Turn a correction into a project rule](ai-workflow.md#turn-a-correction-into-a-project-rule)
- [Draft a project instruction file from the repository](ai-workflow.md#draft-a-project-instruction-file-from-the-repository)
- [Get a second opinion on an approach](ai-workflow.md#get-a-second-opinion-on-an-approach)

## Code Review

- [Security review of a diff](code-review.md#security-review-of-a-diff)
- [Performance review of a change](code-review.md#performance-review-of-a-change)
- [Readability and maintainability review](code-review.md#readability-and-maintainability-review)
- [Write a pull request description from the diff](code-review.md#write-a-pull-request-description-from-the-diff)
- [Check a pull request against its requirements](code-review.md#check-a-pull-request-against-its-requirements)
- [Breaking change check for a public API](code-review.md#breaking-change-check-for-a-public-api)
- [Review error handling and logging](code-review.md#review-error-handling-and-logging)
- [Review a dependency upgrade](code-review.md#review-a-dependency-upgrade)
- [Look for race conditions and concurrency bugs](code-review.md#look-for-race-conditions-and-concurrency-bugs)
- [Turn review comments into a fix plan](code-review.md#turn-review-comments-into-a-fix-plan)

## Debugging

- [Triage a stack trace](debugging.md#triage-a-stack-trace)
- [Explain this error message](debugging.md#explain-this-error-message)
- [Build a minimal reproduction](debugging.md#build-a-minimal-reproduction)
- [Investigate a flaky test](debugging.md#investigate-a-flaky-test)
- [Plan a git bisect](debugging.md#plan-a-git-bisect)
- [Debug "works locally, fails in production"](debugging.md#debug-works-locally-fails-in-production)
- [Add targeted logging to locate a bug](debugging.md#add-targeted-logging-to-locate-a-bug)
- [Find why a page or request is slow](debugging.md#find-why-a-page-or-request-is-slow)
- [Diagnose memory growth in a long-running process](debugging.md#diagnose-memory-growth-in-a-long-running-process)
- [Root cause analysis after a fix](debugging.md#root-cause-analysis-after-a-fix)

## Testing

- [Feature tests for a Laravel endpoint](testing.md#feature-tests-for-a-laravel-endpoint)
- [Unit tests for a service class](testing.md#unit-tests-for-a-service-class)
- [Jest or Vitest tests for a module](testing.md#jest-or-vitest-tests-for-a-module)
- [Component tests with Testing Library](testing.md#component-tests-with-testing-library)
- [Enumerate edge cases before writing tests](testing.md#enumerate-edge-cases-before-writing-tests)
- [Generate realistic test data](testing.md#generate-realistic-test-data)
- [Characterization tests for legacy code](testing.md#characterization-tests-for-legacy-code)
- [Find gaps in an existing test suite](testing.md#find-gaps-in-an-existing-test-suite)
- [End-to-end test for a critical user flow](testing.md#end-to-end-test-for-a-critical-user-flow)
- [Test code that calls external APIs](testing.md#test-code-that-calls-external-apis)

## Refactoring

- [Extract a service from a fat controller](refactoring.md#extract-a-service-from-a-fat-controller)
- [Remove duplication across files](refactoring.md#remove-duplication-across-files)
- [Plan a migration from legacy PHP to Laravel](refactoring.md#plan-a-migration-from-legacy-php-to-laravel)
- [Simplify a complex function](refactoring.md#simplify-a-complex-function)
- [Rename safely across the codebase](refactoring.md#rename-safely-across-the-codebase)
- [Replace a growing conditional with a strategy](refactoring.md#replace-a-growing-conditional-with-a-strategy)
- [Convert JavaScript to TypeScript incrementally](refactoring.md#convert-javascript-to-typescript-incrementally)
- [Break up a large file](refactoring.md#break-up-a-large-file)
- [Remove dead code safely](refactoring.md#remove-dead-code-safely)
- [Replace jQuery with modern JavaScript](refactoring.md#replace-jquery-with-modern-javascript)

## Laravel

- [Write a safe, reversible migration](laravel.md#write-a-safe-reversible-migration)
- [Plan a zero-downtime schema change](laravel.md#plan-a-zero-downtime-schema-change)
- [Audit Eloquent for N+1 queries](laravel.md#audit-eloquent-for-n1-queries)
- [Create API resources for a model](laravel.md#create-api-resources-for-a-model)
- [Write a form request with thorough validation](laravel.md#write-a-form-request-with-thorough-validation)
- [Design a reliable queued job](laravel.md#design-a-reliable-queued-job)
- [Add authorization with policies](laravel.md#add-authorization-with-policies)
- [Build a Livewire component](laravel.md#build-a-livewire-component)
- [Build an Inertia page](laravel.md#build-an-inertia-page)
- [Write an Artisan command for a one-off data fix](laravel.md#write-an-artisan-command-for-a-one-off-data-fix)
- [Production readiness audit for a Laravel app](laravel.md#production-readiness-audit-for-a-laravel-app)
- [Send a notification on multiple channels](laravel.md#send-a-notification-on-multiple-channels)

## Frontend

- [Build a component from a specification](frontend.md#build-a-component-from-a-specification)
- [Accessibility audit of a page or component](frontend.md#accessibility-audit-of-a-page-or-component)
- [Clean up Tailwind class soup](frontend.md#clean-up-tailwind-class-soup)
- [Next.js page with the right data-fetching approach](frontend.md#nextjs-page-with-the-right-data-fetching-approach)
- [Accessible form with client and server validation](frontend.md#accessible-form-with-client-and-server-validation)
- [Core Web Vitals and front-end performance audit](frontend.md#core-web-vitals-and-front-end-performance-audit)
- [Fix a responsive layout bug](frontend.md#fix-a-responsive-layout-bug)
- [Review component state and data flow](frontend.md#review-component-state-and-data-flow)
- [Turn a design into a component](frontend.md#turn-a-design-into-a-component)
- [Fix a hydration mismatch](frontend.md#fix-a-hydration-mismatch)

## WordPress and WooCommerce

- [Scaffold a plugin with a security checklist](wordpress-woocommerce.md#scaffold-a-plugin-with-a-security-checklist)
- [Security audit of a WordPress plugin or theme](wordpress-woocommerce.md#security-audit-of-a-wordpress-plugin-or-theme)
- [Find the right hook for a customisation](wordpress-woocommerce.md#find-the-right-hook-for-a-customisation)
- [Add a custom WooCommerce checkout field](wordpress-woocommerce.md#add-a-custom-woocommerce-checkout-field)
- [Register a secure custom REST API endpoint](wordpress-woocommerce.md#register-a-secure-custom-rest-api-endpoint)
- [Custom post type with meta fields](wordpress-woocommerce.md#custom-post-type-with-meta-fields)
- [WordPress performance audit](wordpress-woocommerce.md#wordpress-performance-audit)
- [Check a WooCommerce extension for HPOS compatibility](wordpress-woocommerce.md#check-a-woocommerce-extension-for-hpos-compatibility)
- [Update outdated WooCommerce template overrides](wordpress-woocommerce.md#update-outdated-woocommerce-template-overrides)
- [Debug a plugin conflict](wordpress-woocommerce.md#debug-a-plugin-conflict)

## Shopify

- [Build a Liquid section with schema](shopify.md#build-a-liquid-section-with-schema)
- [Shopify theme performance audit](shopify.md#shopify-theme-performance-audit)
- [Design metafields and metaobjects for product data](shopify.md#design-metafields-and-metaobjects-for-product-data)
- [Add a store feature without installing an app](shopify.md#add-a-store-feature-without-installing-an-app)
- [Build an AJAX cart drawer](shopify.md#build-an-ajax-cart-drawer)
- [Fix Theme Check warnings](shopify.md#fix-theme-check-warnings)
- [Move customisations from an old theme to a new one](shopify.md#move-customisations-from-an-old-theme-to-a-new-one)
- [Add product structured data](shopify.md#add-product-structured-data)
- [Debug a variant picker problem](shopify.md#debug-a-variant-picker-problem)

## Database

- [Index recommendations from EXPLAIN output](database.md#index-recommendations-from-explain-output)
- [Optimise a slow query](database.md#optimise-a-slow-query)
- [Review a database schema](database.md#review-a-database-schema)
- [Design a schema from requirements](database.md#design-a-schema-from-requirements)
- [Write a safe one-off SQL update](database.md#write-a-safe-one-off-sql-update)
- [Diagnose deadlocks and lock waits](database.md#diagnose-deadlocks-and-lock-waits)
- [Character set and collation audit](database.md#character-set-and-collation-audit)
- [Plan backups and test a restore](database.md#plan-backups-and-test-a-restore)
- [Write and verify a reporting query](database.md#write-and-verify-a-reporting-query)

## DevOps

- [Review a Dockerfile](devops.md#review-a-dockerfile)
- [Design a CI pipeline](devops.md#design-a-ci-pipeline)
- [cPanel deployment checklist](devops.md#cpanel-deployment-checklist)
- [Write a blameless incident postmortem](devops.md#write-a-blameless-incident-postmortem)
- [Review an Nginx server block](devops.md#review-an-nginx-server-block)
- [Zero-downtime deploy script for a VPS](devops.md#zero-downtime-deploy-script-for-a-vps)
- [Plan monitoring and alerting](devops.md#plan-monitoring-and-alerting)
- [Audit environment variables and secrets handling](devops.md#audit-environment-variables-and-secrets-handling)
- [Local development environment with Docker Compose](devops.md#local-development-environment-with-docker-compose)
- [Harden a new Linux VPS](devops.md#harden-a-new-linux-vps)

## Documentation

- [Write a project README](documentation.md#write-a-project-readme)
- [Generate API documentation from the code](documentation.md#generate-api-documentation-from-the-code)
- [Write an architecture decision record](documentation.md#write-an-architecture-decision-record)
- [Draft a changelog from git history](documentation.md#draft-a-changelog-from-git-history)
- [Add comments and docblocks to complex code](documentation.md#add-comments-and-docblocks-to-complex-code)
- [Write a runbook for an operational task](documentation.md#write-a-runbook-for-an-operational-task)
- [Client handover document](documentation.md#client-handover-document)
- [Document a module with a diagram](documentation.md#document-a-module-with-a-diagram)
- [Check documentation for drift after a change](documentation.md#check-documentation-for-drift-after-a-change)

## Planning

- [Break a feature into tasks](planning.md#break-a-feature-into-tasks)
- [Estimate a feature with honest ranges](planning.md#estimate-a-feature-with-honest-ranges)
- [Turn a vague client request into a specification](planning.md#turn-a-vague-client-request-into-a-specification)
- [Write user stories with acceptance criteria](planning.md#write-user-stories-with-acceptance-criteria)
- [Run a pre-mortem on a project](planning.md#run-a-pre-mortem-on-a-project)
- [Cut scope to a minimum viable release](planning.md#cut-scope-to-a-minimum-viable-release)
- [Plan a technical spike](planning.md#plan-a-technical-spike)
- [Compare technical options with a decision matrix](planning.md#compare-technical-options-with-a-decision-matrix)
- [Plan a week of work from a backlog](planning.md#plan-a-week-of-work-from-a-backlog)

## Agency and Client Work

- [Write a client proposal](agency.md#write-a-client-proposal)
- [Scope clarification questions for a client](agency.md#scope-clarification-questions-for-a-client)
- [Weekly project update email](agency.md#weekly-project-update-email)
- [Explain a bug to a client in plain language](agency.md#explain-a-bug-to-a-client-in-plain-language)
- [Respond to a change request](agency.md#respond-to-a-change-request)
- [Polite reminder for an overdue invoice](agency.md#polite-reminder-for-an-overdue-invoice)
- [Explain a delay or technical decision to a client](agency.md#explain-a-delay-or-technical-decision-to-a-client)
- [Offer a maintenance or support plan](agency.md#offer-a-maintenance-or-support-plan)
- [Turn meeting notes into action items](agency.md#turn-meeting-notes-into-action-items)
- [Respond to an unhappy client](agency.md#respond-to-an-unhappy-client)

## Learning

- [Explain an unfamiliar codebase](learning.md#explain-an-unfamiliar-codebase)
- [Trace a request from start to finish](learning.md#trace-a-request-from-start-to-finish)
- [Write an onboarding guide for new developers](learning.md#write-an-onboarding-guide-for-new-developers)
- [Explain a piece of code line by line](learning.md#explain-a-piece-of-code-line-by-line)
- [Learn a new framework through one you know](learning.md#learn-a-new-framework-through-one-you-know)
- [Check my understanding with questions](learning.md#check-my-understanding-with-questions)
- [Make a learning plan for a technology](learning.md#make-a-learning-plan-for-a-technology)
- [Review my code as a mentor](learning.md#review-my-code-as-a-mentor)
