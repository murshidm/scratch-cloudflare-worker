# scratch-cloudflare-worker

A minimal Cloudflare Worker. Configuration is in `cloudflare.config.ts`; build and deploy use the `cf` CLI with Vite
and `@cloudflare/vite-plugin`. Wrangler is not used: do not add it or a wrangler config file.

- `src/index.js` is the Worker's fetch handler. `/` returns text, `/health` returns `{"status":"ok"}`,
  `/version` returns `{"version":"<package.json version>"}`, other paths 404.
  Methods other than GET and HEAD get 405 with `Allow: GET, HEAD` on any path; HEAD returns no body.
- Tests use `node:test` in `test/`; they import the handler and call `fetch` directly. Add a test for every route.
- `npm test` runs the tests, `npx cf deploy --dry-run` builds without uploading.
- Never commit credentials. Deploys run only in GitHub Actions through the `preview` and `production` Environments.
