# Stage: verify

Check the deployed preview against the spec.

## Read
- `preview.md`: the preview URL and the workflow run.
- `spec.md` if present, otherwise `intake.md`: the acceptance criteria and the verification plan.

## Do
- Exercise the preview with read-only requests (`curl`), following the verification plan.
- The runtime runs the smoke command after your turn; you do not need to repeat it.

## Write `verify.md`
Start with `## Summary` (3 to 5 bullets; the first says VERIFIED or DEFECT), then what you checked, how, and
what you saw.

## Result
- `file`: `verify.md`
- `fields`: `{ "verdict": "VERIFIED" | "DEFECT" }`
- `gate`: `merge_signoff` when risk is high, or surfaces include security or data. Otherwise null.
- `next`: `build` for a defect, otherwise `merge`.
