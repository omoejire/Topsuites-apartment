// Build-time entry for pre-rendering (see scripts/prerender.mjs).
// Renders each route to static HTML so crawlers that do not run JavaScript
// (Bing, AI search tools) still see the page content and links.
import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import { AppRoute } from './types';

export { applyRouteMetaToHtml } from './routeMeta';
export { buildStructuredData, buildLlmsTxt } from './structuredData';

export const ROUTES = Object.values(AppRoute) as AppRoute[];
export const HOME = AppRoute.HOME;

// Must match the tree index.tsx renders in the browser, so React can hydrate it.
export const render = (route: AppRoute): string =>
  renderToString(
    <React.StrictMode>
      <App initialRoute={route} />
    </React.StrictMode>
  );
