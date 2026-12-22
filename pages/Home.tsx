
import React from 'react';
import Hero from '../components/Hero';
import { AppRoute } from '../types';
import { AI_FEATURES, TESTIMONIALS, COMPANY_ADDRESS } from '../constants';
import { ArrowRight, Quote, MapPin, Check, Star } from 'lucide-react';
import FAQSection from '../components/FAQSection';
import { HOME_FAQS } from '../faqs';

interface HomeProps {
  onNavigate: (route: AppRoute) => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  return (
    <div className="bg-navy-50 overflow-x-hidden">
      <Hero onCtaClick={onNavigate} />

      {/* Editorial Split Intro */}
      <section className="py-20 sm:py-32 container mx-auto px-6 md:px-12">
          <div className="flex flex-col lg:flex-row gap-20 items-center">
              <div className="lg:w-1/2 space-y-10">
                   <div className="h-0.5 w-20 bg-navy-900"></div>
                   <h2 className="text-3xl sm:text-5xl md:text-6xl font-serif text-navy-900 leading-[1.1]">
                       Inspired living for <br/>
                       <span className="italic text-slate-500">the next generation.</span>
                   </h2>
                   <div className="space-y-6 text-navy-900/70 text-base sm:text-lg font-light leading-relaxed max-w-md">
                       <p>
                         Just been posted to Abeokuta for NYSC? Your service year should start with a safe, quiet place to live, not a search through run-down lodges. TopSuites gives corps members a private suite in a secure, gated compound in Abeokuta South.
                       </p>
                       <p>
                         Top Suites bridges the gap between standard accommodation and high-quality living. We are an inspirational sanctuary for young adults—safe, proactive, and excellence-driven.
                       </p>
                       <p>
                         Our vision is to provide dwellings where Nigerian youths are inspired, loved, and exposed to excellence.
                       </p>
                   </div>
                   <button 
                     onClick={() => onNavigate(AppRoute.ABOUT)}
                     className="group flex items-center gap-4 text-xs font-bold uppercase tracking-widest text-navy-900 hover:text-gold-600 transition"
                   >
                       Explore Our Philosophy <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition" />
                   </button>
              </div>
              <div className="lg:w-1/2 relative">
                  <div className="aspect-[4/5] bg-slate-200 overflow-hidden relative z-10">
                       <img 
                        src="hero-2.jpg" 
                        alt="Furnished TopSuites suite interior in Abeokuta" 
                        className="w-full h-full object-cover hover:scale-105 transition duration-1000" loading="lazy" decoding="async"
                        onError={(e) => { (e.target as HTMLImageElement).src = 'https://picsum.photos/800/1000'; }}
                       />
                  </div>
                  {/* Overlapping Text Box */}
                  <div className="absolute -bottom-10 -left-10 md:-left-20 bg-white p-10 max-w-xs shadow-2xl z-20 hidden md:block border-t-4 border-gold-500">
                      <p className="font-serif text-2xl text-navy-900 leading-tight mb-4">"We don't just rent rooms. We curate lifestyles."</p>
                      <p className="text-xs uppercase tracking-widest text-slate-400">Popoola Family, Owners</p>
                  </div>
              </div>
          </div>
      </section>

      {/* Dark Mode AI Section - Bento Grid */}
      <section className="bg-navy-900 py-20 sm:py-32 text-white">
          <div className="container mx-auto px-6 md:px-12">
              <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
                  <div className="max-w-2xl">
                      <div className="flex items-center gap-3 mb-6">
                           <span className="w-2 h-2 rounded-full bg-gold-500 animate-pulse"></span>
                           <span className="text-gold-500 font-bold uppercase tracking-widest text-xs">Powered by Gemini</span>
                      </div>
                      <h2 className="text-3xl sm:text-5xl font-serif mb-4 sm:mb-6">Smart Living with Ayo</h2>
                      <p className="text-white/60 font-light text-base sm:text-lg">
                          Experience the future of tenancy. Our advanced Voice AI Concierge handles everything from inquiries to scheduling, available 24/7.
                      </p>
                  </div>
              </div>

              {/* Bento Grid Layout */}
              <div className="grid md:grid-cols-3 gap-6">
                  {/* Large Card */}
                  <div className="md:col-span-2 bg-white/5 border border-white/10 p-12 rounded-sm hover:bg-white/10 transition duration-500 group relative overflow-hidden">
                       <div className="relative z-10">
                           <h3 className="text-3xl font-serif mb-4">Instant Assistance</h3>
                           <p className="text-white/60 max-w-md mb-8">No more waiting for emails. Ayo can check availability, answer questions about amenities, and schedule your viewing instantly.</p>
                           <button 
                             onClick={() => onNavigate(AppRoute.BOOKING)}
                             className="text-xs font-bold uppercase tracking-widest text-gold-500 flex items-center gap-2 group-hover:gap-4 transition-all"
                           >
                               Try it now <ArrowRight className="w-3 h-3" />
                           </button>
                       </div>
                       <div className="absolute right-0 bottom-0 opacity-10 transform translate-x-1/4 translate-y-1/4">
                           <div className="w-64 h-64 border-[20px] border-white rounded-full"></div>
                       </div>
                  </div>

                  {/* Feature Cards */}
                  {AI_FEATURES.map((feature, idx) => (
                      <div key={idx} className="bg-navy-800/50 border border-white/5 p-8 rounded-sm hover:border-gold-500/50 transition duration-300">
                          <feature.icon className="w-8 h-8 text-gold-500 mb-6" />
                          <h4 className="text-xl font-serif mb-3">{feature.title}</h4>
                          <p className="text-white/50 text-sm leading-relaxed">{feature.text}</p>
                      </div>
                  ))}
              </div>
          </div>
      </section>

      {/* Amenities - Minimalist List */}
      <section className="py-20 sm:py-32 container mx-auto px-6 md:px-12">
           <div className="flex flex-col lg:flex-row gap-20">
               <div className="lg:w-1/3">
                   <h2 className="text-4xl font-serif text-navy-900 mb-6">Curated Amenities</h2>
                   <p className="text-navy-900/60 font-light leading-relaxed">
                       Every detail at Top Suites is designed to support your ambition. From reliable utilities to security, we handle the basics so you can focus on the extraordinary.
                   </p>
               </div>
               <div className="lg:w-2/3 grid md:grid-cols-2 gap-x-12 gap-y-10">
                   {[
                       { title: "Hybrid Solar Power", desc: "Uninterrupted study and work time with our advanced inverter systems." },
                       { title: "Twin Borehole Water", desc: "Industrial-grade water systems ensuring constant clean supply." },
                       { title: "Secure Perimeter", desc: "High-fenced, gated facility with 24/7 access control." },
                       { title: "Maintenance Team", desc: "On-site professionals to address any facility needs immediately." }
                   ].map((item, i) => (
                       <div key={i} className="group">
                           <div className="w-full h-[1px] bg-navy-200 mb-6 group-hover:bg-gold-500 transition duration-500"></div>
                           <h3 className="text-xl font-serif text-navy-900 mb-3">{item.title}</h3>
                           <p className="text-sm text-slate-500 font-light">{item.desc}</p>
                       </div>
                   ))}
               </div>
           </div>
      </section>

      {/* Testimonials - Horizontal Scroll */}
      <section className="bg-white border-y border-navy-100 py-20 sm:py-32 overflow-hidden">
           <div className="container mx-auto px-6 md:px-12 mb-16">
               <h2 className="text-4xl font-serif text-center text-navy-900">Resident Stories</h2>
           </div>
           
           <div className="flex gap-8 overflow-x-auto pb-12 px-6 md:px-12 no-scrollbar snap-x">
               {TESTIMONIALS.map((t) => (
                   <div key={t.id} className="min-w-[280px] sm:min-w-[350px] md:min-w-[450px] bg-navy-50 p-8 sm:p-10 snap-center border border-navy-100 relative">
                       <Quote className="w-10 h-10 text-gold-200 mb-6" />
                       <p className="text-lg font-serif italic text-navy-900 mb-8 leading-relaxed">"{t.text}"</p>
                       <div className="flex items-center gap-4">
                           <div className="w-12 h-12 bg-navy-200 rounded-full overflow-hidden">
                                <img src={t.image} alt={t.name} className="w-full h-full object-cover" loading="lazy" decoding="async"
                                     onError={(e) => { (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${t.name}&background=064e3b&color=fff`; }}/>
                           </div>
                           <div>
                               <p className="text-xs font-bold uppercase tracking-widest text-navy-900">{t.name}</p>
                               <p className="text-xs text-gold-600 mt-1">{t.role}</p>
                           </div>
                       </div>
                   </div>
               ))}
           </div>
      </section>

      <FAQSection faqs={HOME_FAQS} />

      {/* Location Map */}
      <section className="h-[420px] sm:h-[600px] w-full relative group">
          <div className="absolute inset-0 bg-navy-900/10 group-hover:bg-transparent transition duration-700 pointer-events-none z-10"></div>
          <img 
            src="map-location.png" 
            alt="Map of TopSuites location in Oluwo Onikolobo, Abeokuta" 
            className="w-full h-full object-cover grayscale transition duration-700 group-hover:grayscale-0" loading="lazy" decoding="async"
            onError={(e) => { (e.target as HTMLImageElement).src = 'https://picsum.photos/1920/600?grayscale'; }}
          />
          <div className="absolute inset-0 flex items-center justify-center z-20">
               <div className="bg-white/90 backdrop-blur p-12 text-center max-w-lg shadow-2xl">
                   <h2 className="text-3xl font-serif text-navy-900 mb-4">Prime Location</h2>
                   <p className="text-slate-500 mb-8 font-light">{COMPANY_ADDRESS}</p>
                   <a 
                      href="https://maps.app.goo.gl/5uZucS631itPMe4GA" 
                      target="_blank" 
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-navy-900 border-b border-navy-900 pb-1 hover:text-gold-600 hover:border-gold-600 transition"
                   >
                       Open In Maps <MapPin className="w-3 h-3" />
                   </a>
               </div>
          </div>
      </section>
    </div>
  );
};

export default Home;
