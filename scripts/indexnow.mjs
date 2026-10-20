// Notifies IndexNow (Bing, Yandex, Seznam, Naver...) that every URL in the sitemap changed.
// Run AFTER uploading dist/ to S3 and invalidating CloudFront:  npm run indexnow
// The key file public/<KEY>.txt must already be live at https://www.topsuites.org/<KEY>.txt.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const KEY = '7f3c9a1e5b2d48c6a0e4f19b2c7d5a83';
const HOST = 'www.topsuites.org';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const sitemap = fs.readFileSync(path.join(root, 'public', 'sitemap.xml'), 'utf8');
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (!urlList.length) throw new Error('[indexnow] no URLs found in public/sitemap.xml');

const keyLocation = `https://${HOST}/${KEY}.txt`;
const live = await fetch(keyLocation).then((r) => (r.ok ? r.text() : '')).catch(() => '');
if (live.trim() !== KEY) {
  throw new Error(`[indexnow] ${keyLocation} is not live yet. Upload dist/ (including ${KEY}.txt) first.`);
}

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation, urlList }),
});
// 200 = accepted, 202 = accepted (key pending verification).
console.log(`[indexnow] HTTP ${res.status} for ${urlList.length} URLs:\n  ${urlList.join('\n  ')}`);
if (res.status >= 400) process.exitCode = 1;
