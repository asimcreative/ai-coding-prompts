# {{project_name}}: project instructions for Gemini

<!--
Shopify theme template from ai-coding-prompts by Muhammad Asim Saleem (CC BY 4.0).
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

- **What it is:** the Shopify theme for {{store_name}}, a store selling {{products}}
- **Base theme:** {{base_theme_and_version}} (customised; see "Customisations" below)
- **Markets and languages:** {{markets_and_languages}}
- **Decisions on design and content go to:** {{decision_owner_role}}

## Tech stack

- Shopify Online Store 2.0 theme: Liquid, JSON templates, sections and blocks
- Shopify CLI for local development, linting and deployment
- CSS: {{css_approach}}; JavaScript: {{js_approach}} (for example plain ES modules, no jQuery)
- Apps that inject theme code or app blocks: {{apps_with_theme_code}}

## Commands

Run from the theme root. Use these exact commands; do not substitute others.

| Task | Command |
| --- | --- |
| Local preview with hot reload | `shopify theme dev --store {{store_domain}}` |
| Lint (Theme Check) | `shopify theme check` |
| Pull the latest theme editor changes | `shopify theme pull --store {{store_domain}} --theme {{theme_id}}` |
| Push to an unpublished theme for review | `shopify theme push --store {{store_domain}} --unpublished` |
| Build assets (if any build step) | `{{build_command}}` |

## Project structure

- `layout/`: theme.liquid and other layouts
- `templates/`: JSON templates (they also store section settings saved in the theme editor)
- `sections/`: sections with their schema
- `blocks/`: theme blocks, if the theme uses them
- `snippets/`: reusable partials, rendered with the render tag
- `assets/`: CSS, JavaScript, images
- `config/settings_schema.json`: global theme settings; `config/settings_data.json`: values saved by the merchant
- `locales/`: translation files for storefront strings and schema labels

## Coding standards

- Follow the conventions of the base theme and of neighbouring files (naming, CSS approach, how JavaScript components are written).
- Use the render tag for snippets; never the deprecated include tag.
- Every merchant-editable value lives in a section, block or theme setting with clear labels, defaults and info text. No hard-coded product handles, collection handles, IDs or prices.
- All storefront strings and schema labels come from the locale files.
- Images use the image_url filter with appropriate widths and the image_tag filter (with width, height, sizes and lazy loading below the fold). The largest above-the-fold image is not lazy loaded.
- CSS is scoped to the section or component; JavaScript is deferred, small and loaded only where needed.
- Sections render cleanly when optional settings are empty and when blocks are missing.
- Accessible markup: semantic elements, alt text from the image object, labelled form controls, keyboard support and visible focus for interactive components.
- Customisations: {{customisations_summary}}
- {{project_specific_standard}}

## Do

- Read the related section, snippets, JavaScript and schema before changing a feature.
- For changes touching more than a couple of files, propose a short plan first and wait for approval.
- Run `shopify theme check` and fix new errors before finishing.
- Pull the latest theme from the store before pushing, so merchant edits made in the theme editor are not lost.
- Preview changes on an unpublished theme and give me the preview steps.
- Keep app blocks and app embeds supported where the theme already supports them.

## Don't

- Don't push to the live (published) theme. Push only to unpublished or development themes unless explicitly asked.
- Don't edit `config/settings_data.json` or the settings inside JSON templates by hand unless asked; the merchant's theme editor changes live there.
- Don't delete or rename sections, blocks or settings that may be in use on live templates without checking where they are used.
- Don't add jQuery or other large libraries, and don't add third-party scripts without asking.
- Don't implement pricing, discount or checkout logic in theme code; those belong in Shopify's own features or an app.
- Don't commit or push to git unless asked.

## Security rules

- Never commit store access tokens, app secrets or API keys. Theme code runs in the browser, so anything in it is public.
- Escape merchant-provided or customer-provided content for its context; output JSON for scripts with the json filter.
- Do not expose customer data in markup, data attributes or JavaScript beyond what the page needs.
- Treat values from URL parameters as untrusted in Liquid and JavaScript.
- Do not paste customer or order data into prompts, logs or screenshots.

## Testing

- Run `shopify theme check` with no new errors.
- Manually test changed templates in the local preview or an unpublished theme on mobile and desktop widths, by keyboard, with no console errors.
- Test with real product setups: many variants, sold-out variants, products without images, long titles, multiple currencies or markets if enabled.
- Test the theme editor experience for changed sections: adding, removing and reordering blocks, and empty settings.
- Check performance on key pages (home, collection, product) with Lighthouse or PageSpeed before and after significant changes.

## Git and pull requests

- Branch names: `{{branch_naming}}`
- Commit messages: `{{commit_convention}}`
- One logical change per commit. Separate refactors from behaviour changes.
- Pull request descriptions cover what, why, the preview theme link, screenshots, and anything the merchant must configure in the theme editor.

## Definition of done

A task is done only when all of these are true:

1. The change does what was asked, and nothing that wasn't.
2. `shopify theme check` shows no new errors.
3. Changed sections work in the theme editor, including with empty settings and no blocks.
4. Pages work on mobile and desktop, by keyboard, and have no console errors.
5. No hard-coded strings, handles or IDs; new strings are in the locale files.
6. Nothing was pushed to the live theme, and merchant editor changes were preserved.
7. You have summarised what changed, how you verified it, and anything the merchant needs to configure.

## When unsure

- Ask instead of guessing, especially about content, design decisions and anything that affects live orders.
- If a command fails in a way you do not understand, stop and report the output rather than trying random fixes.
- If these instructions conflict with a direct request, follow the request and point out the conflict.
