# Decisions

| Date | Decision | Why |
| --- | --- | --- |
| 2026-12-19 | Cloudflare preview option: `previews` (`cf previews deploy --preview-name fk-<branch>`) | A named preview per job branch, separate from production versions; the operator's preferred option. Preview URLs on workers.dev are public, which is fine for this scratch Worker. |
