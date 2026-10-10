import React, { useState } from 'react';
import Layout from './components/Layout';
import Home from './pages/Home';
import Apartments from './pages/Apartments';
import Booking from './pages/Booking';
import Contact from './pages/Contact';
import About from './pages/About';
import Partners from './pages/Partners';
import VoiceAgent from './components/VoiceAgent';
import { AppRoute } from './types';
import { ArrowRight, Headphones } from 'lucide-react';

const App: React.FC = () => {
  const [route, setRoute] = useState<AppRoute>(AppRoute.HOME);
  const [hasEntered, setHasEntered] = useState(false);

  const handleNavigate = (newRoute: AppRoute) => {
    setRoute(newRoute);
    window.scrollTo(0, 0);
  };

  const renderPage = () => {
    switch (route) {
      case AppRoute.HOME:
        return <Home onNavigate={handleNavigate} />;
      case AppRoute.APARTMENTS:
        return <Apartments onNavigate={handleNavigate} />;
      case AppRoute.BOOKING:
        return <Booking />;
      case AppRoute.CONTACT:
        return <Contact />;
      case AppRoute.ABOUT:
        return <About />;
      case AppRoute.PARTNERS:
        return <Partners />;
      default:
        return <Home onNavigate={handleNavigate} />;
    }
  };

  const handleEnterResidence = async () => {
    // 1) Unlock audio (user gesture)
    try {
      const AudioContextClass = (window as any).AudioContext || (window as any).webkitAudioContext;
      if (AudioContextClass) {
        const ctx = new AudioContextClass();
        await ctx.resume().catch(() => {});
        await ctx.close().catch(() => {});
      }
    } catch {}

    // 2) Mark that a user gesture happened (persisted so VoiceAgent can see it on mount)
    (window as any).__TOPSUITES_USER_GESTURE__ = Date.now();

    // 3) Mount the app (VoiceAgent will now exist)
    setHasEntered(true);

    // 4) Fire the event AFTER mount (next tick)
    setTimeout(() => {
      window.dispatchEvent(new Event("topsuites:user-gesture"));
    }, 0);
  };

  if (!hasEntered) {
    return (
      <div className="fixed inset-0 z-50 bg-navy-900 flex items-center justify-center p-6 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="hero-1.jpg" alt="Bg" className="w-full h-full object-cover opacity-30 scale-105 blur-lg" />
          <div className="absolute inset-0 bg-navy-900/60" />
        </div>

        <div className="relative z-10 max-w-xl w-full text-center animate-scale-in">
          <div className="mb-10 inline-block">
            <div className="w-24 h-24 sm:w-28 sm:h-28 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full flex items-center justify-center p-4 mx-auto mb-6 shadow-2xl">
              <img src="logo.png" alt="Logo" className="w-full h-full object-contain drop-shadow-lg" />
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-serif text-white mb-2 tracking-tight">Top Suites</h1>
            <div className="h-1 w-24 bg-gold-500 mx-auto mt-6"></div>
          </div>

          <p className="text-white/70 text-lg font-light mb-12 max-w-sm mx-auto leading-relaxed">
            The premier residence for Nigeria's next generation of leaders.
          </p>

          <div className="space-y-4">
            <button
              onClick={handleEnterResidence}
              className="group relative w-full max-w-xs mx-auto bg-white text-navy-900 py-5 font-bold uppercase tracking-[0.2em] text-xs hover:bg-gold-500 hover:text-white transition-all duration-500 flex items-center justify-center gap-3 overflow-hidden"
            >
              <span className="relative z-10">Enter Residence</span>
              <ArrowRight className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition" />
              <div className="absolute inset-0 bg-navy-900 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500 -z-0 opacity-10"></div>
            </button>

            <div className="flex items-center justify-center gap-2 text-gold-500/60 text-[10px] uppercase tracking-widest font-bold">
              <Headphones className="w-3 h-3" />
              <span>Audio Experience Enabled</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <Layout onNavigate={handleNavigate} currentRoute={route}>
        {renderPage()}
      </Layout>

      {/* AutoStart opens the widget. Greeting will fire immediately after the Enter click gesture. */}
      <VoiceAgent autoStart={true} />
    </>
  );
};

export default App;