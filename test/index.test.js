import { test } from 'node:test';
import assert from 'node:assert';
import { readFileSync } from 'node:fs';
import worker from '../src/index.js';

// Read package.json from disk rather than reusing the source's import, so the test checks the real file.
const PACKAGE_VERSION = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8')).version;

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

test('/version returns the package.json version', async () => {
  const res = await worker.fetch(new Request('http://localhost/version'));
  assert.strictEqual(res.status, 200);
  assert.match(PACKAGE_VERSION, /^\d+\.\d+\.\d+/);
  assert.deepStrictEqual(await res.json(), { version: PACKAGE_VERSION });
});

test('/version sets security headers', async () => {
  const res = await worker.fetch(new Request('http://localhost/version'));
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

const ROUTES = ['/', '/health', '/version'];
const DISALLOWED_METHODS = ['POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'];

for (const method of DISALLOWED_METHODS) {
  for (const path of [...ROUTES, '/nope']) {
    test(`${method} ${path} returns 405 with Allow and security headers`, async () => {
      const res = await worker.fetch(new Request(`http://localhost${path}`, { method }));
      assert.strictEqual(res.status, 405);
      assert.strictEqual(res.headers.get('allow'), 'GET, HEAD');
      assert.strictEqual(await res.text(), 'Method Not Allowed');
      assertSecurityHeaders(res);
    });
  }
}

for (const path of ROUTES) {
  test(`GET ${path} still returns 200`, async () => {
    const res = await worker.fetch(new Request(`http://localhost${path}`, { method: 'GET' }));
    assert.strictEqual(res.status, 200);
    assert.strictEqual(res.headers.get('allow'), null);
  });

  test(`HEAD ${path} returns 200 with headers and no body`, async () => {
    const get = await worker.fetch(new Request(`http://localhost${path}`));
    const res = await worker.fetch(new Request(`http://localhost${path}`, { method: 'HEAD' }));
    assert.strictEqual(res.status, 200);
    assert.strictEqual(res.body, null);
    assert.strictEqual(await res.text(), '');
    assert.strictEqual(res.headers.get('content-type'), get.headers.get('content-type'));
    assertSecurityHeaders(res);
  });
}

test('HEAD unknown path returns 404 with no body', async () => {
  const res = await worker.fetch(new Request('http://localhost/nope', { method: 'HEAD' }));
  assert.strictEqual(res.status, 404);
  assert.strictEqual(res.body, null);
  assertSecurityHeaders(res);
});
