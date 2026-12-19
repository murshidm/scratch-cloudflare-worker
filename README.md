# scratch-cloudflare-worker

Minimal Cloudflare Worker used to validate the Factory Kit. Temporary test project.

- `/` returns `Hello from scratch Cloudflare Worker!`
- `/health` returns `{"status":"ok"}`

## Local development
```bash
npm install
npm run dev        # wrangler dev, http://localhost:8787
```

## Test and build
```bash
npm test           # node:test, no extra dependencies
npm run build      # wrangler deploy --dry-run (bundles to dist/)
```

## Deploy
```bash
npx wrangler login   # or set CLOUDFLARE_API_TOKEN / CLOUDFLARE_ACCOUNT_ID
npm run deploy
curl https://scratch-cloudflare-worker.<subdomain>.workers.dev/
curl https://scratch-cloudflare-worker.<subdomain>.workers.dev/health
```

CI deploy (`.github/workflows/deploy.yml`, manual trigger) needs the GitHub Actions secrets
`CLOUDFLARE_API_TOKEN` (Workers Scripts:Edit only) and `CLOUDFLARE_ACCOUNT_ID`.
Never commit credentials; `.env` and `.dev.vars` are git-ignored.

## Cleanup
```bash
npm run cleanup      # wrangler delete --name scratch-cloudflare-worker
npx wrangler deployments list --name scratch-cloudflare-worker   # should report the Worker is gone
```
