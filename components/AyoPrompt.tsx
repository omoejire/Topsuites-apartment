import React from 'react';
import { X } from 'lucide-react';

interface AyoPromptProps {
  onOpen: () => void;
  onDismiss: () => void;
}

// Small, non-blocking invitation to talk to Ayo. Sits to the left of the
// VoiceAgent "Speak to Ayo" button, in the same bottom band, so it does not
// cover any more of the page than that button already does.
const AyoPrompt: React.FC<AyoPromptProps> = ({ onOpen, onDismiss }) => {
  return (
    <div
      role="complementary"
      aria-label="Ayo concierge"
      className="fixed z-50 bottom-[calc(env(safe-area-inset-bottom)+0.75rem)] right-[calc(env(safe-area-inset-right)+5.25rem)] sm:bottom-8 sm:right-[6.5rem] max-w-[min(18rem,calc(100vw-6.25rem))] flex items-stretch bg-navy-900 text-white rounded-2xl shadow-2xl border border-gold-500/30 font-sans"
    >
      <button
        onClick={onOpen}
        className="flex-1 text-left pl-4 pr-1 py-2.5 text-xs leading-snug rounded-l-2xl hover:bg-white/5 transition"
      >
        <span className="font-bold text-gold-500">Hi, I'm Ayo 👋</span>{' '}
        <span className="text-white/90">Tap to ask about suites, prices or viewings.</span>
      </button>
      <button
        onClick={onDismiss}
        className="px-2.5 text-white/40 hover:text-white transition rounded-r-2xl"
        aria-label="Dismiss Ayo prompt"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};

export default AyoPrompt;
