---
name: review-migrations
description: Data change review checklist: schema migrations, storage formats and rollbacks.
---

# Data and migration review

- Migrations are additive, or come with a written rollback in spec.md.
- Migrations run before the code that needs them is deployed, and old code still works against the new schema.
- Large tables: no long locks or full rewrites without a plan; backfills are batched.
- Changes to stored formats (cache keys, object layouts, serialized JSON) read old data correctly.
- Indexes exist for new query patterns; no unbounded queries.
