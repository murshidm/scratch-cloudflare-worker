# scratch-cloudflare-worker

Minimal Cloudflare Worker used to validate the Factory Kit. Temporary test project.

- `/` returns `Hello from scratch Cloudflare Worker!`
- `/health` returns `{"status":"ok"}`
- `/version` returns `{"version":"<package.json version>"}`
- Methods other than GET and HEAD return `405 Method Not Allowed` with `Allow: GET, HEAD`

## Local development
```bash
npm install
npm install --global cf   # Cloudflare CLI
npm run dev        # cf dev, http://localhost:5173
```

## Test and build
```bash
npm test           # node:test, no extra dependencies
npm run build      # cf build
```

## Deploy
```bash
cf login   # or set CLOUDFLARE_API_TOKEN / CLOUDFLARE_ACCOUNT_ID
npm run deploy
curl https://scratch-cloudflare-worker.<subdomain>.workers.dev/
curl https://scratch-cloudflare-worker.<subdomain>.workers.dev/health
```

CI deploy (`.github/workflows/deploy.yml`, manual trigger) needs the GitHub Actions secrets
`CLOUDFLARE_API_TOKEN` (Workers Scripts:Edit only; the workflow runs `cf deploy`) and `CLOUDFLARE_ACCOUNT_ID`.
Never commit credentials; `.env` and `.dev.vars` are git-ignored.

## Cleanup
```bash
npm run cleanup      # cf workers delete scratch-cloudflare-worker
cf workers deployments list --worker scratch-cloudflare-worker   # should report the Worker is gone
```

## Tooling
Vite + the Cloudflare Vite plugin (v2) for build and local dev, `cf` (Cloudflare CLI) for everything
Cloudflare. Configuration lives in `cloudflare.config.ts`.
