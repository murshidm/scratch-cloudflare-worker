import { test } from 'node:test';
import assert from 'node:assert';
import worker from '../src/index.js';

// Expected values are written out here, not imported, so a change to the source can't silently pass.
const EXPECTED_SECURITY_HEADERS = {
  'content-security-policy': "default-src 'none'; frame-ancestors 'none'",
  'strict-transport-security': 'max-age=31536000; includeSubDomains',
  'x-content-type-options': 'nosniff',
  'referrer-policy': 'no-referrer',
};

function assertSecurityHeaders(res) {
  for (const [name, value] of Object.entries(EXPECTED_SECURITY_HEADERS)) {
    assert.strictEqual(res.headers.get(name), value, `${name} header`);
  }
}

test('/ returns greeting', async () => {
  const res = await worker.fetch(new Request('http://localhost/'));
  assert.strictEqual(res.status, 200);
  assert.strictEqual(await res.text(), 'Hello from scratch Cloudflare Worker!');
});

test('/ sets security headers', async () => {
  const res = await worker.fetch(new Request('http://localhost/'));
  assertSecurityHeaders(res);
  assert.match(res.headers.get('content-type'), /^text\/plain/);
});

test('/health returns ok', async () => {
  const res = await worker.fetch(new Request('http://localhost/health'));
  assert.strictEqual(res.status, 200);
  assert.deepStrictEqual(await res.json(), { status: 'ok' });
});

test('/health sets security headers', async () => {
  const res = await worker.fetch(new Request('http://localhost/health'));
  assertSecurityHeaders(res);
  assert.match(res.headers.get('content-type'), /^application\/json/);
});

test('unknown path returns 404', async () => {
  const res = await worker.fetch(new Request('http://localhost/nope'));
  assert.strictEqual(res.status, 404);
  assert.strictEqual(await res.text(), 'Not found');
});

test('unknown path 404 sets security headers', async () => {
  const res = await worker.fetch(new Request('http://localhost/nope'));
  assertSecurityHeaders(res);
});
