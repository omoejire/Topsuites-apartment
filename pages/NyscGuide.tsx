import React from 'react';
import { CheckCircle, MapPin, Home as HomeIcon, Users, Building2, Briefcase, ArrowRight } from 'lucide-react';
import { SUITES, SECURITY_DEPOSIT, CONTACT_PHONE, CONTACT_PHONE_2, MAP_URL } from '../constants';
import { AppRoute } from '../types';
import FAQSection from '../components/FAQSection';
import { GUIDE_FAQS } from '../faqs';

interface NyscGuideProps {
  onNavigate: (route: AppRoute) => void;
}

// Guide for corpers looking for accommodation in Abeokuta (/nysc-accommodation-abeokuta).
// Written to answer the question directly, so search engines and AI assistants can quote it.
// General advice only; the only prices quoted are TopSuites' own (from SUITES).

const OPTIONS = [
  {
    icon: Briefcase,
    title: 'Accommodation from your PPA',
    text: 'NYSC expects employers to house corps members, so ask your place of primary assignment first. Many PPAs cannot offer anything, and what is offered ranges from a private room to a shared space, so inspect it before you rely on it.',
  },
  {
    icon: Users,
    title: "Shared corpers' lodges",
    text: 'Usually the cheapest option. You share rooms or facilities with other corps members, which suits some people, but privacy, security and power supply vary a lot from lodge to lodge.',
  },
  {
    icon: HomeIcon,
    title: 'Self-contained rooms and flats',
    text: 'Rented from private landlords, often through an agent. Rent is commonly charged for a full year upfront, and agent or agreement fees may be added. You will usually need to furnish the place yourself.',
  },
  {
    icon: Building2,
    title: 'Furnished apartments built for corpers',
    text: 'Private, furnished units with tenancies that match the service year. They cost more than a shared lodge, but you move in with power backup, water and security already sorted.',
  },
];

const CHECKLIST = [
  'View the place in person before you pay anything.',
  'Get a written tenancy agreement and a receipt for every payment.',
  'Security: is the compound gated and fenced, and who controls access?',
  'Power: is there solar, inverter or generator backup, and what does it cover?',
  'Water: is there a borehole or reliable supply on site?',
  'Furnishing: is there a bed, table and chair, or must you buy them?',
  'Total upfront cost: rent, deposit and any agent or agreement fees.',
  'Tenancy length: does it match your service year, or must you pay for 12 months?',
  'Distance to your PPA: what will the daily journey cost and how long will it take?',
];

const NyscGuide: React.FC<NyscGuideProps> = ({ onNavigate }) => {
  // Real links (crawlable); plain left-clicks navigate in-app.
  const linkProps = (route: AppRoute) => ({
    href: route,
    onClick: (e: React.MouseEvent<HTMLAnchorElement>) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      onNavigate(route);
    },
  });

  return (
    <div className="bg-navy-50 min-h-screen">
      {/* Header */}
      <section className="pt-40 sm:pt-48 pb-20 bg-white border-b border-navy-100">
        <div className="container mx-auto px-6 md:px-12 max-w-4xl">
          <p className="text-gold-500 font-bold uppercase tracking-[0.4em] text-[10px] mb-6">Corper Housing Guide</p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif text-navy-900 mb-8 leading-tight">
            NYSC Accommodation in Abeokuta: <span className="italic text-gold-500">Where to Stay as a Corper</span>
          </h1>
          <p className="text-navy-900/70 text-lg md:text-xl font-light leading-relaxed">
            If you have been posted to Abeokuta, you have four main housing options: accommodation from your PPA,
            a shared corpers' lodge, a self-contained room or flat from a private landlord, or a furnished apartment
            built for corpers. This guide explains each option, what to check before you pay, and where TopSuites fits in.
          </p>
        </div>
      </section>

      {/* Options */}
      <section className="py-20 sm:py-24 container mx-auto px-6 md:px-12 max-w-5xl">
        <h2 className="text-3xl sm:text-4xl font-serif text-navy-900 mb-12">Your accommodation options as a corper in Abeokuta</h2>
        <div className="grid sm:grid-cols-2 gap-8">
          {OPTIONS.map(({ icon: Icon, title, text }) => (
            <div key={title} className="bg-white p-8 shadow-lg rounded-sm border-t-4 border-gold-500">
              <div className="w-12 h-12 bg-navy-50 flex items-center justify-center rounded-sm text-gold-600 mb-6">
                <Icon className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-2xl text-navy-900 mb-4">{title}</h3>
              <p className="text-navy-900/60 leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Location */}
      <section className="py-20 sm:py-24 bg-white border-y border-navy-100">
        <div className="container mx-auto px-6 md:px-12 max-w-4xl space-y-6">
          <h2 className="text-3xl sm:text-4xl font-serif text-navy-900">Choosing an area: start from your PPA</h2>
          <p className="text-navy-900/70 text-lg font-light leading-relaxed">
            Abeokuta is spread out, and daily transport to and from your PPA can quickly eat into your allowance.
            The best area for you is usually the one closest to where you work, so find out your PPA before you commit
            to a place. Once you leave orientation camp in Sagamu, you will want somewhere secure to move into straight away.
          </p>
          <p className="text-navy-900/70 text-lg font-light leading-relaxed">
            TopSuites is in Oluwo Onikolobo, Abeokuta South, a residential area close to many of the main PPAs in
            Abeokuta South. Send us your PPA on WhatsApp on {CONTACT_PHONE} and we will advise on the best route, or{' '}
            <a href={MAP_URL} target="_blank" rel="noopener noreferrer" className="text-gold-600 underline underline-offset-4">
              open our location in Google Maps
            </a>.
          </p>
        </div>
      </section>

      {/* Checklist */}
      <section className="py-20 sm:py-24 container mx-auto px-6 md:px-12 max-w-4xl">
        <h2 className="text-3xl sm:text-4xl font-serif text-navy-900 mb-10">What to check before you pay rent</h2>
        <ul className="space-y-5">
          {CHECKLIST.map((item) => (
            <li key={item} className="flex items-start gap-4 text-navy-900/80">
              <CheckCircle className="w-5 h-5 text-gold-500 shrink-0 mt-1" />
              <span className="text-lg font-light leading-relaxed">{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* TopSuites */}
      <section className="py-20 sm:py-24 bg-navy-900 text-white">
        <div className="container mx-auto px-6 md:px-12 max-w-5xl">
          <p className="text-gold-500 font-bold uppercase tracking-[0.3em] text-[10px] mb-6">Private apartments for corpers</p>
          <h2 className="text-3xl sm:text-4xl font-serif mb-8 leading-tight">TopSuites Apartments, Oluwo Onikolobo</h2>
          <p className="text-white/70 text-lg font-light leading-relaxed mb-12 max-w-3xl">
            TopSuites provides private, furnished apartments for NYSC corps members and young professionals in a gated
            compound with 24/7 controlled access, hybrid solar and inverter power, and twin borehole water. Tenancies
            run for 10 months to match the service year, or 12 months if you plan to stay longer.
          </p>
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {SUITES.map((s) => (
              <div key={s.id} className="bg-white/5 border border-white/10 p-6 rounded-sm">
                <h3 className="font-serif text-xl text-gold-500 mb-2">{s.name}</h3>
                <p className="text-white/50 text-sm mb-4">{s.size.replace('sq.ft', 'sq ft')}</p>
                <p className="text-white text-lg">{s.price} <span className="text-white/50 text-sm">for 10 months</span></p>
                <p className="text-white text-lg">{s.price12} <span className="text-white/50 text-sm">for 12 months</span></p>
              </div>
            ))}
          </div>
          <p className="text-white/50 text-sm mb-10">
            A refundable security deposit of {SECURITY_DEPOSIT} is also required. WhatsApp or call {CONTACT_PHONE} or {CONTACT_PHONE_2}.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              {...linkProps(AppRoute.BOOKING)}
              className="inline-flex items-center justify-center gap-3 bg-gold-500 text-navy-900 px-10 py-4 font-bold uppercase tracking-widest text-xs hover:bg-white transition duration-500"
            >
              Book a Viewing <ArrowRight className="w-4 h-4" />
            </a>
            <a
              {...linkProps(AppRoute.APARTMENTS)}
              className="inline-flex items-center justify-center gap-3 border border-white/30 text-white px-10 py-4 font-bold uppercase tracking-widest text-xs hover:border-gold-500 hover:text-gold-500 transition duration-500"
            >
              <MapPin className="w-4 h-4" /> See the Suites
            </a>
          </div>
        </div>
      </section>

      <FAQSection faqs={GUIDE_FAQS} />
    </div>
  );
};

export default NyscGuide;
