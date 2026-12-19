#!/usr/bin/env bash
# Quick checks against a deployed URL. Usage: factory/smoke.sh <url>
# Exit 0 on success. Extend with this app's key pages and API calls.
set -euo pipefail
url="${1:?usage: smoke.sh <url>}"
url="${url%/}"

curl -fsS --max-time 20 -o /dev/null "$url/"
echo "PASS $url/"
curl -fsS --max-time 20 -o /dev/null "$url/health"
echo "PASS $url/health"
