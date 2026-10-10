// Last step of `npm run build`. For every route, takes the built dist/index.html,
// swaps in that route's title/description/canonical/OG tags, renders the page
// content into <div id="root">, and writes dist/index.html or dist/<route>/index.html.
// CloudFront rewrites /<route> to /<route>/index.html (infra/cloudfront-canonical-redirect.js).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const { render, applyRouteMetaToHtml, ROUTES, HOME } = await import(
  pathToFileURL(path.join(root, 'dist-ssr', 'entry-server.js')).href
);

const ROOT_DIV = '<div id="root"></div>';
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
if (!template.includes(ROOT_DIV)) {
  throw new Error(`[prerender] ${ROOT_DIV} not found in dist/index.html (run the full "npm run build")`);
}

for (const route of ROUTES) {
  const head = route === HOME ? template : applyRouteMetaToHtml(template, route);
  const html = head.replace(ROOT_DIV, () => `<div id="root">${render(route)}</div>`);
  const dir = route === HOME ? dist : path.join(dist, route.slice(1));
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html);
  console.log(`[prerender] ${route.padEnd(12)} -> ${path.relative(root, path.join(dir, 'index.html'))} (${html.length} bytes)`);
}
