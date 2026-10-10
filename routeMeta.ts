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
}

const page = (title: string, description: string): RouteMeta => ({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
});

export const ROUTE_META: Record<AppRoute, RouteMeta> = {
  // Must match the tags hard-coded in index.html.
  [AppRoute.HOME]: {
    title: 'TopSuites | Premium NYSC Housing & Corper Lodge Abeokuta South',
    description:
      'NYSC accommodation and Corper lodge in Oluwo Onikolobo, Abeokuta South. Studio, Deluxe and Deluxe Double suites with 24/7 security, gated perimeter fencing, borehole water and hybrid solar/inverter power.',
    ogTitle: 'TopSuites | Secure NYSC Residency with Solar Power',
    ogDescription:
      'Purpose-built suites for NYSC Corpers and young professionals in Oluwo Onikolobo, Abeokuta. 24/7 security, gated perimeter, borehole water and hybrid solar power.',
  },
  [AppRoute.APARTMENTS]: page(
    'Suites & Prices | Studio, Deluxe & Deluxe Double | TopSuites Abeokuta',
    'Studio, Deluxe and Deluxe Double suites at TopSuites, Oluwo Onikolobo, Abeokuta. 10-month tenancies from ₦365,000 and 12-month from ₦400,000, with kitchenette, private bathroom and solar backup.'
  ),
  [AppRoute.ABOUT]: page(
    'About TopSuites | Professional Residency for NYSC Corpers in Abeokuta',
    'TopSuites is a professional residency, not a hostel, for Youth Corpers and young professionals in Oluwo Onikolobo, Abeokuta South. Gated 24/7 security, borehole water and hybrid solar power.'
  ),
  [AppRoute.PARTNERS]: page(
    'Partnerships | NYSC Liaison & Corporate Housing | TopSuites Abeokuta',
    'TopSuites partners with University NYSC coordinators and local businesses in Abeokuta, and offers preferred rates on secure corporate housing for junior professionals.'
  ),
  [AppRoute.CONTACT]: page(
    'Contact TopSuites | 16 Irepolodun CDA, Oluwo Onikolobo, Abeokuta',
    'Contact TopSuites Apartments by WhatsApp or email at info@Topsuites.org. Find us at 16 Irepolodun CDA, Oluwo Onikolobo, Abeokuta, Ogun State.'
  ),
  [AppRoute.BOOKING]: page(
    'Book a Viewing | TopSuites Apartments Abeokuta',
    'Book a tour of TopSuites in Oluwo Onikolobo, Abeokuta. Choose a Studio, Deluxe or Deluxe Double suite and send your details to the TopSuites management desk.'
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
