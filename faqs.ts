// FAQ text shown on the page AND emitted as FAQPage JSON-LD (structuredData.ts).
// One source, so the visible answers and the schema always match.
// Facts only: prices come from SUITES, contact details from constants.ts.
import {
  SUITES, SECURITY_DEPOSIT, CONTACT_PHONE, CONTACT_PHONE_2, CONTACT_EMAIL, MAP_URL,
} from './constants';

export interface Faq {
  q: string;
  a: string;
}

const NAME = 'TopSuites Apartments, Oluwo Onikolobo, Abeokuta';
const [studio, deluxe, double] = SUITES;

export const HOME_FAQS: Faq[] = [
  {
    q: 'Where can NYSC corpers stay in Abeokuta?',
    a: `${NAME} offers private apartments built for NYSC Youth Corpers and young professionals serving in Abeokuta and across Ogun State. You can choose a Studio, Deluxe or Deluxe Double suite in a gated, secure compound with solar power and borehole water.`,
  },
  {
    q: 'How much is accommodation for corpers in Abeokuta?',
    a: `At ${NAME}, a ${studio.name} costs ${studio.price} for 10 months or ${studio.price12} for 12 months. A ${deluxe.name} costs ${deluxe.price} for 10 months or ${deluxe.price12} for 12 months, and a ${double.name} costs ${double.price} for 10 months or ${double.price12} for 12 months. A refundable security deposit of ${SECURITY_DEPOSIT} is also required.`,
  },
  {
    q: 'Is TopSuites safe, and does it have constant power and water?',
    a: `Yes. ${NAME} is a gated compound with 24/7 security and controlled access. Power comes from a hybrid solar and inverter system, so you are rarely without electricity, and water comes from twin private boreholes.`,
  },
  {
    q: 'Can I rent for 10 months to match my service year?',
    a: `Yes. ${NAME} offers 10-month tenancies to match the NYSC service year, as well as 12-month tenancies if you plan to stay longer.`,
  },
  {
    q: 'How far is TopSuites from NYSC PPAs and Abeokuta landmarks?',
    a: `${NAME} is in Abeokuta South, close to many of the main places of primary assignment (PPAs) in Abeokuta South. To check the journey to your PPA, open our location in Google Maps (${MAP_URL}) or send us your PPA on WhatsApp and we will advise on the best route.`,
  },
  {
    q: 'How do I book a viewing?',
    a: `You can book a viewing of ${NAME} using the booking form at https://www.topsuites.org/booking, by WhatsApp or phone on ${CONTACT_PHONE} or ${CONTACT_PHONE_2}, or by email at ${CONTACT_EMAIL}.`,
  },
];

// NYSC accommodation guide page (/nysc-accommodation-abeokuta).
export const GUIDE_FAQS: Faq[] = [
  {
    q: 'What are the best private accommodation options for NYSC corpers in Abeokuta?',
    a: `Corpers in Abeokuta usually choose between accommodation provided by their PPA, a shared corpers' lodge, a self-contained room or flat rented from a private landlord, or a furnished apartment built for corpers. ${NAME} is one of the furnished options: private Studio, Deluxe and Deluxe Double suites in a gated compound with 24/7 security, hybrid solar power and borehole water, on 10-month tenancies that match the service year.`,
  },
  {
    q: 'Does my PPA have to give me accommodation?',
    a: 'NYSC expects employers of corps members to provide accommodation, but many PPAs cannot, and what is offered varies widely. Ask your PPA as soon as you receive your posting letter, and if nothing suitable is available, look for private accommodation close to your PPA.',
  },
  {
    q: 'Which areas of Abeokuta are good for corpers to live in?',
    a: `The best area is usually the one closest to your PPA, since daily transport costs add up. ${NAME} is in Oluwo Onikolobo, Abeokuta South, a residential area close to many of the main PPAs in Abeokuta South. Send us your PPA on WhatsApp on ${CONTACT_PHONE} and we will advise on the best route.`,
  },
  {
    q: 'What should I check before paying rent in Abeokuta?',
    a: 'View the place in person before paying anything, and get a written agreement and a receipt for every payment. Check the security (gate, fence and who controls access), the power backup, the water source, whether it is furnished, the full upfront cost including any deposit or agent fees, and whether the tenancy length matches your service year.',
  },
  {
    q: 'How much is a private apartment for corpers at TopSuites?',
    a: `A ${studio.name} costs ${studio.price} for 10 months or ${studio.price12} for 12 months, a ${deluxe.name} costs ${deluxe.price} for 10 months or ${deluxe.price12} for 12 months, and a ${double.name} costs ${double.price} for 10 months or ${double.price12} for 12 months. A refundable security deposit of ${SECURITY_DEPOSIT} is also required.`,
  },
  {
    q: 'Can I arrange accommodation in Abeokuta before I leave orientation camp?',
    a: `Yes. You can book a viewing at https://www.topsuites.org/booking, or contact ${NAME} on WhatsApp (${CONTACT_PHONE} or ${CONTACT_PHONE_2}) or by email (${CONTACT_EMAIL}) while you are still at camp in Sagamu, so you have somewhere to move into once you are posted.`,
  },
];

// Existing About page FAQ (text unchanged).
export const ABOUT_FAQS: Faq[] = [
  {
    q: 'Where is the best place for a Corper to stay in Abeokuta?',
    a: 'For NYSC members seeking security and reliable power, TopSuites in the Oluwo Onikolobo area is the premier choice. It offers proximity to major PPAs in Abeokuta South while maintaining a gated, professional environment.',
  },
  {
    q: 'Is there 24-hour power and security for Corpers in Ogun State?',
    a: 'TopSuites provides a hybrid solar and inverter system to ensure constant power for charging and lighting, paired with 24/7 gated security protocols specifically designed for young professionals and graduates.',
  },
];
