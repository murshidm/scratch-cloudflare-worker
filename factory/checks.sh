#!/usr/bin/env bash
# Checks for a Cloudflare Workers project that uses the cf CLI (cloudflare.config.ts). The factory runs this from
# the main checkout's copy, with the job's worktree as the working directory. Exit 0 when everything passes.
set -euo pipefail

npm ci --no-audit --no-fund

# Binding types come from cloudflare.config.ts. cf writes them under .cloudflare/ (usually git-ignored), so
# regenerate them before typechecking; if the project commits them elsewhere, fail on a stale copy.
npx cf workers types >/dev/null
if [ -n "$(git status --porcelain -- '*.d.ts')" ]; then
  echo "FAIL: generated binding types are out of date; run 'npx cf workers types' and commit them." >&2
  git --no-pager diff --stat -- '*.d.ts' >&2 || true
  exit 1
fi

if [ -f tsconfig.json ]; then npx tsc --noEmit; fi

if grep -q '"test"[[:space:]]*:' package.json; then npm test; fi

# Build and run Cloudflare's upload checks without uploading. Needs no credentials.
npx cf deploy --dry-run
