import pkg from '../package.json' with { type: 'json' };

// Vite inlines the JSON import at build time, so the Worker never reads the filesystem at runtime.
const VERSION = pkg.version;

export const SECURITY_HEADERS = Object.freeze({
  'Content-Security-Policy': "default-src 'none'; frame-ancestors 'none'",
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'no-referrer',
});

function route(request) {
  const { pathname } = new URL(request.url);
  if (pathname === '/') {
    return new Response('Hello from scratch Cloudflare Worker!');
  }
  if (pathname === '/health') {
    return Response.json({ status: 'ok' });
  }
  if (pathname === '/version') {
    return Response.json({ version: VERSION });
  }
  return new Response('Not found', { status: 404 });
}

// Every response leaves through here, so no route can miss the security headers.
function withSecurityHeaders(response) {
  const secured = new Response(response.body, response);
  for (const [name, value] of Object.entries(SECURITY_HEADERS)) {
    secured.headers.set(name, value);
  }
  return secured;
}

export default {
  async fetch(request) {
    return withSecurityHeaders(await route(request));
  },
};
