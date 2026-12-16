# DevOps

Prompts for shipping and running applications: Dockerfiles, CI pipelines, deployments to VPS and shared hosting (cPanel), server configuration, monitoring and incident postmortems. None of them need production credentials; where real values matter, they ask for names, not secrets.

## Review a Dockerfile

**When to use:** When a Docker image is large, slow to build, insecure, or behaves differently from local development.

**Prompt:**

```text
Review this Dockerfile for a {{app_type}} application:

{{dockerfile}}

Check:
- Base image: official, pinned to a specific version (and ideally digest), minimal variant where practical
- Layer order for build caching: dependency manifests copied and installed before application code
- Multi-stage build to keep build tools and dev dependencies out of the final image
- Runs as a non-root user; file ownership and permissions
- No secrets in the image: no ARG or ENV for credentials, no copied .env files; a .dockerignore that excludes .git, node_modules, vendor, local env files
- Package manager caches cleaned in the same layer
- HEALTHCHECK, exposed ports, signal handling (exec-form CMD or ENTRYPOINT so the app receives SIGTERM)
- Reproducibility: lock files used, no unpinned "latest" installs

Give the improved Dockerfile and .dockerignore, and explain each change in one line. Estimate the size and build-time impact.
```

**Tips and variations:**

- Paste the output of `docker history` for the image to make size advice concrete.
- For PHP, mention required extensions and whether you use PHP-FPM with Nginx or another server.

**Good output looks like:**

- The final stage contains no compilers, package manager caches or dev dependencies.
- Each change is tied to a concrete benefit (size, security, cache hit, correctness).

## Design a CI pipeline

**When to use:** When a project has no automated checks, or the existing pipeline is slow or unreliable.

**Prompt:**

```text
Design a CI pipeline for this project on {{ci_platform}}.

Read the project's manifests and scripts to find the real commands for install, lint, static analysis, tests and build. Stack: {{stack}}.

Requirements:
- Run on pull requests and on pushes to {{main_branch}}
- Jobs: lint and static analysis, tests (with the database or services they need), build
- Dependency caching keyed on lock files
- Fail fast on lint before slower jobs where it saves time; run independent jobs in parallel
- No secrets printed to logs; secrets referenced by name from the platform's secret store; pull requests from forks must not receive secrets
- Pin third-party actions or images to versions (or commit SHAs for third-party actions)
- Keep it under {{time_budget}} minutes for a typical run

Show the full config file and explain how to run the same checks locally.
```

**Tips and variations:**

- Start with the checks developers already run locally; a pipeline that runs different commands breeds "works on my machine".
- Add deployment as a separate, later step once the checks are trusted.

## cPanel deployment checklist

**When to use:** When deploying a Laravel or PHP application to shared hosting with cPanel, where you may have limited or no SSH access.

**Prompt:**

```text
Create a deployment checklist and procedure for this {{framework}} app to a cPanel shared host.

Host details: {{host_details}} (PHP versions available, SSH access yes or no, Git Version Control in cPanel yes or no, Composer available yes or no, Node available yes or no, cron jobs available)

Cover:
1. Directory layout: application code outside public_html, with only the public folder web-accessible (via the domain's document root setting or a symlink); what to do if the document root cannot be changed.
2. PHP version and extensions selection, and php.ini or user.ini settings (memory, upload size, execution time).
3. Getting code onto the server: Git deployment, or building locally (vendor and compiled assets) and uploading an archive if Composer or Node are unavailable.
4. Environment file creation and permissions; making sure it is never web-accessible.
5. Database creation, user privileges (least privilege), running migrations.
6. Storage and cache directories writable; storage link.
7. Caching config, routes and views after deploy.
8. Scheduler via a cPanel cron job; queue processing without a long-running worker.
9. HTTPS (AutoSSL), forcing HTTPS, and correct APP_URL.
10. A rollback procedure and a post-deploy smoke test.

Format it as a checklist I can tick through on every deploy, with the exact commands where SSH is available.
```

**Tips and variations:**

- Hosts differ a lot; ask the assistant to mark which steps depend on host features you have not confirmed.
- Keep the checklist in the repository (for example `docs/deploy.md`) and update it after each surprise.

## Write a blameless incident postmortem

**When to use:** After a production incident (outage, data issue, security event), to learn from it and agree follow-up actions.

**Prompt:**

```text
Write a blameless postmortem for this incident.

Raw notes, timeline and chat excerpts (redacted):
{{incident_notes}}

Structure:
1. Summary: what happened, impact (who, how many, how long), in three sentences a client could read.
2. Timeline: timestamps with time zone, from first cause to resolution, including detection and each response action.
3. Root cause and contributing factors: technical and process, without blaming individuals.
4. What went well, and what made it worse.
5. Action items: each with an owner role, a priority, and a clear "done" condition. Prefer actions that prevent the class of problem, plus at least one that improves detection.
6. Open questions still to investigate.

Mark anything in the notes that is ambiguous or contradictory instead of guessing.
```

**Tips and variations:**

- Ask for a separate, shorter client-facing version without internal details.
- Detection time is often the cheapest improvement; make sure there is an action item for it.

## Review an Nginx server block

**When to use:** When setting up or debugging Nginx for a PHP or Node application.

**Prompt:**

```text
Review this Nginx configuration for a {{app_type}} application served at {{domain}}:

{{nginx_config}}

Check:
- Document root points at the public directory only; hidden files (.env, .git) and sensitive paths denied
- PHP handling passes only real PHP files to PHP-FPM (no arbitrary file execution from upload directories)
- HTTPS: redirect from HTTP, modern TLS settings, HSTS if appropriate
- Security headers suitable for this app (X-Content-Type-Options, Referrer-Policy, frame options or CSP frame-ancestors)
- Static assets: caching headers, gzip or brotli compression
- Client body size and timeouts that fit the app's uploads and long requests
- Correct forwarding headers when behind a proxy or load balancer
- Rewrite rules for front-controller routing (try_files)

Show the corrected config with comments, and the command to test the config before reloading.
```

**Tips and variations:**

- Always run the config test (`nginx -t`) before reloading; a typo can take down every site on the server.
- Content-Security-Policy needs tuning per site; ask for a report-only version first.

## Zero-downtime deploy script for a VPS

**When to use:** When deploying to your own VPS and you want releases that switch atomically and roll back quickly.

**Prompt:**

```text
Write a deploy script for a {{framework}} app on a VPS ({{os}}, {{web_server}}, {{process_manager}}).

Use a releases layout: /var/www/{{app_name}}/releases/<timestamp>, a shared directory for persistent files (env file, storage or uploads), and a current symlink.

Steps:
1. Clone or fetch the requested ref into a new release directory.
2. Install dependencies without dev packages; build front-end assets (or download a CI-built artifact).
3. Link shared files and directories.
4. Run migrations (and say how to handle migrations that are not backwards compatible).
5. Warm caches.
6. Atomically switch the current symlink.
7. Reload PHP-FPM or the process manager gracefully; restart queue workers so they load new code.
8. Health check; roll back automatically to the previous release if it fails.
9. Keep the last {{releases_to_keep}} releases.

Write it in bash with set -euo pipefail, clear logging, and a separate rollback command.
```

**Tips and variations:**

- Migrations are the hard part of zero-downtime deploys; pair with [Plan a zero-downtime schema change](laravel.md#plan-a-zero-downtime-schema-change).
- Established tools (for example Deployer for PHP) implement this pattern; ask the assistant to compare before writing your own.

## Plan monitoring and alerting

**When to use:** When a client site or app is live and you want to know about problems before the client does.

**Prompt:**

```text
Plan monitoring for {{app_description}}, hosted on {{hosting}}. Team size for on-call: {{team_size}}. Budget: {{budget}}.

Cover:
1. Uptime checks: which URLs (including a health endpoint that checks the database and queue), frequency, from which regions.
2. Error tracking for back end and front end.
3. Metrics worth alerting on: error rate, response time, queue backlog, failed jobs, disk space, SSL certificate expiry, domain expiry, backup success.
4. Logs: where they go, retention, and what must never be logged.
5. Alert routing: who gets what, through which channel, with thresholds that avoid alert fatigue.
6. A simple runbook entry for the three most likely alerts.

Prefer a small set of reliable alerts over many noisy ones. Suggest tools at a few price points, including free tiers, without assuming any are already in place.
```

**Tips and variations:**

- SSL and domain expiry alerts are cheap and prevent embarrassing outages.
- Every alert should have an obvious first action; if it does not, it probably should not page anyone.

## Audit environment variables and secrets handling

**When to use:** When onboarding to a project, preparing for a security review, or after a suspected credentials leak.

**Prompt:**

```text
Audit how this {{stack}} project handles configuration and secrets. It is deployed to: {{environments}}. Do not print any secret values you find; refer to them by file, line and variable name only.

Check:
- Secrets committed to the repository now or in history (search for keys, tokens, passwords, private keys, connection strings); give me the git commands to search history myself
- .gitignore covers env files, key files, local config, and build output that might embed secrets
- An example env file exists with every required variable, placeholder values only, and comments
- Code reads secrets from config or environment, never hard-coded; front-end bundles do not include server secrets (check public or client-prefixed variables)
- Secrets are not logged or included in error reports
- Different credentials per environment

For any committed secret: tell me to rotate it first (removing it from history does not make it safe), then how to purge it if needed.
```

**Tips and variations:**

- Rotation comes before history rewriting; a leaked key must be considered compromised.
- Consider a secret-scanning tool in pre-commit hooks or CI after the audit.

## Local development environment with Docker Compose

**When to use:** When onboarding developers takes too long because local setup is manual and inconsistent.

**Prompt:**

```text
Create a Docker Compose setup for local development of this {{stack}} project.

Read the project to find required services and versions: {{known_services}} (for example PHP version and extensions, MySQL or PostgreSQL version, Redis, a mail catcher, Node for asset builds).

Requirements:
- Versions matching production as closely as practical: {{production_versions}}
- Source code mounted for live editing; dependencies installed in a way that works on Windows, macOS and Linux (note file-permission and performance pitfalls)
- Named volumes for database data; a seed or import step
- Environment variables from a local env file that is gitignored
- Health checks so services start in the right order
- Short commands for common tasks (Makefile, npm or composer scripts) such as up, down, shell, test, migrate

Add a short README section explaining first-time setup in five steps or fewer.
```

**Tips and variations:**

- If the team already uses a tool such as Laravel Sail, DDEV or Laragon, ask the assistant to improve that setup instead of adding another one.
- Never reuse production credentials in local env files.

## Harden a new Linux VPS

**When to use:** When provisioning a fresh VPS for client applications.

**Prompt:**

```text
Give me a hardening checklist and commands for a new {{os_and_version}} VPS that will host {{workloads}}.

Cover:
1. Users and SSH: a non-root sudo user, key-based login, root login and password authentication disabled (with a warning to test a second session before closing the first).
2. Firewall: allow only the needed ports.
3. Automatic security updates.
4. Brute-force protection for SSH and any admin panels.
5. Web server, PHP and database configured to listen only where needed (database not exposed publicly).
6. Time sync and time zone; log rotation; disk space alerts.
7. Backups for files and databases, stored off the server.
8. A short list of things to check monthly.

Explain each step in one line so I understand what I am running, and mark any step that could lock me out of the server.
```

**Tips and variations:**

- Keep your provider's web console access handy before changing SSH or firewall settings.
- Automate this with a provisioning script or configuration management tool once it is stable.
