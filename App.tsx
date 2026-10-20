import React, { useEffect, useState } from 'react';
import Layout from './components/Layout';
import Home from './pages/Home';
import Apartments from './pages/Apartments';
import Booking from './pages/Booking';
import Contact from './pages/Contact';
import About from './pages/About';
import Partners from './pages/Partners';
import NyscGuide from './pages/NyscGuide';
import VoiceAgent from './components/VoiceAgent';
import AyoPrompt from './components/AyoPrompt';
import { AppRoute } from './types';
import { applyRouteMetaToDocument, routeFromPath } from './routeMeta';

// Delay before the Ayo prompt bubble appears. Ayo never auto-plays voice:
// browsers block audio until the visitor interacts, so the greeting waits for a tap.
const AYO_PROMPT_DELAY_MS = 6000;
const AYO_PROMPT_DISMISSED_KEY = 'topsuites:ayo-prompt-dismissed';

const readPromptDismissed = (): boolean => {
  try {
    return sessionStorage.getItem(AYO_PROMPT_DISMISSED_KEY) === '1';
  } catch {
    return false;
  }
};

const rememberPromptDismissed = () => {
  try {
    sessionStorage.setItem(AYO_PROMPT_DISMISSED_KEY, '1');
  } catch {}
};

interface AppProps {
  /** Set when pre-rendering at build time (no window); in the browser the route comes from the URL. */
  initialRoute?: AppRoute;
}

const App: React.FC<AppProps> = ({ initialRoute }) => {
  const [route, setRoute] = useState<AppRoute>(
    () => initialRoute ?? routeFromPath(window.location.pathname) ?? AppRoute.HOME
  );
  const [ayoActivated, setAyoActivated] = useState(false);
  const [ayoOpen, setAyoOpen] = useState(false);
  const [showAyoPrompt, setShowAyoPrompt] = useState(false);

  // Normalise known variants (/about/, /about/index.html, /index.html) to the canonical path,
  // and follow the browser's back/forward buttons.
  useEffect(() => {
    const initial = routeFromPath(window.location.pathname);
    if (initial && window.location.pathname !== initial) {
      window.history.replaceState(null, '', initial + window.location.search + window.location.hash);
    }

    const onPopState = () => {
      setRoute(routeFromPath(window.location.pathname) ?? AppRoute.HOME);
      window.scrollTo(0, 0);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    applyRouteMetaToDocument(route);
  }, [route]);

  useEffect(() => {
    if (readPromptDismissed()) return;
    const timer = window.setTimeout(() => setShowAyoPrompt(true), AYO_PROMPT_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, []);

  // Once the visitor has found Ayo themselves, the prompt is no longer needed.
  useEffect(() => {
    if (ayoOpen) setShowAyoPrompt(false);
  }, [ayoOpen]);

  // Tell VoiceAgent to greet. This runs after VoiceAgent's own effects (child effects run first),
  // so its "topsuites:user-gesture" listener is already registered with autoStart=true.
  useEffect(() => {
    if (ayoActivated) window.dispatchEvent(new Event('topsuites:user-gesture'));
  }, [ayoActivated]);

  const handleNavigate = (newRoute: AppRoute) => {
    if (window.location.pathname !== newRoute) {
      window.history.pushState(null, '', newRoute);
    }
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
        return <About onNavigate={handleNavigate} />;
      case AppRoute.PARTNERS:
        return <Partners />;
      case AppRoute.NYSC_GUIDE:
        return <NyscGuide onNavigate={handleNavigate} />;
      default:
        return <Home onNavigate={handleNavigate} />;
    }
  };

  // The tap on the prompt is the user gesture the browser needs before Ayo can speak.
  const handleAyoPromptTap = async () => {
    setShowAyoPrompt(false);
    rememberPromptDismissed();

    // 1) Unlock audio (user gesture)
    try {
      const AudioContextClass = (window as any).AudioContext || (window as any).webkitAudioContext;
      if (AudioContextClass) {
        const ctx = new AudioContextClass();
        await ctx.resume().catch(() => {});
        await ctx.close().catch(() => {});
      }
    } catch {}

    // 2) Mark that a user gesture happened
    (window as any).__TOPSUITES_USER_GESTURE__ = Date.now();

    // 3) Switch VoiceAgent into autoStart mode (opens the panel); the effect above then fires the greeting
    setAyoActivated(true);
  };

  const handleAyoPromptDismiss = () => {
    setShowAyoPrompt(false);
    rememberPromptDismissed();
  };

  return (
    <>
      <Layout onNavigate={handleNavigate} currentRoute={route}>
        {renderPage()}
      </Layout>

      {showAyoPrompt && !ayoOpen && (
        <AyoPrompt onOpen={handleAyoPromptTap} onDismiss={handleAyoPromptDismiss} />
      )}

      <VoiceAgent autoStart={ayoActivated} onOpenChange={setAyoOpen} />
    </>
  );
};

export default App;
