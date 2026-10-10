import React from 'react';
import { Shield, Sun, Droplet, ArrowRight, Target, Heart, CheckCircle } from 'lucide-react';
import { COMPANY_NAME, COMPANY_ADDRESS } from '../constants';
import { AppRoute } from '../types';

interface AboutProps {
    onNavigate: (route: AppRoute) => void;
}

const FAQSection = () => {
  const faqs = [
    {
      q: "Where is the best place for a Corper to stay in Abeokuta?",
      a: "For NYSC members seeking security and reliable power, TopSuites in the Oluwo Onikolobo area is the premier choice. It offers proximity to major PPAs in Abeokuta South while maintaining a gated, professional environment."
    },
    {
      q: "Is there 24-hour power and security for Corpers in Ogun State?",
      a: "TopSuites provides a hybrid solar and inverter system to ensure constant power for charging and lighting, paired with 24/7 gated security protocols specifically designed for young professionals and graduates."
    }
  ];

  return (
    <section className="py-24 bg-white border-t border-navy-100">
      <div className="container mx-auto px-6 max-w-4xl">
        <h2 className="text-4xl font-serif text-navy-900 mb-12 text-center">Frequently Asked Questions</h2>
        <div className="space-y-8">
          {faqs.map((faq, i) => (
            <div key={i} className="border-b border-navy-50 pb-6">
              <h3 className="text-xl font-bold text-navy-900 mb-3">{faq.q}</h3>
              <p className="text-slate-600 leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CorperGuide = () => {
  return (
    <section className="py-24 bg-navy-900 text-white overflow-hidden relative rounded-3xl mx-6 mb-24 shadow-2xl">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gold-500/5 -skew-x-12 transform translate-x-1/4" />
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-1/2">
            <p className="text-gold-500 font-bold uppercase tracking-[0.3em] text-[10px] mb-6">NYSC Excellence Program</p>
            <h2 className="text-4xl md:text-5xl font-serif mb-8 leading-tight">The Corper’s Guide to <br/><span className="italic text-gold-500">Abeokuta Residency.</span></h2>
            <p className="text-white/70 text-lg font-light leading-relaxed mb-10">
              Transitioning from the NYSC Orientation Camp in Sagamu to your PPA can be daunting. TopSuites provides a "soft landing" with UK-standard facilities.
            </p>
            <div className="grid sm:grid-cols-2 gap-8">
              <div className="space-y-3 text-balance">
                <h4 className="text-gold-500 font-bold text-sm uppercase tracking-widest">Location Advantage</h4>
                <p className="text-white/50 text-sm">Situated in the secure Oluwo Onikolobo axis, providing easy access to government secretariats in Abeokuta South.</p>
              </div>
              <div className="space-y-3 text-balance">
                <h4 className="text-gold-500 font-bold text-sm uppercase tracking-widest">Utility Guarantee</h4>
                <p className="text-white/50 text-sm">Our hybrid solar system ensures your devices are always charged for your monthly reports.</p>
              </div>
            </div>
          </div>
          <div className="lg:w-1/2 w-full">
            <div className="bg-white/5 backdrop-blur-md p-8 border border-white/10 rounded-2xl">
              <h3 className="text-2xl font-serif text-white mb-8 italic">Residency Perks:</h3>
              <ul className="space-y-6">
                {["Proximity to Federal Secretariats", "Secure Perimeter Fencing", "Private Borehole Water", "Professional Community"].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-4 text-white/80">
                    <CheckCircle className="w-5 h-5 text-gold-500 shrink-0 mt-1" />
                    <span className="text-sm font-light tracking-wide">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const About: React.FC<AboutProps> = ({ onNavigate }) => {
  return (
    <div className="bg-navy-50 min-h-screen">
      {/* Header Section */}
      <section className="pt-48 pb-24 bg-white border-b border-navy-100">
        <div className="container mx-auto px-6 md:px-12 text-center">
          <p className="text-gold-500 font-bold uppercase tracking-[0.4em] text-[10px] mb-6">Our Philosophy</p>
          <h1 className="text-5xl md:text-7xl font-serif text-navy-900 mb-8 leading-tight max-w-4xl mx-auto">
            The TopSuites Standard: <br/><span className="italic text-gold-500 text-balance">Built for Ambition.</span>
          </h1>
          <p className="text-navy-900/60 font-light text-xl md:text-2xl max-w-2xl mx-auto leading-relaxed">
            A sanctuary for Youth Corpers and Young Professionals in Abeokuta.
          </p>
        </div>
      </section>

      {/* Narrative Section (Restored Original Content) */}
      <section className="py-32 container mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
            <div className="space-y-12">
                <div className="space-y-6">
                    <h2 className="text-4xl font-serif text-navy-900 leading-tight">UK Standards, <br/>Nigerian Hospitality.</h2>
                    <p className="text-navy-900/60 text-lg font-light leading-relaxed">
                        TopSuites was founded with a mission to eliminate the logistical stress of post-university life. We understand that security, water, and power are the foundation of your success.
                    </p>
                </div>
                
                <div className="grid sm:grid-cols-2 gap-10">
                    <div className="space-y-4">
                        <div className="w-12 h-12 bg-white flex items-center justify-center shadow-lg rounded-sm text-gold-600">
                            <Shield className="w-6 h-6" />
                        </div>
                        <h4 className="font-serif text-xl text-navy-900">Safety First</h4>
                        <p className="text-navy-900/50 text-sm leading-relaxed">24/7 guarded security and perimeter fencing for total peace of mind.</p>
                    </div>
                    <div className="space-y-4">
                        <div className="w-12 h-12 bg-white flex items-center justify-center shadow-lg rounded-sm text-gold-600">
                            <Sun className="w-6 h-6" />
                        </div>
                        <h4 className="font-serif text-xl text-navy-900">Reliable Power</h4>
                        <p className="text-navy-900/50 text-sm leading-relaxed">Hybrid solar systems to keep your work and life moving without interruption.</p>
                    </div>
                </div>
            </div>
            <div className="relative">
                <div className="aspect-[4/5] bg-navy-200 rounded-sm overflow-hidden shadow-2xl">
                   {/* Add a professional building image here */}
                   <div className="absolute inset-0 bg-navy-900/10 hover:bg-transparent transition-colors duration-700"></div>
                </div>
                <div className="absolute -bottom-10 -left-10 bg-gold-500 p-12 hidden md:block">
                    <p className="text-white text-4xl font-serif italic">"Excellence in Residency"</p>
                </div>
            </div>
        </div>
      </section>

      {/* SEO Components */}
      <CorperGuide />
      <FAQSection />

      {/* Final Call to Action */}
      <section className="py-32 container mx-auto px-6 md:px-12 text-center border-t border-navy-100">
        <div className="max-w-3xl mx-auto space-y-12">
           <h2 className="text-4xl md:text-5xl font-serif text-navy-900">A Professional Community</h2>
           <p className="text-navy-900/60 text-xl font-light leading-relaxed">
             Join a community that values your ambition. Live alongside like-minded Corpers and career-driven peers.
           </p>
           <button 
              onClick={() => onNavigate(AppRoute.BOOKING)}
              className="bg-navy-900 text-white px-12 py-5 font-bold uppercase tracking-widest text-xs hover:bg-gold-500 hover:text-navy-900 transition duration-500 shadow-xl"
            >
               Apply for Residency
            </button>
        </div>
      </section>
    </div>
  );
};

export default About;