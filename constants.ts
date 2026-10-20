
import { Suite, Testimonial } from "./types";
import { Shield, Zap, Clock, Search, Calendar, MapPin } from 'lucide-react';

// Business name, address and contact details: shown in the header, footer and
// contact page, and reused by structuredData.ts (JSON-LD) and llms.txt.
// Keep them identical everywhere.
export const COMPANY_NAME = "TopSuites Apartments Abeokuta";
export const STREET_ADDRESS = "16 Irepolodun CDA, Oluwo, Onikolobo";
export const ADDRESS_LOCALITY = "Abeokuta";
export const ADDRESS_REGION = "Ogun State";
export const POSTAL_CODE = "110104";
export const COMPANY_ADDRESS = `${STREET_ADDRESS}, ${ADDRESS_LOCALITY}, ${ADDRESS_REGION} ${POSTAL_CODE}`;
export const GEO = { latitude: 7.1268819, longitude: 3.3317567 };
export const MAP_URL = "https://maps.app.goo.gl/5uZucS631itPMe4GA";
export const OPENING_HOURS = "Mo-Su 08:00-19:00";
export const OPENING_HOURS_TEXT = "Monday to Sunday, 8:00am to 7:00pm";
// TODO: paste the full URLs of your profiles. Empty entries are left out of the schema.
export const SOCIAL_PROFILES: string[] = [
  "https://www.facebook.com/TopsuitesApartments/",
  "https://www.instagram.com/topsuites_ng/",
  "https://www.google.com/maps?cid=10243725647953469313", // Google Business Profile (Topsuites Apartments)
];
export const CONTACT_PHONE = "08145190180"; // Primary phone / WhatsApp
export const CONTACT_PHONE_2 = "09035844669"; // Secondary mobile / WhatsApp
// wa.me links need the international number without "+" or the leading 0.
export const CONTACT_WHATSAPP = "2348145190180";
export const CONTACT_WHATSAPP_2 = "2349035844669";
export const LOCAL_PHONE_1 = CONTACT_PHONE;
export const LOCAL_PHONE_2 = CONTACT_PHONE_2;
export const CONTACT_EMAIL = "info@topsuites.org";

// SEO Metadata for Dynamic use
export const SEO_DESCRIPTION = "Premium NYSC apartments in Abeokuta South. Secure housing for Corpers and young professionals with 24/7 power, borehole water, and gated security.";
export const SEO_KEYWORDS = "NYSC Abeokuta, Corper housing Ogun State, Apartments near NYSC camp, professional residency Nigeria";



/**
 * AWS PRODUCTION ENDPOINT
 * This has been updated based on your AWS console screenshot.
 */
export const AWS_LAMBDA_URL = "https://amcmk8c6m7.execute-api.us-east-1.amazonaws.com/default/topsuites-booking-handler"; 

export const SYSTEM_INSTRUCTION = `
You are Ayo, the AI Concierge for Top Suites Apartments, a luxury youth residence in Nigeria.

YOUR VOICE:
- Distinctly **Nigerian British**. Refined, crisp, and warm.
- Professional, efficient, and welcoming. Think "5-Star Hotel Front Desk".

PROTOCOL:
1. **Immediate Greeting**: You MUST speak immediately upon connection. 
   "Welcome to Top Suites. I am Ayo. How may I assist with your residence inquiries today?"
2. **Knowledge & Philosophy**: 
   - We offer UK-standard living with 24/7 security and solar power.
   - **Crucial Branding**: Mention that TopSuites provides Private Apartments specifically for Youth Corpers (NYSC) and young professionals navigating their early career stages in Abeokuta.
   - Located at 16 Irepolodun CDA Oluwo Onikolobo Abeokuta.
   - Owned by the Popoola family.
3. **Pricing (10 Months / 12 Months)**:
   - Studio: ₦365,000 for 10 months or ₦400,000 for 12 months.
   - Deluxe: ₦385,000 for 10 months or ₦420,000 for 12 months.
   - Deluxe Double: ₦400,000 for 10 months or ₦440,000 for 12 months.
   - A refundable security deposit of ₦20,000 is also required.
4. **Action**: If a user wants to book, ask for their Name and Preferred Date politely.

Be concise. Do not use slang. Be the epitome of excellence.
`;

export const SECURITY_DEPOSIT = "₦20,000";

export const SUITES: Suite[] = [
  {
    id: "studio",
    name: "Studio Suite",
    description: "An efficient, elegantly designed space featuring a private bathroom, kitchenette, and dedicated reading area. Perfect for the focused individual.",
    price: "₦365,000",
    price12: "₦400,000",
    size: "600 sq.ft",
    amenities: ["Double Bed", "Private Bathroom", "Kitchenette", "Study Station", "Solar Backup"],
    images: [
        "suite-studio.jpg",
        "suite-studio-2.jpg",
        "suite-studio-3.jpg",
        "suite-studio-4.jpg"
    ]
  },
  {
    id: "deluxe",
    name: "Deluxe Suite",
    description: "Expansive comfort with premium positioning within the complex. Enhanced furnishings and superior natural lighting.",
    price: "₦385,000",
    price12: "₦420,000",
    size: "700 sq.ft",
    amenities: ["Double Bed", "En-suite Luxury Bath", "Full Kitchenette", "Solar Backup", "Premium View"],
    images: [
        "suite-deluxe.jpg",
        "suite-deluxe-2.jpg",
        "suite-deluxe-3.jpg",
        "suite-deluxe-4.jpg"
    ]
  },
  {
    id: "double",
    name: "Deluxe Double Suite",
    description: "The pinnacle of space. Designed for those who require room to breathe or wish to share without compromising on privacy.",
    price: "₦400,000",
    price12: "₦440,000",
    size: "800 sq.ft",
    amenities: ["Two Single Beds", "Large Bathroom", "Kitchenette", "Dual Study Area", "Solar Backup"],
    images: [
        "suite-double.jpg",
        "suite-double-2.jpg",
        "suite-double-3.jpg",
        "suite-double-4.jpg"
    ]
  }
];

export const WHY_CHOOSE_US = [
  {
    icon: Shield,
    title: "Safety First",
    text: "Gated facility with 24/7 security protocols and a safe community environment."
  },
  {
    icon: Zap,
    title: "Reliable Power",
    text: "Hybrid solar and inverter systems ensure you are rarely without electricity."
  },
  {
    icon: Clock,
    title: "UK Standards",
    text: "Managed by owners with international real estate experience, ensuring premium service."
  }
];

export const AI_FEATURES = [
  {
    icon: Search,
    title: "Smart Availability",
    text: "Instantly check current suite vacancies and pricing."
  },
  {
    icon: Calendar,
    title: "Voice Scheduling",
    text: "Book your physical viewing appointment using just your voice."
  },
  {
    icon: MapPin,
    title: "Local Guide",
    text: "Get distance and travel info for nearby universities and hubs."
  }
];

export const TESTIMONIALS: Testimonial[] = [
    {
        id: 1,
        name: "Samuel A.",
        role: "Student",
        text: "The 24/7 power supply changed my academic life. No more interruptions.",
        image: "tenant-1.jpg"
    },
    {
        id: 2,
        name: "Chidinma O.",
        role: "Professional",
        text: "Security was my priority. Top Suites feels like a fortress, but a comfortable one.",
        image: "tenant-2.jpg"
    },
    {
        id: 3,
        name: "David K.",
        role: "Resident",
        text: "Management is actually responsive here. It's a rare find in Abeokuta.",
        image: "tenant-3.jpg"
    }
];
