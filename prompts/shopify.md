# Shopify

Prompts for Shopify theme work: Online Store 2.0 sections with schema, metafields and metaobjects, performance, structured data and AJAX cart features. Liquid output tags use double curly braces, which this library reserves for placeholders, so the prompts describe Liquid in words; the assistant will write the real syntax.

## Build a Liquid section with schema

**When to use:** When a merchant needs a new, editable homepage or landing page section that works in the theme editor.

**Prompt:**

```text
Create a Shopify Online Store 2.0 section: {{section_description}}

Read two existing sections in the theme's sections folder first and match their conventions (CSS approach, class naming, how they load assets, translation keys).

Requirements:
- A {% schema %} block with clear setting labels, sensible defaults, and info text where a setting needs explaining
- Blocks for repeatable items ({{block_types}}), with a max_blocks limit if the design needs one
- A presets entry so the section can be added from the theme editor
- Settings types that fit the content (image_picker, richtext, url, color_scheme or color, range with min, max and step)
- Works when settings are empty: no broken images, no empty headings, placeholder SVGs in the editor only
- Responsive images using the image_url filter and image_tag with widths and sizes; lazy load below the fold
- Accessible markup: heading level configurable or sensible, alt text from the image, buttons and links distinguishable
- Translatable strings through the locale files, not hard-coded text
- CSS scoped to the section (using the section ID) and no render-blocking JavaScript

Show the full section file and any locale additions.
```

**Tips and variations:**

- Name the base theme (for example Dawn or another theme the store uses); conventions for CSS, color schemes and JavaScript differ.
- Ask for "block-level settings for each item, section-level settings for layout" to keep the editor tidy.

**Good output looks like:**

- The section renders cleanly with zero blocks and with every optional setting blank.
- No hard-coded English strings in the markup.

## Shopify theme performance audit

**When to use:** When a store has poor PageSpeed scores or feels slow, especially on mobile product and collection pages.

**Prompt:**

```text
Audit this Shopify theme for performance. PageSpeed or Lighthouse results for key pages:

{{performance_results}}

Installed apps that inject scripts: {{apps_list}}

Check the theme code for:
- Render-blocking CSS and JavaScript in the layout file; scripts that should be deferred or loaded on interaction
- Images: missing width and height, missing srcset or sizes, oversized hero images, lazy loading of the LCP image (it should not be lazy)
- Liquid doing heavy work: nested loops over all products or collections, repeated all_products lookups, large unpaginated loops
- Unused sections, snippets, CSS and JavaScript still being loaded
- Fonts: number of families and weights, font-display, preloading the main font
- App embeds and leftover script tags from uninstalled apps

Rank fixes by impact and effort. Separate theme fixes I can make myself from app-related issues that need a merchant decision.
```

**Tips and variations:**

- Leftover code from uninstalled apps is very common in theme files; ask the assistant to list snippets and assets that no longer appear to be referenced.
- Test the same pages before and after on the theme preview link, not only the live theme.

## Design metafields and metaobjects for product data

**When to use:** When a store needs structured product content (specifications, size charts, ingredients, care instructions) that merchants can edit without touching code.

**Prompt:**

```text
The store sells {{product_types}} and needs this extra content: {{content_requirements}}.

Design a data model using metafields and, where content is shared or repeated, metaobjects:
1. For each piece of data: metafield namespace and key, owner (product, variant, collection, shop), type (single line text, rich text, list, reference, and so on), and validation.
2. When to use a metaobject (shared size charts, reusable ingredient entries) versus a simple metafield, and why.
3. How merchants will fill these in the admin, and what happens for products where they are empty.
4. Liquid for displaying each field in the product template, including rich text and references, with safe fallbacks.
5. How to connect them to theme editor settings through dynamic sources where possible, so merchants can place them in sections without code.

Keep the number of definitions small and names consistent.
```

**Tips and variations:**

- Use a consistent custom namespace, and avoid namespaces apps already use.
- Size charts and similar shared content are a good fit for metaobjects referenced from products.

## Add a store feature without installing an app

**When to use:** When a merchant wants a small feature (size chart, delivery estimate, trust badges, product tabs) and you suspect theme code can do it without another app.

**Prompt:**

```text
The merchant wants: {{feature_request}}

1. Tell me whether this can be done in the theme alone, with metafields or metaobjects, or genuinely needs an app (for example because it needs a back end, checkout changes, or data Shopify does not expose to themes). Be honest about limits.
2. If theme-only is viable, design it: where the data lives, which section or block renders it, and the theme editor settings.
3. Write the code (section or block, snippet, CSS, minimal JavaScript).
4. List the limitations compared with a typical app for the same feature, so the merchant can decide.
```

**Tips and variations:**

- Every app that injects scripts has a performance cost; theme-native features avoid that, but cost your maintenance time instead.
- For anything that changes prices, discounts or checkout behaviour, do not attempt it in theme code; it belongs in Shopify's discount or checkout features, or an app.

## Build an AJAX cart drawer

**When to use:** When a theme needs add-to-cart without a page reload and a cart drawer that stays in sync.

**Prompt:**

```text
Implement an AJAX cart drawer for this theme ({{theme_name_and_version}}). First check whether the theme already has a cart drawer or cart notification component I should extend instead.

Requirements:
- Use the Shopify AJAX Cart API endpoints (/cart/add.js, /cart/change.js, /cart.js), with the locale-aware root URL from window.Shopify.routes.root
- Re-render the drawer and cart count using the Section Rendering API rather than rebuilding markup in JavaScript
- Handle errors (out of stock, quantity limits) with a visible, accessible message
- The drawer is a proper dialog: focus moves into it, Escape closes it, focus returns to the trigger, and the background is inert while it is open
- Progressive enhancement: the normal product form still works if JavaScript fails
- Keep JavaScript small and scoped; no jQuery

Show the JavaScript, Liquid and CSS changes, and a manual test checklist (variants, quantity changes, removing items, sold-out items, mobile).
```

**Tips and variations:**

- Apps that change cart contents (bundles, gifts) may also listen to cart events; test with them enabled.
- Ask the assistant to dispatch a custom event after cart updates so other scripts can react.

## Fix Theme Check warnings

**When to use:** When `shopify theme check` reports errors and warnings and you want to fix them efficiently.

**Prompt:**

```text
Here is the output of `shopify theme check` for our theme:

{{theme_check_output}}

1. Group the issues by type and explain what each type means and why it matters (performance, accessibility, correctness, or deprecated syntax).
2. Fix the issues in order of importance: errors first, then performance and accessibility warnings, then style.
3. For any warning that should be ignored deliberately, explain why and show how to disable that check for that file only, rather than globally.
4. Re-run the check after the fixes and show the remaining output.
```

**Tips and variations:**

- Run Theme Check in your editor too (Shopify's Liquid extension for VS Code includes it) to catch issues while you type.
- Deprecated filters and tags flagged here are worth fixing before the next theme update.

## Move customisations from an old theme to a new one

**When to use:** When a store is switching to a new Online Store 2.0 theme (or a new version of its theme) and years of customisations must be carried over.

**Prompt:**

```text
We are moving from {{old_theme}} to {{new_theme}}. The old theme has been customised over time.

1. Compare the old theme's files with an unmodified copy of the same theme version, if I can provide one ({{original_theme_available}}); otherwise identify customisations from comments, unusual code and non-standard files.
2. List every customisation: what it does, which files, and whether it is still needed (ask me if unsure).
3. For each needed customisation, propose how to rebuild it in the new theme the 2.0 way: as a section, block, app block, metafield-driven content, or theme setting, instead of copying code into the layout.
4. Identify app snippets in the old theme and whether those apps now provide app embeds or app blocks.
5. Produce a migration checklist including redirects, product template assignments, and testing.
```

**Tips and variations:**

- Download both themes and diff them locally; it is faster than reading the code editor in the admin.
- Many old customisations exist only to work around limits that 2.0 themes no longer have; question each one.

## Add product structured data

**When to use:** When product pages need valid structured data (JSON-LD) for search results, or the theme's existing output has errors.

**Prompt:**

```text
Review and improve the Product structured data (JSON-LD) on our product template.

1. Find what the theme outputs today, and whether any app also outputs product structured data (duplicates cause confusion).
2. Produce JSON-LD for the Product type with offers for each variant (price, currency, availability, URL with variant ID), brand, SKU or GTIN if available, images and description.
3. Include aggregateRating and review only if real review data is available from {{reviews_source}}; never output ratings that are not shown on the page.
4. Escape all values for JSON correctly (use the json filter in Liquid).
5. Tell me how to validate the result (Google's Rich Results Test and the Schema.org validator).
```

**Tips and variations:**

- Search engines can penalise structured data that does not match visible content; keep them consistent.
- Check that the currency and price reflect the market or currency the visitor sees if the store sells in several markets.

## Debug a variant picker problem

**When to use:** When the product page shows the wrong price, image, availability or URL after a customer selects a variant.

**Prompt:**

```text
On our product page, selecting a variant causes this problem: {{symptom}}.

Theme: {{theme_name_and_version}}. Apps that modify the product page: {{apps}}.

1. Read the product section, the variant picker snippet and the JavaScript that handles variant changes, and explain how variant changes propagate (events, URL updates, section re-rendering, media gallery updates).
2. Identify where the chain breaks for this symptom. Consider products with many options, unavailable combinations, variants without images, and apps that replace the add-to-cart form.
3. Fix it in the theme's existing pattern without rewriting the whole picker.
4. Give me a test list of products with different variant setups to verify the fix.
```

**Tips and variations:**

- Provide one example product URL with the problem; variant setups differ more than you expect.
- Disable app embeds one at a time in the theme editor to rule out app interference.
