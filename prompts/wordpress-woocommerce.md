# WordPress and WooCommerce

Prompts for plugin and theme development, WooCommerce customisation, security and performance. WordPress has well-established security APIs (nonces, capabilities, sanitising and escaping functions, `$wpdb->prepare`), and these prompts insist the assistant uses them.

## Scaffold a plugin with a security checklist

**When to use:** When starting a new custom plugin for a client site and you want a clean, secure structure from the first commit.

**Prompt:**

```text
Scaffold a WordPress plugin named "{{plugin_name}}" (slug: {{plugin_slug}}, text domain: {{plugin_slug}}) that will {{plugin_purpose}}.

Structure:
- Main plugin file with a complete header (name, description, version, requires at least, requires PHP, license, text domain)
- Direct access guard in every PHP file (exit if ABSPATH is not defined)
- A unique prefix or PHP namespace for all functions, classes, options, hooks and database tables
- Activation, deactivation and uninstall handling (uninstall.php removes options and tables only if the user chose to)
- Admin settings page using the Settings API, if settings are needed
- Assets enqueued properly and only on the screens that need them
- Translation-ready strings

Security checklist, applied throughout and summarised at the end:
- Capability checks (current_user_can) on every admin action and AJAX or REST handler
- Nonces on every form and state-changing request, verified before acting
- Sanitise all input (sanitize_text_field, absint and similar) and escape all output late (esc_html, esc_attr, esc_url, wp_kses_post)
- $wpdb->prepare for every query containing variables
- No direct file includes based on user input

Target: WordPress {{wp_version}}+, PHP {{php_version}}+.
```

**Tips and variations:**

- Add "follow the WordPress PHP coding standards" and run PHPCS with the WordPress ruleset if your team uses it.
- For WooCommerce extensions, add "declare WooCommerce version requirements and check that WooCommerce is active before loading".

**Good output looks like:**

- Every handler shows capability check, nonce check, sanitise, act, escape, in that order.
- Nothing is defined without the plugin prefix or namespace.

## Security audit of a WordPress plugin or theme

**When to use:** Before deploying a custom plugin, or when inheriting a site with code you did not write.

**Prompt:**

```text
Audit the code in {{plugin_or_theme_path}} for security issues.

Check every entry point: admin pages, admin-post and admin-ajax handlers, REST routes, shortcodes, blocks, form handlers, cron callbacks, and template output.

For each entry point verify:
- Capability check appropriate to the action (not just is_user_logged_in, and not is_admin, which only checks whether an admin page is being requested)
- Nonce verification for state-changing requests
- REST routes have a real permission_callback (not __return_true for anything that changes data or exposes private data)
- Input sanitised by type; output escaped at the point of output
- SQL uses $wpdb->prepare; no variables concatenated into queries
- File operations: uploads checked by type and capability, no paths built from input
- No unserialize on user-controlled data, no eval, no remote code loading
- Options and post meta containing user input are escaped when displayed

Report each finding with severity, file and line, the exploit scenario, and the corrected code.
```

**Tips and variations:**

- `is_admin()` is a classic false sense of security: it is true for admin-ajax requests from logged-out users too. Make sure the assistant knows this.
- For a large third-party plugin, audit the entry points first; most vulnerabilities live there.

## Find the right hook for a customisation

**When to use:** When you need to change WordPress or WooCommerce behaviour and want to do it with a hook instead of editing core, plugin or parent theme files.

**Prompt:**

```text
I want to {{desired_change}} on a site running WordPress {{wp_version}}{{woocommerce_note}}.

1. Suggest the action or filter hook(s) that can achieve this. Search the installed plugin and core source (in wp-content and wp-includes) to confirm the hook exists in our versions and show where it is fired, with its arguments.
2. Explain when the hook fires in the request lifecycle and any conditions around it.
3. Write the callback with the correct number of accepted arguments and a priority, and say where it should live (child theme functions.php or a small custom plugin; I prefer a plugin for anything that is not purely presentational).
4. Mention side effects: other places the same hook affects (admin, REST, emails, AJAX), and how to limit the change to where I want it.

If no hook exists, say so and suggest the least invasive alternative (template override, a different hook earlier in the flow).
```

**Tips and variations:**

- Use the `{{woocommerce_note}}` placeholder for text such as " with WooCommerce 9.x"; leave it empty for plain WordPress.
- Confirming the hook in your installed source matters; assistants sometimes invent plausible hook names.

## Add a custom WooCommerce checkout field

**When to use:** When a client needs an extra field at checkout (delivery notes, CNIC, preferred delivery time, gift message) saved with the order.

**Prompt:**

```text
Add a custom checkout field to WooCommerce: {{field_description}} (required: {{required}}).

First check whether this store uses the block-based Checkout or the classic shortcode checkout (look at the checkout page content), because the approach differs. Use the approach that matches, and say which documentation you are following.

Requirements:
- Validate and sanitise the value on the server
- Save it to the order in a way that works with High-Performance Order Storage (use the order object's meta methods, not direct post meta functions)
- Show it in the admin order screen, in order emails (admin and customer, as appropriate), and on the customer's order details page
- Escape it everywhere it is output
- Make it translatable

Give me the code as a small plugin, and a manual test checklist covering a guest checkout, a logged-in checkout and an order edited in the admin.
```

**Tips and variations:**

- Collecting national ID numbers or similar data has privacy implications; confirm the client actually needs it and how long it should be kept.
- Ask the assistant to check for existing checkout field plugins already active on the site to avoid conflicts.

## Register a secure custom REST API endpoint

**When to use:** When a front end, mobile app or external system needs to read or write WordPress data through a custom endpoint.

**Prompt:**

```text
Register a WordPress REST API route: {{http_method}} /{{namespace}}/v1/{{route}} that {{endpoint_purpose}}.

Requirements:
- register_rest_route on rest_api_init with a namespaced, versioned route
- permission_callback that checks the right capability or ownership (explain why it is sufficient); never __return_true unless the data is genuinely public
- args schema with type, required, validate_callback and sanitize_callback for every parameter
- Return WP_REST_Response or WP_Error with correct status codes and a consistent error shape
- No sensitive fields in the response. Return raw values in JSON (do not HTML-escape them); note in a comment that consumers must escape when rendering HTML
- Pagination for list endpoints

Include example requests (curl) for success, validation failure and unauthorised access, using an application password or cookie plus nonce as appropriate for the client.
```

**Tips and variations:**

- For headless front ends on another domain, ask about CORS and authentication method explicitly; cookie auth needs a REST nonce.
- Rate limiting is not built into the WordPress REST API; ask how to add it if the endpoint is public.

## Custom post type with meta fields

**When to use:** When a site needs structured content (projects, team members, properties, events) beyond posts and pages.

**Prompt:**

```text
Register a custom post type "{{post_type}}" for {{content_description}} with these fields: {{fields}}.

Requirements:
- register_post_type with complete labels, sensible supports, show_in_rest true (so the block editor and REST API work), and a rewrite slug
- Taxonomies if needed: {{taxonomies}}
- Meta fields registered with register_post_meta (type, single, show_in_rest, sanitize_callback, auth_callback)
- An editing UI that fits the site: {{editing_ui}} (for example a block editor sidebar panel, classic meta box, or the field plugin the site already uses)
- Flush rewrite rules on plugin activation only, never on every request
- Template guidance for the theme: which template files to add for single and archive views

Escape all meta values on output. Put the code in a plugin, not the theme, so content survives a theme change.
```

**Tips and variations:**

- If the site already uses a field plugin, tell the assistant to use it instead of building a custom UI.
- Ask for a WP-CLI or seed script to create sample entries for testing the templates.

## WordPress performance audit

**When to use:** When a WordPress or WooCommerce site is slow in the admin or on the front end and you want causes, not just a caching plugin.

**Prompt:**

```text
Help me find why this WordPress site is slow. Symptoms: {{symptoms}}.

Data I can provide (ask me for any of these you need): {{available_data}} (for example Query Monitor output, slow query log, list of active plugins, hosting details, PageSpeed results).

Check for:
- Autoloaded options: total size and the largest entries (give me the SQL to check this safely)
- Slow or repeated queries, especially from meta queries on large postmeta tables
- Expensive work on every request (remote HTTP calls, uncached queries in widgets or menus)
- WP-Cron running heavy jobs on page loads; suggest a real cron if appropriate
- Plugins loading assets on every page when they are needed on one
- Object cache availability (Redis or Memcached) and whether page caching is set up correctly for logged-out users and excluded for cart and checkout
- Image sizes, lazy loading and fonts on the front end

Rank causes by likely impact and give the fix for each. Do not recommend removing a plugin without naming what it does for the site.
```

**Tips and variations:**

- Query Monitor's output is the single most useful thing to paste here.
- Test on staging; deleting autoloaded options or transients on production without a backup can break plugins.

## Check a WooCommerce extension for HPOS compatibility

**When to use:** When a custom or older WooCommerce plugin reads or writes orders and the store needs High-Performance Order Storage (HPOS) enabled.

**Prompt:**

```text
Check {{plugin_path}} for compatibility with WooCommerce High-Performance Order Storage (HPOS).

1. Find every place the code reads or writes order data using WordPress post functions or direct SQL on posts and postmeta for orders (get_post_meta, update_post_meta, WP_Query or get_posts with the shop_order post type, direct queries on wp_posts).
2. For each, give the HPOS-compatible replacement using the WooCommerce CRUD API (wc_get_order, order getters and setters, $order->update_meta_data and save, wc_get_orders).
3. Check admin screen customisations (order list columns, meta boxes) that hook into post-based screens and show the HPOS-compatible hooks.
4. Show how the plugin should declare HPOS compatibility, following WooCommerce's current HPOS documentation.

List anything you are unsure about so I can verify it against the WooCommerce docs.
```

**Tips and variations:**

- Test with HPOS enabled and compatibility mode (sync) both on and off on a staging copy before switching production.
- Paste the WooCommerce version; the recommended declaration and admin hooks have changed over time.

## Update outdated WooCommerce template overrides

**When to use:** When WooCommerce status reports outdated template overrides in your theme after an update.

**Prompt:**

```text
WooCommerce reports these outdated template overrides in our theme:

{{outdated_templates_list}}

For each template:
1. Compare our override in {{theme_path}}/woocommerce/ with the current version in the WooCommerce plugin's templates folder.
2. List our customisations (what we changed relative to the version we copied, if you can tell) and the upstream changes since then.
3. Produce an updated override that keeps our customisations on top of the current upstream template, and update the version number in the file header.
4. If a customisation can be done with a hook instead of an override, recommend that and show the code, so the override can be deleted.
```

**Tips and variations:**

- Fewer overrides means fewer of these chores; step 4 is worth doing every time.
- Check checkout and cart templates first; outdated ones there can break payments.

## Debug a plugin conflict

**When to use:** When something broke after installing or updating a plugin or theme and you need to find the conflict methodically.

**Prompt:**

```text
After {{change_event}}, this broke: {{symptom}}.

Active plugins and theme: {{plugins_and_theme}}
Errors (from debug.log or browser console, redacted): {{errors}}

1. From the errors and the code, identify the most likely conflicting components and explain why (same hook with conflicting priorities, duplicate library versions, JavaScript errors stopping other scripts, overridden templates).
2. Give me a safe, step-by-step isolation plan on a staging copy (enable WP_DEBUG_LOG, switch to a default theme, disable plugins in halves) that finds the culprit in the fewest steps.
3. Once identified, suggest fixes that do not involve editing the third-party plugin directly (a compatibility snippet in a custom plugin, a filter, dequeuing a duplicate script, or reporting to the vendor).
```

**Tips and variations:**

- Never debug by disabling plugins on a live store during business hours; use staging or a maintenance window.
- A JavaScript error from one plugin can stop unrelated scripts on the page; check the browser console first.
