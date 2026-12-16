# Database

Prompts for MySQL, MariaDB and PostgreSQL work: reading EXPLAIN output, optimising queries, reviewing and designing schemas, and changing production data safely. Always tell the assistant the exact engine and version; optimiser behaviour and features differ between them.

## Index recommendations from EXPLAIN output

**When to use:** When you have a slow query and its EXPLAIN output and want to know which index (if any) would help.

**Prompt:**

```text
Database: {{database_engine_and_version}}

Slow query:
{{sql_query}}

EXPLAIN output (use EXPLAIN ANALYZE if available):
{{explain_output}}

Table definitions (SHOW CREATE TABLE or equivalent) and approximate row counts:
{{table_definitions}}

1. Explain the plan in plain language: access type per table, rows examined versus returned, filesort or temporary tables, join order.
2. Identify the main cost.
3. Recommend indexes, with the column order justified (equality columns first, then range or sort columns; covering columns if worthwhile). Show the CREATE INDEX statement.
4. Say whether an existing index could be extended instead of adding a new one, and flag any existing indexes that look redundant.
5. Note the write and storage cost of the new index, and whether adding it locks the table on this engine and version.
6. If the query itself should change instead (functions on indexed columns, leading wildcards, OR conditions, SELECT *), show the rewrite.
```

**Tips and variations:**

- EXPLAIN ANALYZE runs the query; do not run it against production for writes or very heavy queries.
- Always re-run EXPLAIN after adding the index to confirm the optimiser uses it.

**Good output looks like:**

- Column order in each recommended index is explained, not just listed.
- It checks existing indexes before adding new ones.

## Optimise a slow query

**When to use:** When a specific query or ORM call is slow and you want it faster without changing its results.

**Prompt:**

```text
This query takes {{current_duration}} and runs {{frequency}}:

{{sql_or_orm_code}}

Database: {{database_engine_and_version}}. Tables and sizes: {{tables_and_sizes}}.

1. Explain why it is slow, based on the query shape and (if provided) the plan.
2. Propose rewrites, for example: replacing correlated subqueries with joins or the reverse, keyset pagination instead of large offsets, aggregating before joining, avoiding functions on indexed columns, splitting one complex query into two simple ones.
3. For each rewrite, prove it returns the same results: explain any differences in NULL handling, duplicates or ordering.
4. Show the ORM version too if the original was ORM code.
5. Suggest a way to compare old and new on a copy of production data.
```

**Tips and variations:**

- Large OFFSET pagination gets slower the further you page; keyset (cursor) pagination is the usual fix.
- If results must be identical, ask for a test query that diffs the two result sets.

## Review a database schema

**When to use:** Before launching a new app, or when inheriting a database and wanting to know its weak spots.

**Prompt:**

```text
Review this database schema for a {{app_description}}:

{{schema}}

Check:
- Primary keys on every table; sensible key types
- Foreign keys present and enforced, with deliberate on-delete behaviour
- Indexes for foreign keys and common filters; duplicate or unused indexes
- Data types: money (no floats), dates and time zones, enums versus lookup tables, string lengths, booleans
- Nullability that matches business rules
- Unique constraints for natural keys (emails per tenant, order numbers, slugs)
- Normalisation problems that cause inconsistent data, and denormalisation that is justified for performance
- Character set and collation (for MySQL, utf8mb4 for full Unicode, including emoji)
- Soft deletes interacting with unique constraints
- Audit columns (created, updated, by whom) where the business needs history

Output findings by severity with the fix (migration or ALTER statement) for each.
```

**Tips and variations:**

- Add expected data volumes and the heaviest queries; schema advice depends on access patterns.
- For multi-tenant schemas, ask specifically whether every tenant-owned table carries and indexes the tenant key.

## Design a schema from requirements

**When to use:** When starting a feature or app and you want a sound schema before writing migrations.

**Prompt:**

```text
Design a relational schema for: {{feature_requirements}}

Database: {{database_engine}}. Expected scale: {{scale}}.

1. List the entities and relationships (one-to-many, many-to-many, polymorphic) with a one-line justification each.
2. Give each table's columns with types, nullability, defaults, keys and indexes.
3. Explain how the schema supports these key queries: {{key_queries}}
4. Point out decisions with trade-offs (for example storing a computed total versus calculating it, history tables versus soft deletes, JSON columns versus separate tables) and recommend one.
5. Provide the migration code for {{migration_tool}}.

Prefer boring, well-understood designs. Avoid JSON columns for data that will be filtered or joined on.
```

**Tips and variations:**

- Listing the key queries up front is what turns a generic schema into a good one.
- Ask for an entity-relationship diagram in Mermaid syntax to drop into your documentation.

## Write a safe one-off SQL update

**When to use:** When you must change production data directly with SQL and want to avoid the classic "forgot the WHERE clause" disaster.

**Prompt:**

```text
I need to {{data_change}} in production. Database: {{database_engine_and_version}}.

Write the change as a safe procedure:
1. A SELECT that returns exactly the rows that will change, with the columns that will change, and a COUNT.
2. A backup step for those rows (a backup table created from the same SELECT, or an export command).
3. The UPDATE or DELETE inside a transaction, with the same WHERE clause as the SELECT, followed by a check query and instructions to COMMIT only if the affected row count matches.
4. A rollback statement that restores from the backup table.
5. Notes on locking: how long it might hold locks on a table of {{row_count}} rows, and whether to batch it.

Point out anything in the WHERE clause that could match more rows than intended (NULLs, collation case-insensitivity, trailing spaces).
```

**Tips and variations:**

- MyISAM tables do not support transactions; ask the assistant to check the engine first on older MySQL databases.
- For large changes, batch by primary key ranges to keep locks short.

## Diagnose deadlocks and lock waits

**When to use:** When logs show deadlock errors or lock wait timeouts, usually under load.

**Prompt:**

```text
We are seeing {{lock_error}} under load. Database: {{database_engine_and_version}}.

Deadlock or lock information (for MySQL, the LATEST DETECTED DEADLOCK section of SHOW ENGINE INNODB STATUS; for PostgreSQL, the server log entry):
{{lock_details}}

Code paths involved (as far as we know): {{code_paths}}

1. Explain what each transaction was doing and which locks they held and waited for.
2. Identify the application code that issues these statements.
3. Propose fixes: consistent lock ordering, shorter transactions, moving slow work (API calls, emails) out of transactions, better indexes so fewer rows are locked, or retrying on deadlock where appropriate.
4. Explain how to verify the fix under concurrent load.
```

**Tips and variations:**

- Missing indexes cause many deadlocks: an UPDATE without a good index locks far more rows than it needs to.
- Retrying deadlocked transactions is reasonable, but only when the transaction is safe to repeat.

## Character set and collation audit

**When to use:** When you see garbled text, emoji turning into question marks, or "illegal mix of collations" errors in MySQL or MariaDB.

**Prompt:**

```text
Audit character sets and collations in our {{database_engine_and_version}} database.

Here is the output of queries listing the database, table and column character sets and collations, and the connection settings from our application config:
{{charset_info}}

1. Identify tables and columns not using utf8mb4, and mixed collations that can cause comparison errors or prevent index use in joins.
2. Explain any text that may already be double-encoded, and how to detect it before converting.
3. Give a conversion plan: order of operations, ALTER statements, index length limits to check, and how to test on a copy first.
4. Recommend one collation for the whole database and explain the trade-offs for our languages: {{languages}}.

If you need more data, give me the exact read-only queries to run.
```

**Tips and variations:**

- Back up before converting; double-encoded data needs special handling and a plain ALTER can make it worse.
- Mention languages you store (for example English and Urdu) so the collation advice fits.

## Plan backups and test a restore

**When to use:** When setting up or reviewing backups for a client database, especially on VPS or shared hosting.

**Prompt:**

```text
Plan backups for a {{database_engine_and_version}} database of about {{database_size}}, hosted on {{hosting}}. Acceptable data loss: {{rpo}}. Acceptable restore time: {{rto}}.

1. Recommend a backup method and schedule that meets those targets (logical dumps, physical backups, binary logs or WAL for point-in-time recovery, host snapshots), with trade-offs.
2. Give the exact commands or scripts, with credentials read from a protected option file or environment, never written in the script.
3. Retention and rotation (for example daily for 7 days, weekly for 4 weeks, monthly for 6 months), and off-site storage.
4. Encryption of backups at rest and in transit.
5. A restore test procedure I can run monthly on a separate server, with a checklist to confirm the restore is complete.
6. Monitoring: how we find out when a backup silently fails.
```

**Tips and variations:**

- A backup that has never been restored is a hope, not a backup; insist on step 5.
- For shared hosting, ask what can be automated with cron jobs and what depends on the host's own backup tools.

## Write and verify a reporting query

**When to use:** When a client asks for a report (sales by month, top customers, stock movement) and the numbers must be right.

**Prompt:**

```text
Write a SQL query for this report: {{report_description}}

Schema of the relevant tables:
{{schema}}

Business rules: {{business_rules}} (for example which order statuses count as sales, how refunds are treated, which time zone defines a day)

1. Write the query with clear CTEs or subqueries and comments for each business rule.
2. Explain how it handles: NULLs, refunds and cancellations, time zone boundaries, duplicates from joins (fan-out), and periods with no data (should they show as zero?).
3. Give two or three sanity-check queries that should reconcile with the report (for example totals that must match the orders table).
4. Note the indexes the query depends on at our data volume.
```

**Tips and variations:**

- Join fan-out (summing order totals after joining order items) is the most common reason report totals are wrong.
- Agree the time zone with the client; "sales on 1 March" means different rows in UTC and in Pakistan Standard Time.
