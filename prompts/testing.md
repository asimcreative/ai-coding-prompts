# Testing

Prompts for writing tests that catch real bugs: Laravel feature tests with Pest or PHPUnit, Jest and Vitest unit tests, component and end-to-end tests, edge cases and test data. Each prompt asks the assistant to follow the patterns already in your suite.

## Feature tests for a Laravel endpoint

**When to use:** When you have a Laravel route or controller action without tests, or you are about to change one.

**Prompt:**

```text
Write feature tests for {{http_method}} {{route}} (handled by {{controller_action}}) using {{test_framework}} (Pest or PHPUnit, matching the existing tests in tests/Feature).

First read the route, controller, form request, policy and any resource class involved, and two existing feature tests so you copy their style.

Cover:
- Happy path: correct status code, JSON structure or redirect, and database state (assertDatabaseHas / assertDatabaseMissing)
- Validation: one test per important rule, asserting the specific field error
- Authorization: guest, wrong user (someone else's resource), user without permission
- Not found: missing or soft-deleted records
- Side effects: events, jobs, mail and notifications faked and asserted (Event::fake, Queue::fake, Mail::fake, Notification::fake)

Use model factories, the RefreshDatabase trait (or the project's existing database trait), and descriptive test names. Run the tests and show me the output.
```

**Tips and variations:**

- If you use Pest, ask for datasets for validation cases to keep the file short.
- Add "Do not modify application code; if a test reveals a bug, stop and report it" so failing tests are not "fixed" by changing behaviour silently.

**Good output looks like:**

- Authorization tests include the "another user's record" case, not just guests.
- Tests assert database state, not only HTTP status.

## Unit tests for a service class

**When to use:** When business logic lives in a service, action or domain class and you want fast, isolated tests.

**Prompt:**

```text
Write unit tests for {{class_name}} in {{file_path}} using {{test_framework}}.

1. Read the class and list its public methods and their responsibilities.
2. For each method, list the behaviours worth testing: normal cases, boundaries, invalid input, and failure of each dependency.
3. Mock or fake only the dependencies that do I/O (HTTP clients, repositories, mailers). Use real value objects.
4. Write the tests with one behaviour per test and names that read as specifications ("it applies the discount only once per order").
5. Run them and show the output.

If the class is hard to test (static calls, new-ing dependencies inside methods), tell me what small refactor would help, but do not apply it without asking.
```

**Tips and variations:**

- "Hard to test" feedback is a useful design signal; ask for it even if you do not refactor now.
- For money or date logic, insist on explicit expected values in assertions rather than recomputing them in the test.

## Jest or Vitest tests for a module

**When to use:** When you have a JavaScript or TypeScript function or module without tests.

**Prompt:**

```text
Write {{test_runner}} tests for {{module_path}}.

Before writing, check package.json and an existing test file to match: test runner config, file naming (*.test.ts or *.spec.ts), import style, and assertion helpers.

Cover:
- Typical inputs, with explicit expected outputs
- Boundaries: empty arrays and strings, zero, negative numbers, very large values, null and undefined where the types allow them
- Error paths: thrown errors and rejected promises (use the async matchers, and assert the error message or type)
- Time-dependent behaviour with fake timers and a fixed system time

Avoid snapshot tests for logic. Use describe blocks per function. Run the tests and report the results.
```

**Tips and variations:**

- In TypeScript, ask the assistant not to use `any` or `as` casts in tests to force invalid inputs unless that path is reachable at runtime.
- Add "aim for behaviour coverage, not line coverage" to avoid tests that only exercise code without asserting anything.

## Component tests with Testing Library

**When to use:** When testing React (or Vue) components in a way that survives refactors.

**Prompt:**

```text
Write component tests for {{component_path}} using Testing Library with {{test_runner}}.

Rules:
- Query the way users find things: getByRole with accessible names first, then getByLabelText, then getByText. Avoid test IDs unless there is no accessible alternative.
- Simulate interaction with user-event, not by calling handlers directly.
- Test behaviour visible to the user: what renders, what changes after interaction, what callbacks receive.
- Cover loading, empty, error and success states if the component has them.
- Mock network calls at the boundary (for example with the project's existing fetch mock or MSW), not internal hooks.

If a test cannot find an element by role, report it as a possible accessibility issue rather than adding a test ID.
```

**Tips and variations:**

- The "report as accessibility issue" rule turns your tests into a lightweight accessibility check.
- For Next.js server components, test the data function and the client components separately; full server component rendering in unit tests is limited.

## Enumerate edge cases before writing tests

**When to use:** When you want a thorough list of cases to test (or to handle) before writing any code.

**Prompt:**

```text
List the edge cases for {{function_or_feature}}.

Here is the code or specification:
{{code_or_spec}}

Organise the list by category:
- Input values (empty, null, zero, negative, maximum, unicode, whitespace, very long)
- Formats (dates, time zones, currencies, decimal separators, phone numbers)
- State (first use, already processed, deleted, expired, concurrent modification)
- Permissions (guest, owner, other user, admin)
- External failures (timeout, partial response, duplicate webhook)
- Scale (one item, thousands of items, pagination boundaries)

For each case: the input, the expected behaviour, and whether the current code handles it (yes/no/unclear). Mark the five most likely to happen in real use.
```

**Tips and variations:**

- For Pakistan-facing or other local apps, add locale specifics: phone formats, city names in different spellings, Urdu text, currency formatting.
- Use the "no/unclear" rows as both a test list and a bug list.

## Generate realistic test data

**When to use:** When you need factories, seeders or fixtures that look like real data and exercise edge cases.

**Prompt:**

```text
Create test data for {{entities}} using {{data_tool}} (for example Laravel model factories, a seeder, JSON fixtures, or a TypeScript builder).

Requirements:
- Realistic values for our market: {{market_details}} (names, addresses, phone formats, currency)
- Factory states for important variations: {{states}} (for example unpaid, refunded, suspended, trial expired)
- Relationships created through factories, not hard-coded IDs
- A few deliberately awkward records: very long names, apostrophes and unicode, zero amounts, boundary dates
- No real personal data, real email domains or real phone numbers; use reserved example domains such as example.com

Show the factory or fixture code and one example of using each state in a test.
```

**Tips and variations:**

- Ask for a `seed` option or deterministic seed so failing tests can be reproduced.
- Keep seeders for local demos separate from factories used in tests.

## Characterization tests for legacy code

**When to use:** Before refactoring code that has no tests and whose exact behaviour you do not fully understand.

**Prompt:**

```text
I am about to refactor {{legacy_code_path}}. It has no tests and I do not want to change its behaviour.

Write characterization tests that capture what the code does today, including behaviour that looks like a bug:
1. Identify the inputs and outputs of the code (return values, database writes, files, emails, echoed output).
2. Write tests that call it with a representative range of inputs and assert the CURRENT outputs exactly.
3. Where behaviour looks wrong, keep the assertion matching current behaviour and add a comment "Characterization: possibly a bug, see {{ticket_id}}".
4. Run the tests until they pass against the unchanged code.

Do not modify the legacy code in this step.
```

**Tips and variations:**

- For output-heavy legacy PHP (echo and HTML), capture output with output buffering and compare against stored snapshots.
- Once the refactor is done, revisit the "possibly a bug" comments with the client or product owner.

## Find gaps in an existing test suite

**When to use:** When you have tests but suspect important behaviour is untested.

**Prompt:**

```text
Review the tests for {{feature_or_directory}} against the code they test.

1. List the behaviours the code implements (from reading the code, not the tests).
2. Map each behaviour to the test that covers it, or "none".
3. Identify tests that run code without meaningful assertions, assert implementation details, or would still pass if the feature broke.
4. Propose the 5 highest-value missing tests, with a one-line reason each.

Output as a table, then the list. Do not write the tests yet.
```

**Tips and variations:**

- If you have a coverage report, paste the summary for uncovered files; the assistant can then focus on risky uncovered branches.
- Ask "which existing test would fail if I deleted line N?" for specific critical lines.

## End-to-end test for a critical user flow

**When to use:** When a flow such as checkout, sign-up or booking must never break and deserves a browser-level test.

**Prompt:**

```text
Write a Playwright end-to-end test for this flow: {{user_flow}}

Environment: the app runs at {{base_url}} with {{test_data_setup}}.

Requirements:
- Use role- and label-based locators (getByRole, getByLabel), not CSS classes.
- Rely on Playwright's auto-waiting and web-first assertions; no fixed timeouts.
- Set up data through an API or seeding step, not by clicking through unrelated screens.
- Assert the outcome the business cares about (order confirmation, email queued, record visible in admin), not just URL changes.
- Keep it independent so it can run in parallel with other tests.

Also list what this test deliberately does not cover so we do not mistake it for full coverage.
```

**Tips and variations:**

- Never point end-to-end tests at production payment gateways; use the gateway's sandbox or test mode.
- One reliable E2E test per critical flow beats many brittle ones.

## Test code that calls external APIs

**When to use:** When code calls a payment gateway, courier, SMS provider or other HTTP API and tests must not hit the real service.

**Prompt:**

```text
{{code_path}} calls the {{external_service}} API. Write tests that do not make real HTTP requests.

Use the faking tool that fits our stack: {{faking_tool}} (for example Laravel's Http::fake, Guzzle MockHandler, MSW, or nock).

Cover:
- Successful response (use a realistic payload based on the provider's documented response format)
- Validation or business errors from the provider (4xx with their error body)
- Server errors and timeouts (5xx, connection exception)
- Retries and idempotency, if the code retries
- That we send the correct request: URL, method, headers (without real credentials), and body

Also make the test suite fail if any unfaked request is attempted, if the tool supports it.
```

**Tips and variations:**

- Laravel's HTTP client supports `Http::preventStrayRequests()` to make any unfaked request fail.
- Store sample provider payloads as fixture files so they are easy to update when the API changes.
