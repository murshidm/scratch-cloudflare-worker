---
name: review-security
description: Security review checklist: auth, input handling, secrets and data exposure.
---

# Security review

- **AuthN/AuthZ:** every new route or action checks who the caller is and whether they may do it; no check
  relies on client-side state alone.
- **Input:** all external input is validated; queries are parameterised; HTML output is escaped; file paths and
  URLs from users are constrained (no path traversal, no SSRF).
- **Secrets:** none in code, config, logs, error messages or fixtures; read from the environment and documented.
- **Data exposure:** responses return only the fields the caller needs; errors do not leak internals.
- **Dependencies:** new packages are maintained, pinned, and needed.
- **Headers and CORS:** CORS is no wider than needed; cookies are HttpOnly, Secure and SameSite where used.
