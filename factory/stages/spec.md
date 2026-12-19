# Stage: spec

Write the spec for this job so the build has a clear target and the review has something to check against.

## Read
- `intake.md` in the job folder: the decision, risk, surfaces and rescoped ask.
- `gate-spec_signoff-*.md`, if present: a human's feedback on your last spec. Address every point.
- The code the change will touch.

## Write `spec.md`
Start with `## Summary` (3 to 5 bullets), then:
- **Acceptance criteria**: numbered, each one testable.
- **Files likely touched**, and why.
- **Design**: only the decisions a reviewer would otherwise question.
- **Verification plan**: the tests you will add or change, and anything to check by hand on a preview.
- **Out of scope**.

## Result
- `file`: `spec.md`
- `gate`: `spec_signoff` when the spec changes a database schema, a public API or an auth flow, otherwise null.
- `next`: `build` when the spec is ready.
