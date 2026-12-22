// JSON-LD (schema.org) for each route, and the /llms.txt summary.
// Both are generated at build time by scripts/prerender.mjs from the same data
// the pages display (constants.ts, routeMeta.ts, faqs.ts), so they never drift.
// No reviews or ratings: none exist on the site.
import { AppRoute } from './types';
import { ROUTE_META, SITE_ORIGIN, canonicalUrl } from './routeMeta';
import { HOME_FAQS, ABOUT_FAQS, GUIDE_FAQS, type Faq } from './faqs';
import {
  COMPANY_NAME, COMPANY_ADDRESS, STREET_ADDRESS, ADDRESS_LOCALITY, ADDRESS_REGION, POSTAL_CODE,
  GEO, MAP_URL, OPENING_HOURS, OPENING_HOURS_TEXT, SOCIAL_PROFILES, CONTACT_EMAIL,
  CONTACT_PHONE, CONTACT_PHONE_2, CONTACT_WHATSAPP, CONTACT_WHATSAPP_2, SUITES, SECURITY_DEPOSIT,
} from './constants';

type Node = Record<string, unknown>;

const BUSINESS_ID = `${SITE_ORIGIN}/#business`;
const WEBSITE_ID = `${SITE_ORIGIN}/#website`;
const abs = (file: string) => `${SITE_ORIGIN}/${file}`;
const naira = (price: string) => Number(price.replace(/[^0-9]/g, ''));
const sqft = (size: string) => Number(size.replace(/[^0-9]/g, ''));

const DESCRIPTION =
  'Private, secure, fully furnished apartments for NYSC corps members, students and young professionals in Oluwo, Onikolobo, Abeokuta, with hybrid solar power, twin borehole water and a gated, 24/7-controlled compound.';

const AMENITIES = [
  'Fully furnished apartments',
  'Hybrid solar/inverter power',
  'Twin borehole water supply',
  'Gated compound with 24/7 controlled access',
];

const BREADCRUMB_LABELS: Record<AppRoute, string> = {
  [AppRoute.HOME]: 'Home',
  [AppRoute.APARTMENTS]: 'Suites & Prices',
  [AppRoute.ABOUT]: 'About',
  [AppRoute.PARTNERS]: 'Partnerships',
  [AppRoute.CONTACT]: 'Contact',
  [AppRoute.BOOKING]: 'Book a Viewing',
  [AppRoute.NYSC_GUIDE]: 'NYSC Accommodation Guide',
};

// The guide's visible H1 and publish date (first published in commit acb20cf). Update GUIDE_MODIFIED when the guide's content changes.
const GUIDE_HEADLINE = 'NYSC Accommodation in Abeokuta: Where to Stay as a Corper';
const GUIDE_PUBLISHED = '2026-10-21';
const GUIDE_MODIFIED = '2026-10-21';

const PAGE_TYPES: Partial<Record<AppRoute, string>> = {
  [AppRoute.CONTACT]: 'ContactPage',
  [AppRoute.ABOUT]: 'AboutPage',
};

const feature = (name: string): Node => ({ '@type': 'LocationFeatureSpecification', name, value: true });

const prices = SUITES.flatMap((s) => [naira(s.price), naira(s.price12)]);
const PRICE_RANGE = `₦${Math.min(...prices).toLocaleString('en-NG')} - ₦${Math.max(...prices).toLocaleString('en-NG')}`;

const business = (): Node => {
  const sameAs = SOCIAL_PROFILES.filter(Boolean);
  return {
    '@type': ['ApartmentComplex', 'LocalBusiness'],
    '@id': BUSINESS_ID,
    name: COMPANY_NAME,
    url: `${SITE_ORIGIN}/`,
    logo: abs('logo.png'),
    image: abs('hero-1.jpg'),
    description: DESCRIPTION,
    telephone: `+${CONTACT_WHATSAPP}`,
    email: CONTACT_EMAIL,
    address: {
      '@type': 'PostalAddress',
      streetAddress: STREET_ADDRESS,
      addressLocality: ADDRESS_LOCALITY,
      addressRegion: ADDRESS_REGION,
      postalCode: POSTAL_CODE,
      addressCountry: 'NG',
    },
    geo: { '@type': 'GeoCoordinates', latitude: GEO.latitude, longitude: GEO.longitude },
    openingHours: OPENING_HOURS,
    hasMap: MAP_URL,
    priceRange: PRICE_RANGE,
    areaServed: [
      { '@type': 'City', name: 'Abeokuta' },
      { '@type': 'State', name: 'Ogun State' },
    ],
    contactPoint: [CONTACT_WHATSAPP, CONTACT_WHATSAPP_2].map((phone) => ({
      '@type': 'ContactPoint',
      telephone: `+${phone}`,
      email: CONTACT_EMAIL,
      contactType: 'reservations',
      areaServed: 'NG',
      availableLanguage: 'English',
    })),
    amenityFeature: AMENITIES.map(feature),
    ...(sameAs.length ? { sameAs } : {}),
  };
};

const website = (): Node => ({
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: `${SITE_ORIGIN}/`,
  name: COMPANY_NAME,
  inLanguage: 'en',
  publisher: { '@id': BUSINESS_ID },
});

const webPage = (route: AppRoute): Node => {
  const url = canonicalUrl(route);
  return {
    '@type': PAGE_TYPES[route] ?? 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: ROUTE_META[route].title,
    description: ROUTE_META[route].description,
    inLanguage: 'en',
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': BUSINESS_ID },
    primaryImageOfPage: { '@type': 'ImageObject', url: abs('hero-1.jpg'), width: 1600, height: 1018 },
    ...(route === AppRoute.HOME ? {} : { breadcrumb: { '@id': `${url}#breadcrumb` } }),
  };
};

const guideArticle = (): Node => {
  const url = canonicalUrl(AppRoute.NYSC_GUIDE);
  return {
    '@type': 'Article',
    '@id': `${url}#article`,
    headline: GUIDE_HEADLINE,
    description: ROUTE_META[AppRoute.NYSC_GUIDE].description,
    image: abs('hero-1.jpg'),
    datePublished: GUIDE_PUBLISHED,
    dateModified: GUIDE_MODIFIED,
    inLanguage: 'en',
    author: { '@id': BUSINESS_ID },
    publisher: { '@id': BUSINESS_ID },
    mainEntityOfPage: { '@id': `${url}#webpage` },
    keywords: 'NYSC accommodation Abeokuta, corper lodge Abeokuta, renting in Abeokuta',
  };
};

const breadcrumb = (route: AppRoute): Node => ({
  '@type': 'BreadcrumbList',
  '@id': `${canonicalUrl(route)}#breadcrumb`,
  itemListElement: [AppRoute.HOME, route].map((r, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: BREADCRUMB_LABELS[r],
    item: canonicalUrl(r),
  })),
});

const faqPage = (route: AppRoute, faqs: Faq[]): Node => ({
  '@type': 'FAQPage',
  '@id': `${canonicalUrl(route)}#faq`,
  url: canonicalUrl(route),
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
});

// Each suite is an Apartment; its 10- and 12-month prices are Offers made by the business
// (schema.org Accommodation has no `offers` property, so Offer.itemOffered points at it).
const suiteNodes = (): Node[] =>
  SUITES.flatMap((s) => {
    const id = `${canonicalUrl(AppRoute.APARTMENTS)}#${s.id}`;
    const offer = (months: number, price: string): Node => ({
      '@type': 'Offer',
      name: `${s.name}, ${months}-month tenancy`,
      url: canonicalUrl(AppRoute.APARTMENTS),
      price: naira(price),
      priceCurrency: 'NGN',
      priceSpecification: {
        '@type': 'UnitPriceSpecification',
        price: naira(price),
        priceCurrency: 'NGN',
        billingDuration: { '@type': 'QuantitativeValue', value: months, unitCode: 'MON' },
      },
      itemOffered: { '@id': id },
      offeredBy: { '@id': BUSINESS_ID },
    });
    return [
      {
        '@type': 'Apartment',
        '@id': id,
        name: s.name,
        description: s.description,
        url: canonicalUrl(AppRoute.APARTMENTS),
        image: s.images.map(abs),
        floorSize: { '@type': 'QuantitativeValue', value: sqft(s.size), unitCode: 'FTK', unitText: 'sq ft' },
        amenityFeature: s.amenities.map(feature),
        containedInPlace: { '@id': BUSINESS_ID },
      },
      offer(10, s.price),
      offer(12, s.price12),
    ];
  });

export const buildStructuredData = (route: AppRoute): Node => {
  const graph: Node[] = [business(), website(), webPage(route)];
  if (route !== AppRoute.HOME) graph.push(breadcrumb(route));
  if (route === AppRoute.HOME) graph.push(faqPage(route, HOME_FAQS));
  if (route === AppRoute.ABOUT) graph.push(faqPage(route, ABOUT_FAQS));
  if (route === AppRoute.NYSC_GUIDE) graph.push(guideArticle(), faqPage(route, GUIDE_FAQS));
  if (route === AppRoute.APARTMENTS) graph.push(...suiteNodes());
  return { '@context': 'https://schema.org', '@graph': graph };
};

export const buildLlmsTxt = (): string => {
  const link = (r: AppRoute) => `- [${BREADCRUMB_LABELS[r]}](${canonicalUrl(r)}): ${ROUTE_META[r].description}`;
  return `# ${COMPANY_NAME}

> ${DESCRIPTION}

${COMPANY_NAME} (TopSuites) provides private apartments for NYSC Youth Corpers serving in Abeokuta and across Ogun State, Nigeria, as well as students and young professionals. It is a private residential compound, with 10-month tenancies to match the NYSC service year.

## Location

- Address: ${COMPANY_ADDRESS}, Nigeria
- Area: Oluwo Onikolobo, Abeokuta South, close to many of the main NYSC places of primary assignment (PPAs) in Abeokuta South
- Map: ${MAP_URL}

## Suites and prices

${SUITES.map((s) => `- ${s.name} (${s.size.replace('sq.ft', 'sq ft')}): ${s.price} for 10 months, ${s.price12} for 12 months. ${s.amenities.join(', ')}.`).join('\n')}
- A refundable security deposit of ${SECURITY_DEPOSIT} is required.

## Amenities

${AMENITIES.map((a) => `- ${a}`).join('\n')}

## How to book

- Book a viewing online: ${canonicalUrl(AppRoute.BOOKING)}
- WhatsApp or call: ${CONTACT_PHONE} or ${CONTACT_PHONE_2}
- Email: ${CONTACT_EMAIL}
- Opening hours: ${OPENING_HOURS_TEXT}

## Frequently asked questions

${HOME_FAQS.map((f) => `### ${f.q}\n\n${f.a}`).join('\n\n')}

## Pages

${Object.values(AppRoute).map(link).join('\n')}
`;
};
