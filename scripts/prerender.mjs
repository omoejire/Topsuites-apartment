// Last step of `npm run build`. For every route, takes the built dist/index.html,
// swaps in that route's title/description/canonical/OG tags, renders the page
// content into <div id="root">, and writes dist/index.html or dist/<route>/index.html.
// CloudFront rewrites /<route> to /<route>/index.html (infra/cloudfront-canonical-redirect.js).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const { render, applyRouteMetaToHtml, buildStructuredData, buildLlmsTxt, ROUTES, HOME } = await import(
  pathToFileURL(path.join(root, 'dist-ssr', 'entry-server.js')).href
);

const ROOT_DIV = '<div id="root"></div>';
const LD_JSON = /\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/g;
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
if (!template.includes(ROOT_DIV)) {
  throw new Error(`[prerender] ${ROOT_DIV} not found in dist/index.html (run the full "npm run build")`);
}

for (const route of ROUTES) {
  const head = route === HOME ? template : applyRouteMetaToHtml(template, route);
  // Per-route JSON-LD replaces any static block from index.html ("<" escaped so it can't close the script).
  const jsonLd = JSON.stringify(buildStructuredData(route)).replace(/</g, '\\u003c');
  const html = head
    .replace(LD_JSON, '')
    .replace('</head>', () => `<script type="application/ld+json">${jsonLd}</script>\n  </head>`)
    .replace(ROOT_DIV, () => `<div id="root">${render(route)}</div>`);
  const dir = route === HOME ? dist : path.join(dist, route.slice(1));
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html);
  console.log(`[prerender] ${route.padEnd(12)} -> ${path.relative(root, path.join(dir, 'index.html'))} (${html.length} bytes)`);
}

// /llms.txt: plain-text summary for AI assistants, built from the same data as the pages.
fs.writeFileSync(path.join(dist, 'llms.txt'), buildLlmsTxt());
console.log('[prerender] llms.txt     -> dist/llms.txt');
