---
name: review-code
description: Code review checklist: correctness, scope, tests and maintainability of a change against its spec.
---

# Code review

- **Does it do what was asked?** Every acceptance criterion in spec.md (or the ask in intake.md) is met. Nothing
  outside the ask was changed without a reason in build.md.
- **Correctness:** edge cases (empty, zero, null, very large, concurrent), error paths, off-by-one, time zones,
  encoding. Errors are handled or surfaced, never swallowed.
- **Tests:** new behaviour has tests that would fail without the change. No test was deleted, skipped, weakened
  or special-cased to pass. Fixtures are realistic.
- **Readability:** names say what things are; no dead code, commented-out code or debug output; comments explain
  why, not what.
- **Fit:** follows the patterns already in the codebase (AGENTS.md or CLAUDE.md); no new dependency without a
  reason; no duplicated helper that already exists.
- **Safety:** no secrets, tokens or personal data in code, logs or fixtures. Inputs from users are validated.
- **Protected paths:** nothing under factory/ or .github/workflows/ changed.
