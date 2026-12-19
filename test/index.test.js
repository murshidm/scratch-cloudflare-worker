import { test } from 'node:test';
import assert from 'node:assert';
import worker from '../src/index.js';

test('/ returns greeting', async () => {
  const res = await worker.fetch(new Request('http://localhost/'));
  assert.strictEqual(res.status, 200);
  assert.strictEqual(await res.text(), 'Hello from scratch Cloudflare Worker!');
});

test('/health returns ok', async () => {
  const res = await worker.fetch(new Request('http://localhost/health'));
  assert.strictEqual(res.status, 200);
  assert.deepStrictEqual(await res.json(), { status: 'ok' });
});

test('unknown path returns 404', async () => {
  const res = await worker.fetch(new Request('http://localhost/nope'));
  assert.strictEqual(res.status, 404);
});
