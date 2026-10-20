import React from 'react';
import { Phone, Mail, MapPin, MessageCircle, ArrowUpRight } from 'lucide-react';
import { COMPANY_ADDRESS, CONTACT_EMAIL, CONTACT_PHONE, CONTACT_PHONE_2, CONTACT_WHATSAPP, CONTACT_WHATSAPP_2, LOCAL_PHONE_1, LOCAL_PHONE_2 } from '../constants';

const Contact: React.FC = () => {
    return (
        <div className="bg-navy-50 min-h-screen py-16 sm:py-24">
            <div className="container mx-auto px-6">
                <div className="text-center mb-20">
                    <h1 className="text-4xl sm:text-5xl font-serif font-medium text-navy-900 mb-3 sm:mb-4">Contact Us</h1>
                    <p className="text-slate-500 font-light text-base sm:text-lg max-w-xl mx-auto">
                        Whether you are ready to book or just have a few questions, our team is ready to assist you.
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-16 items-start">
                    {/* Map Side */}
                    <div className="bg-white p-2 shadow-2xl rounded-sm">
                        <div className="relative h-[420px] sm:h-[600px] w-full overflow-hidden group">
                            <img 
                                src="map-location.png" 
                                alt="Map of TopSuites Apartments Abeokuta, 16 Irepolodun CDA, Oluwo, Onikolobo, Abeokuta" 
                                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition duration-700" loading="lazy" decoding="async"
                                onError={(e) => { (e.target as HTMLImageElement).src = 'https://picsum.photos/800/800?grayscale'; }}
                            />
                            <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-navy-900/90 to-transparent">
                                 <a 
                                    href="https://maps.app.goo.gl/5uZucS631itPMe4GA" 
                                    target="_blank" 
                                    rel="noreferrer"
                                    className="inline-flex items-center gap-2 text-white hover:text-gold-400 transition font-bold uppercase tracking-widest text-xs border-b border-transparent hover:border-gold-400 pb-1"
                                >
                                    Open in Google Maps <ArrowUpRight className="w-4 h-4" />
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Info Side */}
                    <div className="space-y-8">
                        <div className="bg-white p-10 shadow-sm hover:shadow-lg transition duration-500 border-l-2 border-navy-900 rounded-sm">
                            <div className="flex items-start gap-6">
                                <div className="mt-1">
                                    <MapPin className="w-6 h-6 text-gold-500" />
                                </div>
                                <div>
                                    <h3 className="font-serif text-2xl text-navy-900 mb-2">Visit Us</h3>
                                    <p className="text-slate-500 leading-relaxed font-light">{COMPANY_ADDRESS}</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white p-10 shadow-sm hover:shadow-lg transition duration-500 border-l-2 border-gold-500 rounded-sm">
                             <div className="flex items-start gap-6">
                                <div className="mt-1">
                                    <MessageCircle className="w-6 h-6 text-gold-500" />
                                </div>
                                <div>
                                    <h3 className="font-serif text-2xl text-navy-900 mb-4">WhatsApp Inquiries</h3>
                                    <div className="space-y-2">
                                        <a href={`https://wa.me/${CONTACT_WHATSAPP}`} className="block text-slate-600 hover:text-navy-900 transition font-mono">{CONTACT_PHONE} (WhatsApp)</a>
                                        <a href={`https://wa.me/${CONTACT_WHATSAPP_2}`} className="block text-slate-600 hover:text-navy-900 transition font-mono">{CONTACT_PHONE_2} (WhatsApp)</a>
                                    </div>
                                    <p className="text-xs text-slate-400 mt-4 uppercase tracking-widest">Available for Chat 24/7</p>
                                </div>
                            </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-8">
                             <div className="bg-white p-8 shadow-sm hover:shadow-lg transition duration-500 rounded-sm">
                                <Phone className="w-6 h-6 text-navy-900 mb-4" />
                                <h3 className="font-bold text-navy-900 mb-2">Local Support</h3>
                                <p className="text-slate-500 font-mono text-sm">{LOCAL_PHONE_1}</p>
                                <p className="text-slate-500 font-mono text-sm">{LOCAL_PHONE_2}</p>
                            </div>
                            
                            <div className="bg-white p-8 shadow-sm hover:shadow-lg transition duration-500 rounded-sm">
                                <Mail className="w-6 h-6 text-navy-900 mb-4" />
                                <h3 className="font-bold text-navy-900 mb-2">Email Us</h3>
                                <p className="text-slate-500 text-sm">{CONTACT_EMAIL}</p>
                                <p className="text-xs text-slate-400 mt-2">Response within 24h</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;