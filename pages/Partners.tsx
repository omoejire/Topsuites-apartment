
import React from 'react';
import { Award, Building2, Handshake, CheckCircle } from 'lucide-react';
import { COMPANY_NAME, CONTACT_EMAIL } from '../constants';

const Partners: React.FC = () => {
  return (
    <div className="bg-white min-h-screen pt-40 pb-24 font-sans">
      <div className="container mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="max-w-3xl mb-32">
          <p className="text-gold-500 font-bold uppercase tracking-[0.4em] text-[10px] mb-6">Strategic Alliances</p>
          <h1 className="text-6xl md:text-8xl font-serif text-navy-900 mb-10 leading-[0.9] tracking-tighter">
            Ecosystem of <br/><span className="italic text-slate-400">Excellence.</span>
          </h1>
          <p className="text-navy-900/60 text-xl font-light leading-relaxed max-w-2xl">
            We partner with University NYSC coordinators and local businesses to deliver a premium residency experience in Abeokuta.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-3 gap-12 mb-40 border-y border-navy-50 py-20">
          <div>
            <p className="text-4xl font-serif text-navy-900 mb-2">9+ Years</p>
            <p className="text-xs uppercase tracking-widest text-gold-600 font-bold">Operational History</p>
          </div>
          <div>
            <p className="text-4xl font-serif text-navy-900 mb-2">24/7</p>
            <p className="text-xs uppercase tracking-widest text-gold-600 font-bold">Security Uptime</p>
          </div>
          <div>
            <p className="text-4xl font-serif text-navy-900 mb-2">95%</p>
            <p className="text-xs uppercase tracking-widest text-gold-600 font-bold">Occupancy Rate</p>
          </div>
        </div>

        {/* Partnership Types */}
        <div className="grid lg:grid-cols-2 gap-24 items-center mb-40">
           <div className="space-y-12">
             <div className="flex gap-8">
               <Award className="w-12 h-12 text-gold-500 shrink-0" />
               <div>
                 <h3 className="text-2xl font-serif text-navy-900 mb-3">NYSC & University Liaison</h3>
                 <p className="text-slate-500 font-light leading-relaxed">
                   We provide a trusted "Safe Haven" for Youth Corpers arriving in Abeokuta, ensuring a smooth transition into their service year.
                 </p>
               </div>
             </div>
             <div className="flex gap-8">
               <Building2 className="w-12 h-12 text-gold-500 shrink-0" />
               <div>
                 <h3 className="text-2xl font-serif text-navy-900 mb-3">Corporate Housing</h3>
                 <p className="text-slate-500 font-light leading-relaxed">
                   Preferred rates for firms requiring secure, high-standard accommodation for their junior professionals.
                 </p>
               </div>
             </div>
           </div>
           
           <div className="bg-navy-900 p-16 text-white relative shadow-2xl overflow-hidden">
             <Handshake className="absolute -bottom-10 -right-10 w-48 h-48 text-white/5" />
             <h2 className="text-3xl font-serif mb-8">Discuss a Collaboration</h2>
             <p className="text-white/60 font-light mb-10 leading-relaxed">
               Interested in partnering with {COMPANY_NAME}? Our management team reviews all strategic proposals within 48 hours.
             </p>
             <div className="space-y-4 mb-12">
               {["Priority Placement Agreements", "Brand Collaborations", "Facility Maintenance Alliances"].map((item, i) => (
                 <div key={i} className="flex items-center gap-3 text-sm font-light text-white/80">
                   <CheckCircle className="w-4 h-4 text-gold-500" /> {item}
                 </div>
               ))}
             </div>
             <a 
               href={`mailto:${CONTACT_EMAIL}`}
               className="inline-block bg-gold-500 text-white px-10 py-5 font-bold uppercase tracking-widest text-[10px] hover:bg-white hover:text-navy-900 transition-all duration-500"
             >
               Contact Management Desk
             </a>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Partners;
