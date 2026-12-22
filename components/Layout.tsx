import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Mail, MapPin, Instagram, Facebook, GraduationCap } from 'lucide-react';
import { AppRoute } from '../types';
import { COMPANY_NAME, COMPANY_ADDRESS, CONTACT_EMAIL, CONTACT_PHONE, CONTACT_PHONE_2 } from '../constants';

interface LayoutProps {
  children: React.ReactNode;
  onNavigate: (route: AppRoute) => void;
  currentRoute: AppRoute;
}

const Layout: React.FC<LayoutProps> = ({ children, onNavigate, currentRoute }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', route: AppRoute.HOME },
    { label: 'Suites', route: AppRoute.APARTMENTS },
    { label: 'About', route: AppRoute.ABOUT },
    { label: 'Partners', route: AppRoute.PARTNERS },
    { label: 'Contact', route: AppRoute.CONTACT },
  ];

  const handleNav = (route: AppRoute) => {
    onNavigate(route);
    setIsMobileMenuOpen(false);
  };

  // Real links (crawlable, open-in-new-tab works); plain left-clicks navigate in-app.
  const linkProps = (route: AppRoute) => ({
    href: route,
    'aria-current': currentRoute === route ? ('page' as const) : undefined,
    onClick: (e: React.MouseEvent<HTMLAnchorElement>) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      handleNav(route);
    },
  });

  return (
    <div className="min-h-screen flex flex-col bg-navy-50 font-sans text-slate-800">
      {/* Top Bar */}
      <div className="bg-navy-900 text-white py-3 text-[11px] md:text-xs tracking-widest uppercase border-b border-white/5 relative z-50">
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2 hover:text-gold-500 transition cursor-pointer">
              <Phone className="w-3 h-3" /> {CONTACT_PHONE}
            </span>
            <span className="hidden md:flex items-center gap-2 hover:text-gold-500 transition cursor-pointer">
              <Mail className="w-3 h-3" /> {CONTACT_EMAIL}
            </span>
            <a {...linkProps(AppRoute.NYSC_GUIDE)} className="flex items-center gap-2 text-gold-400 font-bold hover:text-white transition cursor-pointer">
              <GraduationCap className="w-3.5 h-3.5" />
              <span className="md:hidden">Corper Guide</span>
              <span className="hidden md:inline">NYSC Corper Housing Guide</span>
            </a>
          </div>
          <div className="flex items-center gap-6">
             <span className="hidden md:flex items-center gap-2">
               <MapPin className="w-3 h-3" /> Abeokuta, Ogun State
             </span>
             <div className="flex gap-4">
                 <Facebook className="w-3.5 h-3.5 hover:text-gold-500 cursor-pointer transition" />
                 <Instagram className="w-3.5 h-3.5 hover:text-gold-500 cursor-pointer transition" />
             </div>
          </div>
        </div>
      </div>

      {/* Navbar */}
      <nav className={`sticky top-0 z-40 w-full transition-all duration-500 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-xl py-0' : 'bg-transparent py-0'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center h-20 md:h-28">
          
          {/* Branding Banner */}
          <div 
            className="flex items-center cursor-pointer group h-full relative" 
            onClick={() => handleNav(AppRoute.HOME)}
          >
             <div className={`
                flex items-center bg-white shadow-2xl border-b-4 border-gold-500 h-full transition-all duration-700 transform origin-left
                ${scrolled ? 'px-6 sm:px-8 pr-12 sm:pr-20 scale-90' : 'px-6 sm:px-10 pr-24 sm:pr-40 min-w-0 scale-100'}
             `}>
                <div className="shrink-0">
                    <img 
                        src="logo.png" 
                        alt="TopSuites Apartments logo" 
                        className={`logo-enhanced object-contain transition-all duration-500 ${scrolled ? 'h-10' : 'h-16'}`} 
                    />
                </div>
                
                <div className="flex flex-col border-l border-navy-100 ml-4 sm:ml-10 pl-4 sm:pl-10 whitespace-nowrap">
                    <span className={`font-serif text-navy-900 leading-none tracking-tight transition-all duration-500 ${scrolled ? 'text-xl' : 'text-3xl'}`}>
                        Top Suites
                    </span>
                    <span className={`text-[10px] uppercase tracking-[0.5em] text-gold-600 font-bold transition-all duration-500 mt-2 ${scrolled ? 'opacity-0 h-0 overflow-hidden' : 'opacity-100'}`}>
                        Apartments
                    </span>
                </div>
             </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-12">
            {navItems.map((item) => (
              <a
                key={item.route}
                {...linkProps(item.route)}
                className={`text-xs font-bold uppercase tracking-[0.2em] transition-all duration-300 relative group py-2 ${
                  currentRoute === item.route ? 'text-gold-600' : 'text-navy-900 hover:text-gold-600'
                }`}
              >
                {item.label}
                <span className={`absolute bottom-0 left-0 h-0.5 bg-gold-500 transition-all duration-300 ${currentRoute === item.route ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
              </a>
            ))}
            <a
                {...linkProps(AppRoute.BOOKING)}
                className="bg-navy-900 text-white px-10 py-4 text-[10px] font-bold uppercase tracking-[0.3em] hover:bg-gold-500 hover:text-navy-900 transition-all duration-500 shadow-xl"
            >
              Inquire Now
            </a>
          </div>

          <button 
            className="lg:hidden text-navy-900 p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="fixed inset-0 bg-white z-[60] flex flex-col justify-center items-center lg:hidden px-6 animate-fade-in">
            <button 
              onClick={() => setIsMobileMenuOpen(false)}
              className="absolute top-8 right-8 p-4 text-navy-900"
            >
              <X className="w-10 h-10" />
            </button>
            <div className="flex flex-col space-y-10 text-center">
              {navItems.map((item) => (
                <a
                  key={item.route}
                  {...linkProps(item.route)}
                  className={`font-serif text-5xl tracking-tight transition-all duration-300 ${
                      currentRoute === item.route ? 'text-gold-600 italic' : 'text-navy-900'
                  }`}
                >
                  {item.label}
                </a>
              ))}
              <a
                  {...linkProps(AppRoute.BOOKING)}
                  className="bg-gold-500 text-white px-12 py-5 font-bold uppercase tracking-[0.3em] text-xs shadow-2xl mt-8"
              >
                  Book Viewing
              </a>
            </div>
          </div>
        )}
      </nav>

      <main className="flex-grow">{children}</main>

      {/* Footer */}
      <footer className="bg-navy-900 text-white pt-24 pb-12 border-t-8 border-gold-500">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-16 mb-20">
            <div className="col-span-1 space-y-8">
              <div className="bg-white p-4 inline-block shadow-2xl rounded-sm">
                  <img src="logo.png" alt="Top Suites" className="logo-enhanced h-12 object-contain" />
              </div>
              <p className="text-white/60 text-sm leading-8 font-light max-w-xs">
                Excellence in youth accommodation. Providing a sanctuary of security and inspiration for the leaders of tomorrow.
              </p>
            </div>

            <div className="col-span-1">
              <h3 className="text-gold-500 font-serif font-bold text-xl mb-10">Directory</h3>
              <ul className="space-y-5 text-white/50 text-sm font-light uppercase tracking-widest">
                <li><a {...linkProps(AppRoute.HOME)} className="cursor-pointer hover:text-gold-500 transition">Residency</a></li>
                <li><a {...linkProps(AppRoute.APARTMENTS)} className="cursor-pointer hover:text-gold-500 transition">The Suites</a></li>
                <li><a {...linkProps(AppRoute.PARTNERS)} className="cursor-pointer hover:text-gold-500 transition">Partnerships</a></li>
                <li><a {...linkProps(AppRoute.NYSC_GUIDE)} className="cursor-pointer hover:text-gold-500 transition">Corper Housing Guide</a></li>
                <li><a {...linkProps(AppRoute.BOOKING)} className="cursor-pointer hover:text-gold-500 transition">Applications</a></li>
              </ul>
            </div>

            <div className="col-span-1 md:col-span-2">
              <h3 className="text-gold-500 font-serif font-bold text-xl mb-10">Inquiries</h3>
              <div className="grid md:grid-cols-2 gap-10 text-sm text-white/60 font-light">
                <div className="space-y-6">
                    <div className="flex items-start gap-4">
                        <MapPin className="w-5 h-5 text-gold-500 shrink-0 mt-1" />
                        <p>{COMPANY_ADDRESS}</p>
                    </div>
                    <div className="flex items-start gap-4">
                        <Mail className="w-5 h-5 text-gold-500 shrink-0 mt-1" />
                        <p className="font-mono">{CONTACT_EMAIL}</p>
                    </div>
                </div>
                <div className="space-y-6">
                    <div className="flex items-start gap-4">
                        <Phone className="w-5 h-5 text-gold-500 shrink-0 mt-1" />
                        <div className="font-mono">
                            <p className="text-white mb-2 text-xs uppercase tracking-widest font-sans">Priority WhatsApp</p>
                            <p>{CONTACT_PHONE}</p>
                            <p>{CONTACT_PHONE_2}</p>
                        </div>
                    </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="border-t border-white/10 pt-10 flex flex-col md:flex-row justify-between items-center gap-6 text-white/30 text-[10px] uppercase tracking-[0.4em] font-bold">
            <p>&copy; 2025 {COMPANY_NAME}. All rights reserved.</p>
            <div className="flex gap-8">
                <span className="hover:text-gold-500 cursor-pointer transition">Privacy Protocol</span>
                <span className="hover:text-gold-500 cursor-pointer transition">Terms of Service</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;