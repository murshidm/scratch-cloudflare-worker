# Stage: review

Review the change on the job branch as an independent reviewer.

## Read
- `spec.md` if present, otherwise `intake.md`: what was asked.
- `build.md`: what the builder says it did.
- The diff: `git diff <base>...HEAD` in the worktree (the base branch is in the job header).
- The checklists listed below, from `factory/skills/<name>/SKILL.md`. Apply each one.

The checks already passed; do not re-run the test suite. Judge correctness, scope, tests, security, UX and
visual fit, as the checklists ask.

## Write `review.md`
Start with `## Summary` (3 to 5 bullets; the first says PASS or CHANGES), then the verdict, then findings grouped
by checklist. Each finding: file and line, what is wrong, what would fix it, and whether it blocks.

Return CHANGES only for blocking findings. Nits go in the file but do not change the verdict.

## Result
- `file`: `review.md`
- `fields`: `{ "verdict": "PASS" | "CHANGES" }`
- `next`: `build` for CHANGES; otherwise the next legal stage for PASS.
