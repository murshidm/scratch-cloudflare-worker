---
name: review-cloudflare
description: Review checklist for Cloudflare Workers changes - bindings, compatibility settings, secrets, D1 migrations, KV consistency, request limits and routes.
---

# Cloudflare Workers review

- Every binding used in code exists in `wrangler.jsonc` (or `wrangler.toml`) for every environment, and the
  generated types (`worker-configuration.d.ts`) are current.
- `compatibility_date` and `compatibility_flags` were not changed without a reason in spec.md.
- No secrets in `vars`; secrets are read from the environment and documented (e.g. in `.dev.vars.example`).
- D1 migrations are additive or come with a written rollback; they run before the deploy that needs them.
- Code that reads KV right after writing it handles eventual consistency.
- No unbounded work per request; long jobs use Queues, Workflows or Durable Object alarms.
- Static assets and routes match the intended URLs; no accidental catch-all route.
