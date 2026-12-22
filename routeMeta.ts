import { AppRoute } from './types';

// Per-route SEO metadata. Used in two places:
// - vite.config.ts: at build time, to write dist/<route>/index.html with these tags baked in
// - App.tsx: in the browser, to update the tags when the visitor navigates
// Only facts already published on the site belong here (no invented reviews, ratings or prices).

export const SITE_ORIGIN = 'https://www.topsuites.org';

export interface RouteMeta {
  title: string;
  description: string;
  ogTitle: string;
  ogDescription: string;
  ogType: 'website' | 'article';
}

const page = (title: string, description: string, ogType: RouteMeta['ogType'] = 'website'): RouteMeta => ({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogType,
});

export const ROUTE_META: Record<AppRoute, RouteMeta> = {
  // Titles: 60 characters or fewer, main keyword first. Descriptions: 160 or fewer (Bing's limit).
  // The build writes the home page's tags into index.html too, so this file is the only place to edit them.
  [AppRoute.HOME]: page(
    'NYSC Corper Accommodation in Abeokuta | TopSuites Apartments',
    'Private, furnished apartments for NYSC corpers in Abeokuta, with gated 24/7 security, solar backup and borehole water in Oluwo Onikolobo. 10-month tenancies.'
  ),
  [AppRoute.APARTMENTS]: page(
    'Corper Apartments & Prices in Abeokuta | TopSuites',
    'Studio, Deluxe & Deluxe Double suites in Oluwo Onikolobo, Abeokuta. 10-month tenancies from ₦365,000, with kitchenette, bathroom and solar backup.'
  ),
  [AppRoute.ABOUT]: page(
    'About TopSuites | Corper Housing in Abeokuta South',
    'TopSuites offers private apartments for NYSC Youth Corpers and young professionals in Abeokuta, with gated 24/7 security and solar power.'
  ),
  [AppRoute.PARTNERS]: page(
    'NYSC & Corporate Housing Partners | TopSuites Abeokuta',
    'TopSuites partners with University NYSC coordinators and Abeokuta businesses, offering secure corporate housing for junior professionals.'
  ),
  [AppRoute.CONTACT]: page(
    'Contact TopSuites | Corper Apartments in Oluwo, Abeokuta',
    'Contact TopSuites Apartments Abeokuta by WhatsApp, phone or email. Find us at 16 Irepolodun CDA, Oluwo, Onikolobo, Abeokuta, Ogun State 110104.'
  ),
  [AppRoute.BOOKING]: page(
    'Book a Viewing | Corper Apartments Abeokuta | TopSuites',
    'Book a tour of TopSuites in Oluwo Onikolobo, Abeokuta. Choose a Studio, Deluxe or Deluxe Double suite and send your details to the TopSuites management desk.'
  ),
  [AppRoute.NYSC_GUIDE]: page(
    'NYSC Accommodation in Abeokuta: Corper Housing Guide',
    'Where to stay as an NYSC corper in Abeokuta: housing options, areas, what to check before paying rent, and private furnished apartments at TopSuites.',
    'article'
  ),
};

export const canonicalUrl = (route: AppRoute): string =>
  route === AppRoute.HOME ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${route}`;

const ROUTES = Object.values(AppRoute) as AppRoute[];

/** Maps a location.pathname to a known route, or null if it is not one. */
export const routeFromPath = (pathname: string): AppRoute | null => {
  if (pathname === '/' || pathname === '/index.html') return AppRoute.HOME;
  const path = pathname.replace(/\/index\.html$/, '').replace(/\/+$/, '').toLowerCase();
  return ROUTES.find((r) => r !== AppRoute.HOME && r === path) ?? null;
};

/** Updates <title> and the SEO/social meta tags in the live document. */
export const applyRouteMetaToDocument = (route: AppRoute): void => {
  const meta = ROUTE_META[route];
  const url = canonicalUrl(route);
  document.title = meta.title;
  const set = (selector: string, attr: string, value: string) => {
    document.head.querySelector(selector)?.setAttribute(attr, value);
  };
  set('meta[name="description"]', 'content', meta.description);
  set('link[rel="canonical"]', 'href', url);
  set('meta[property="og:url"]', 'content', url);
  set('meta[property="og:type"]', 'content', meta.ogType);
  set('meta[property="og:title"]', 'content', meta.ogTitle);
  set('meta[property="og:description"]', 'content', meta.ogDescription);
  set('meta[name="twitter:title"]', 'content', meta.ogTitle);
  set('meta[name="twitter:description"]', 'content', meta.ogDescription);
};

const escapeAttr = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/** Build-time: returns the built index.html with this route's tags swapped in. Throws if a tag is missing. */
export const applyRouteMetaToHtml = (html: string, route: AppRoute): string => {
  const meta = ROUTE_META[route];
  const url = canonicalUrl(route);
  // Each pattern captures the text before and after the value being replaced.
  const replacements: Array<[RegExp, string]> = [
    [/(<title>)[^<]*(<\/title>)/, meta.title],
    [/(<meta name="description" content=")[^"]*(")/, meta.description],
    [/(<link rel="canonical" href=")[^"]*(")/, url],
    [/(<meta property="og:url" content=")[^"]*(")/, url],
    [/(<meta property="og:type" content=")[^"]*(")/, meta.ogType],
    [/(<meta property="og:title" content=")[^"]*(")/, meta.ogTitle],
    [/(<meta property="og:description" content=")[^"]*(")/, meta.ogDescription],
    [/(<meta name="twitter:title" content=")[^"]*(")/, meta.ogTitle],
    [/(<meta name="twitter:description" content=")[^"]*(")/, meta.ogDescription],
  ];
  return replacements.reduce((out, [pattern, value]) => {
    if (!pattern.test(out)) throw new Error(`[route-pages] ${route}: tag not found for ${pattern}`);
    return out.replace(pattern, (_m, open: string, close: string) => open + escapeAttr(value) + close);
  }, html);
};
