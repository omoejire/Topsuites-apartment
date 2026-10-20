
export interface Suite {
  id: string;
  name: string;
  description: string;
  price: string; // 10-month tenancy
  price12: string; // 12-month tenancy
  size: string;
  amenities: string[];
  images: string[]; // Changed from single image string to array
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  text: string;
  image: string;
}

export enum AppRoute {
  HOME = '/',
  APARTMENTS = '/apartments',
  BOOKING = '/booking',
  ABOUT = '/about',
  CONTACT = '/contact',
  PARTNERS = '/partners',
  NYSC_GUIDE = '/nysc-accommodation-abeokuta'
}
