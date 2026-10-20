// Unit tests for the CloudFront Function. Run: node --test infra/cloudfront-canonical-redirect.test.mjs
// The function file has no exports (CloudFront Functions do not support modules),
// so it is evaluated in a sandbox and its `handler` is pulled out.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const here = new URL('.', import.meta.url);
const source = readFileSync(new URL('cloudfront-canonical-redirect.js', here), 'utf8');
const handler = vm.runInNewContext(`${source}\n;handler`);

const event = (uri, host = 'www.topsuites.org', querystring = {}) => ({
  request: { uri, method: 'GET', headers: host ? { host: { value: host } } : {}, querystring },
});

const location = (res) => res.headers.location.value;

test('internally rewrites each known route to its index.html', () => {
  for (const route of ['/apartments', '/about', '/partners', '/contact', '/booking', '/nysc-accommodation-abeokuta']) {
    const res = handler(event(route));
    assert.equal(res.statusCode, undefined, route);
    assert.equal(res.uri, `${route}/index.html`, route);
  }
});

test('every non-home sitemap URL is rewritten', () => {
  const sitemap = readFileSync(new URL('../public/sitemap.xml', here), 'utf8');
  const paths = [...sitemap.matchAll(/<loc>https:\/\/www\.topsuites\.org(\/[^<]*)<\/loc>/g)].map((m) => m[1]);
  assert.equal(paths.length, 7);
  for (const path of paths.filter((p) => p !== '/')) {
    assert.equal(handler(event(path)).uri, `${path}/index.html`, path);
  }
});

test('home and assets pass through unchanged', () => {
  for (const uri of ['/', '/assets/index-abc123.js', '/logo.png', '/sitemap.xml', '/robots.txt', '/api/ayo']) {
    const res = handler(event(uri));
    assert.equal(res.statusCode, undefined, uri);
    assert.equal(res.uri, uri, uri);
  }
});

test('unknown paths pass through unchanged', () => {
  for (const uri of ['/nope', '/apartmentsx', '/about/team', '/nope/', '/Apartments']) {
    const res = handler(event(uri));
    assert.equal(res.statusCode, undefined, uri);
    assert.equal(res.uri, uri, uri);
  }
});

test('direct /<route>/index.html requests are served as-is', () => {
  assert.equal(handler(event('/about/index.html')).uri, '/about/index.html');
});

test('apex host 301s to www, keeping path and query', () => {
  const res = handler(event('/contact', 'topsuites.org', { a: { value: '1' }, b: { value: '' } }));
  assert.equal(res.statusCode, 301);
  assert.equal(location(res), 'https://www.topsuites.org/contact?a=1&b');
});

test('host is matched case-insensitively and a missing host redirects', () => {
  assert.equal(handler(event('/', 'WWW.TopSuites.org')).uri, '/');
  assert.equal(location(handler(event('/', null))), 'https://www.topsuites.org/');
});

test('/index.html 301s to /', () => {
  const res = handler(event('/index.html'));
  assert.equal(res.statusCode, 301);
  assert.equal(location(res), 'https://www.topsuites.org/');
  assert.equal(location(handler(event('/index.html', 'topsuites.org'))), 'https://www.topsuites.org/');
});

test('trailing slash on a known route 301s to the canonical URL', () => {
  const res = handler(event('/about/', 'www.topsuites.org', { utm: { value: 'x' } }));
  assert.equal(res.statusCode, 301);
  assert.equal(location(res), 'https://www.topsuites.org/about?utm=x');
});

test('multi-value query strings are preserved', () => {
  const qs = { tag: { value: 'a', multiValue: [{ value: 'a' }, { value: 'b' }] } };
  assert.equal(location(handler(event('/', 'topsuites.org', qs))), 'https://www.topsuites.org/?tag=a&tag=b');
});
