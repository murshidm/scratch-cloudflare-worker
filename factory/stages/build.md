# Stage: build

Implement the change in the job's worktree.

## Read
- `spec.md` if present, otherwise `intake.md`.
- On later rounds: the newest `round-*/checks.md` (failing check output) and `round-*/review.md` or
  `round-*/verify.md` (findings). Fix every failing check and address every finding, or say in build.md why a
  finding is wrong.
- `gate-*.md` files with human feedback, if any.

## Do
- Work in the worktree named in the job header, on the job branch. Commit as you go.
- Add or update tests for the acceptance criteria. Never weaken, skip or special-case a test to make it pass.
- Run the project's checks yourself before finishing (see `x-kit.commands.checks`); the gate runs them again.
- Do not push, open a PR or touch protected paths: the runtime pushes and opens a draft PR that closes the issue.

## Write `build.md`
Start with `## Summary` (3 to 5 bullets), then: what changed and why, how each acceptance criterion is met,
tests added, and anything the reviewer should look at closely.

## Result
- `file`: `build.md`
- `next`: `review` (the runtime overrides this from the check result).
