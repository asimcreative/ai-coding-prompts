# Frontend

Prompts for React, Next.js, Vue and Tailwind work: building components, accessibility audits, performance, responsive fixes and common Next.js problems. Front-end frameworks move fast, so several prompts tell the assistant to check your installed versions before writing code.

## Build a component from a specification

**When to use:** When you need a new React (or Vue) component and want it to fit your existing design system instead of starting from scratch.

**Prompt:**

```text
Build a {{framework}} component: {{component_description}}

Before writing:
- Check package.json for the framework, styling approach and TypeScript usage.
- Look at two similar existing components and reuse their patterns, shared UI primitives and naming.

Requirements:
- Typed props with sensible defaults; no prop that only exists for one caller's convenience
- All states: default, hover and focus, disabled, loading, empty, error, as relevant
- Accessible: semantic elements first (button, a, nav, ul), labels for inputs, visible focus styles, keyboard support for anything interactive, ARIA only where semantics are not enough
- Responsive from {{smallest_viewport}} up
- No new dependencies unless you ask first

Deliver the component, an example usage, and tests or a story if the project uses them.
```

**Tips and variations:**

- Paste a screenshot or describe spacing and colours with your design tokens, not hex codes, to keep it consistent.
- Ask for "the component API first, implementation after I approve" for shared components many screens will use.

**Good output looks like:**

- Uses existing primitives (Button, Input) rather than restyling raw elements.
- Keyboard interaction is described and implemented, not just mouse events.

## Accessibility audit of a page or component

**When to use:** Before launch, after a redesign, or when a client asks for WCAG conformance.

**Prompt:**

```text
Audit {{page_or_component}} for accessibility against WCAG 2.2 level AA.

Read the markup, styles and scripts and check:
- Semantics: headings in order, landmarks, lists, buttons versus links, tables with headers
- Forms: labels, error messages linked to fields, required fields, autocomplete attributes
- Keyboard: everything reachable and operable, logical focus order, visible focus, no keyboard traps, focus management in modals and after route changes
- Images and icons: meaningful alt text, decorative images hidden, icon-only buttons with accessible names
- Colour: text and UI contrast, information not conveyed by colour alone
- Motion and timing: reduced motion respected, no auto-advancing content without controls
- Dynamic content: live regions for important updates, accessible names for custom widgets

For each issue: WCAG success criterion, severity (blocker/serious/moderate/minor), file and line, who is affected, and the code fix.
Finish with what must be tested manually with a screen reader and keyboard, because static review cannot confirm it.
```

**Tips and variations:**

- Run an automated checker (for example axe in the browser dev tools) and paste its results; ask the assistant to explain and fix them in context.
- Contrast needs real colour values; if they come from CSS variables or Tailwind config, ask the assistant to resolve them first.

## Clean up Tailwind class soup

**When to use:** When Tailwind markup has become long, inconsistent or duplicated across components.

**Prompt:**

```text
Clean up the Tailwind CSS usage in {{files}}. Check the Tailwind version and config (theme tokens, plugins, custom utilities) first.

1. Find conflicting or redundant classes (two paddings, overridden colours, classes with no effect).
2. Replace arbitrary values (square-bracket values) with theme tokens where an equivalent exists; list arbitrary values that have no token and suggest whether to add one.
3. Find repeated class combinations across components and propose where to extract a component (preferred) versus a shared class.
4. Order classes consistently (or tell me to add the official Prettier plugin for Tailwind if it is not installed).
5. Check that responsive and state variants are applied consistently (dark mode, hover and focus-visible pairs).

Do not change the rendered design. Show before and after for each file.
```

**Tips and variations:**

- Prefer extracting components over `@apply`; the Tailwind docs themselves recommend reuse through components or loops first.
- Ask for a screenshot comparison or visual check list for the pages touched.

## Next.js page with the right data-fetching approach

**When to use:** When adding a route to a Next.js app and you want the right split between server and client code, caching and loading states.

**Prompt:**

```text
Add a Next.js route for {{feature}} at {{route_path}}.

First check package.json for the Next.js version and whether the project uses the App Router or Pages Router, and read the version's documentation (in node_modules/next or the official docs) for data fetching and caching. Next.js changes these APIs between major versions, so do not rely on memory.

Requirements:
- Fetch data on the server where possible; keep client components to the interactive parts only
- Decide and explain the caching behaviour: static, revalidated on an interval, revalidated on demand, or fully dynamic
- Loading and error states using the router's conventions
- Metadata (title, description, Open Graph) for the page
- No secrets or server-only modules imported into client components
- Handle not-found cases properly

Explain each decision briefly, then write the code.
```

**Tips and variations:**

- If your project has an `AGENTS.md` or `CLAUDE.md` that points to version-specific docs, mention it so the assistant reads it first.
- Ask "what happens to this page when the upstream API is down?" to check error handling.

## Accessible form with client and server validation

**When to use:** When building a form (contact, checkout, sign-up) that must be usable, accessible and safe.

**Prompt:**

```text
Build a form for {{form_purpose}} in {{framework}} with these fields: {{fields}}.

Requirements:
- Labels for every field, autocomplete attributes, correct input types and inputmode for mobile keyboards
- Client-side validation for fast feedback, AND server-side validation as the source of truth (show both)
- Errors displayed next to fields, linked with aria-describedby, and a summary that receives focus on submit failure
- Submit button shows a pending state and prevents double submission
- Spam protection appropriate for the site ({{spam_protection}}, for example honeypot, rate limiting, or a CAPTCHA the client already uses)
- Success state that is announced to screen readers

Use the project's existing form library and validation schema tooling if there is one.
```

**Tips and variations:**

- Share one validation schema between client and server if your stack allows it, to avoid rules drifting apart.
- For local phone numbers and addresses, describe accepted formats explicitly.

## Core Web Vitals and front-end performance audit

**When to use:** When a page scores poorly on PageSpeed Insights or Lighthouse, or feels slow on mobile.

**Prompt:**

```text
Here are the performance results for {{url_or_page}}:

{{lighthouse_or_pagespeed_results}}

Using these results and the source code:
1. Explain each failing metric (LCP, CLS, INP) in terms of what is happening on this page.
2. Identify the specific causes in our code: render-blocking resources, unoptimised or unsized images, web fonts, large JavaScript bundles, third-party scripts, layout shifts from late-loading content, long tasks on interaction.
3. Propose fixes ordered by expected impact and effort, with code changes.
4. Tell me how to re-measure, and which field data (real users) we should check versus lab data.

Do not suggest removing third-party scripts without listing what business function they serve, so I can discuss it with the client.
```

**Tips and variations:**

- Lab scores vary run to run; compare medians of a few runs, and field data where available.
- Third-party scripts (chat widgets, trackers, review apps) are often the largest cost and a business decision, not a code one.

## Fix a responsive layout bug

**When to use:** When a layout breaks at certain screen sizes: overflow, overlapping elements, unreadable text.

**Prompt:**

```text
This layout breaks at {{viewport_widths}}: {{bug_description}}

Relevant files: {{files}}

1. Identify the cause: fixed widths, missing min-width: 0 on flex or grid children, long unbroken strings, images without max-width, absolute positioning, 100vw including the scrollbar, or a missing breakpoint.
2. Propose the smallest CSS change that fixes it without breaking other viewports.
3. List the viewports and content cases I should check after the fix (long words, long names, no image, many items).

Explain the cause in one or two sentences before showing the fix.
```

**Tips and variations:**

- Attach screenshots at the broken widths; most assistants can read images.
- Horizontal scroll on mobile is often caused by a single element; ask for a quick snippet to find elements wider than the viewport in the browser console.

## Review component state and data flow

**When to use:** When a React component tree has become hard to follow: prop drilling, duplicated state, effects that sync state, or excessive re-renders.

**Prompt:**

```text
Review the state management in {{component_tree_or_directory}}.

Look for:
- State that can be derived from props or other state (and should not be stored)
- useEffect used to sync state that could be computed during render or handled in an event handler
- The same data stored in several places
- Prop drilling through components that do not use the props
- Server data stored in client state instead of being handled by the data-fetching layer
- Expensive renders or unstable props causing unnecessary re-renders

For each finding, show the current code, explain the problem, and show the simpler version. Do not add a state management library unless the problem clearly needs one.
```

**Tips and variations:**

- Many effect-related bugs disappear when derived values are computed during render; ask the assistant to point out each effect that can be removed.
- Ask for memoisation only where a measurable problem exists.

## Turn a design into a component

**When to use:** When you have a design (screenshot, Figma export or written spec) and want markup and styles that match it closely.

**Prompt:**

```text
Implement this design as a {{framework}} component using {{styling_approach}}.

Design: {{design_reference}} (attached screenshot or description)

1. Describe the structure you see: sections, repeated items, interactive elements, and which parts are content versus layout.
2. Map visual values to the project's design tokens (spacing, colours, font sizes, radii). Flag values that have no matching token.
3. Build the component with semantic HTML, responsive behaviour (describe what happens on small screens if the design does not show it) and real content edge cases (long titles, missing images).
4. List anything in the design that is ambiguous so I can check with the designer.
```

**Tips and variations:**

- Provide both desktop and mobile designs if you have them; otherwise the assistant has to invent mobile behaviour.
- Ask for the hover, focus and active states explicitly; static designs often omit them.

## Fix a hydration mismatch

**When to use:** When a server-rendered React or Next.js page logs a hydration error or content flickers on load.

**Prompt:**

```text
I am getting a hydration mismatch warning on {{page}}:

{{error_output}}

Investigate the common causes in the components on this page:
- Rendering values that differ between server and client: dates and times, time zones, Math.random, locale formatting
- Reading browser-only APIs (window, localStorage, matchMedia) during render
- Invalid HTML nesting (div inside p, nested a or form elements) that the browser corrects
- Browser extensions modifying the DOM (rule out by testing in a private window)
- Conditional rendering based on authentication or feature flags that differ between server and client

Find the specific component and line, explain why the server and client output differ, and fix it without simply suppressing the warning.
```

**Tips and variations:**

- Suppressing hydration warnings hides the symptom; only accept it for genuinely unavoidable cases like a timestamp, and keep it to that one element.
- Format dates on the server with an explicit time zone, or render them only on the client after mount.
