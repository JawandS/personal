import test from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';
import { serve } from './server.mjs';
import { createServer } from 'node:http';

test('Shoreline serves a lightweight page and redirects old links', async t => {
  const server = createServer(serve).listen(0, '127.0.0.1');
  t.after(() => server.close());
  await once(server, 'listening');
  const root = 'http://127.0.0.1:' + server.address().port;
  const page = await fetch(root);
  const html = await page.text();
  assert.match(html, /B\.S\. in Computer Science and Economics/);
  assert.match(html, /Forward Deployed Engineer at Palantir/);
  assert.doesNotMatch(html, /<script|mailto:|tel:|@gmail|government/i);
  assert.ok(Buffer.byteLength(html) < 12000);
  for (const [, path] of html.matchAll(/url\((\/[^)]+)\)/g)) {
    const asset = await fetch(root + path);
    assert.equal(asset.status, 200);
    assert.match(asset.headers.get('cache-control'), /immutable/);
  }
  for (const path of ['about','projects','research','experience','contact']) {
    const response = await fetch(root + '/' + path, { redirect: 'manual' });
    assert.equal(response.status, 301);
    const id = response.headers.get('location').split('#')[1];
    assert.ok(html.includes('id="' + id + '"'));
  }
  assert.equal((await fetch(root + '/docs/resume.tex')).status, 404);
});
