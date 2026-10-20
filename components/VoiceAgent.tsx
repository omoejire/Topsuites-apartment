import React, { useEffect, useMemo, useRef, useState } from "react";
import { Mic, MicOff, X, Sparkles, AlertCircle, RefreshCw, Volume2 } from "lucide-react";

type AgentStatus = "idle" | "opening" | "listening" | "thinking" | "speaking" | "error";

interface VoiceAgentProps {
  autoStart?: boolean;
  /** Called whenever the panel opens or closes. */
  onOpenChange?: (open: boolean) => void;
}

const AYO_API_URL = "/api/ayo";

// Push-to-talk: manual mic click starts listening, but it auto-stops after a short time.
const LISTEN_MAX_MS = 15000; // 8s max per mic tap (prevents “stuck listening”)

// IMPORTANT: greeting prompt stays generic; the *exact premium intro* should be enforced in Lambda SYSTEM prompt.
const GREETING_PROMPT =
  //"Greet the visitor with your standard premium welcome for Top Suites, then ask how you may assist.";
  "Introduce yourself briefly and welcome the visitor. Mention Top Suites offers private apartments for NYSC Youth Corpers: secured, solar-powered, UK-standard living in Abeokuta. End by asking how you may assist.";

const QUICK_ACTIONS = [
  { label: "Pricing", prompt: "Please share the official pricing for Top Suites for 10 months." },
  { label: "Suites", prompt: "Please describe the available suite types and who each is best for." },
  { label: "Book a Viewing", prompt: "I would like to book a viewing. Please guide me." },
  { label: "Location", prompt: "Where is Top Suites located? Please share the full address." },
];

function getSpeechRecognitionCtor(): any {
  if (typeof window === "undefined") return null; // build-time pre-render
  const w = window as any;
  return w.SpeechRecognition || w.webkitSpeechRecognition || null;
}

function safeStopRecognition(recognition: any) {
  try {
    recognition?.stop?.();
  } catch {}
  try {
    recognition?.abort?.();
  } catch {}
}

export default function VoiceAgent({ autoStart = false, onOpenChange }: VoiceAgentProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    onOpenChange?.(open);
  }, [open, onOpenChange]);
  const [status, setStatus] = useState<AgentStatus>("idle");
  const [error, setError] = useState<string | null>(null);
  const [lastUserText, setLastUserText] = useState("");
  const [lastAyoText, setLastAyoText] = useState("");

  const canRecognize = useMemo(() => !!getSpeechRecognitionCtor(), []);

  // ----- refs to avoid stale closures / races -----
  const isClosingRef = useRef(false);

  const statusRef = useRef<AgentStatus>("idle");
  useEffect(() => {
    statusRef.current = status;
  }, [status]);

  const greetedRef = useRef(false);
  const greetInFlightRef = useRef(false);
  const pendingAutoGreetRef = useRef(false);

  const recognitionRef = useRef<any>(null);
  const listeningWantedRef = useRef(false);
  const listenStartInFlightRef = useRef(false);
  const resultReceivedThisCycleRef = useRef(false);

  // Push-to-talk listen session timeout
  const listenTimeoutRef = useRef<number | null>(null);

  // NEW: control whether we auto-start listening after Ayo finishes speaking.
  // For your requirement: after the intro greeting, do NOT auto-listen; require manual click.
  // Default behaviour: require manual mic click to listen (push-to-talk).
  // We still keep the toggle so you can re-enable auto-conversation later if desired.
  const autoListenAfterSpeakRef = useRef(false);

  // Keep a handle to the current audio so we can interrupt it.
  const currentAudioRef = useRef<HTMLAudioElement | null>(null);

  const clearListenTimeout = () => {
    if (listenTimeoutRef.current) {
      window.clearTimeout(listenTimeoutRef.current);
      listenTimeoutRef.current = null;
    }
  };

  const setSafeStatus = (s: AgentStatus) => {
    if (!isClosingRef.current) setStatus(s);
  };

  // ----- hard interrupt: stop listening + stop speech -----
  const interruptAll = () => {
    // stop mic
    clearListenTimeout();
    listeningWantedRef.current = false;
    safeStopRecognition(recognitionRef.current);
    recognitionRef.current = null;

    // stop audio
    const a = currentAudioRef.current;
    if (a) {
      try {
        a.pause();
        a.currentTime = 0;
      } catch {}
    }
    currentAudioRef.current = null;

    // also cancel any browser TTS if anything used it elsewhere
    window.speechSynthesis?.cancel?.();

    setSafeStatus("idle");
  };

  const close = async () => {
    isClosingRef.current = true;
    interruptAll();
    setOpen(false);
    setError(null);
    setStatus("idle");
    isClosingRef.current = false;
  };

  // ----- audio playback with interrupt support -----
  const playBase64Audio = async (base64: string, mimeType = "audio/mpeg"): Promise<void> => {
    return new Promise((resolve, reject) => {
      try {
        // stop any existing audio before starting new one
        const prev = currentAudioRef.current;
        if (prev) {
          try {
            prev.pause();
            prev.currentTime = 0;
          } catch {}
        }

        const audio = new Audio(`data:${mimeType};base64,${base64}`);
        currentAudioRef.current = audio;

        audio.onended = () => {
          if (currentAudioRef.current === audio) currentAudioRef.current = null;
          resolve();
        };
        audio.onerror = () => {
          if (currentAudioRef.current === audio) currentAudioRef.current = null;
          reject(new Error("Audio playback failed"));
        };

        // NOTE: may throw NotAllowedError if no user gesture
        audio.play().catch((e) => {
          if (currentAudioRef.current === audio) currentAudioRef.current = null;
          reject(e);
        });
      } catch (e) {
        reject(e);
      }
    });
  };

  // ----- API call -----
  const callAyo = async (
    prompt: string,
    options?: {
      playAudio?: boolean;
      internal?: boolean;
      /**
       * NEW: if false, do NOT auto-start listening after Ayo speaks.
       * Use this for the greeting so the widget ends in Ready (idle) and requires manual mic click.
       */
      autoListenAfterSpeak?: boolean;
    }
  ) => {
    setError(null);
    if (!options?.internal) setLastUserText(prompt);

    // stop listening while we process (prevents recognition fighting playback)
    listeningWantedRef.current = false;
    safeStopRecognition(recognitionRef.current);

    setSafeStatus("thinking");

    const res = await fetch(AYO_API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt }),
    });

    const raw = await res.text();
    let data: any;
    try {
      data = JSON.parse(raw);
    } catch {
      data = { answerText: raw };
    }

    if (!res.ok) {
      throw new Error(data?.error || data?.message || `Ayo API error: ${res.status}`);
    }

    const answerText = String(data?.answerText || data?.answer || "").trim();
    const audioBase64 = data?.audioBase64 ? String(data.audioBase64) : "";
    const audioMimeType = data?.audioMimeType ? String(data.audioMimeType) : "audio/mpeg";

    setLastAyoText(answerText);

    if (options?.playAudio !== false && audioBase64) {
      setSafeStatus("speaking");

      try {
        await playBase64Audio(audioBase64, audioMimeType);
      } catch (e: any) {
        // Autoplay blocked -> show tap-to-start and exit gracefully (no double voice)
        const msg = String(e?.message || "");
        const blocked =
          msg.includes("NotAllowedError") ||
          msg.includes("play()") ||
          msg.includes("gesture") ||
          msg.includes("Audio playback");

        if (blocked) {
          pendingAutoGreetRef.current = true;
          setSafeStatus("idle");
          return;
        }

        throw e;
      }
    }

    // After Ayo speaks:
    // OLD: always auto-turn to listening.
    // NEW: only auto-listen if allowed (default true), AND recognition available.
    // Default to NO auto-listen after Ayo speaks.
    // This ensures Quick Actions (Pricing/Location/Suites) return to Ready instead of Listening.
    const shouldAutoListen = options?.autoListenAfterSpeak ?? false;

    if (!isClosingRef.current) {
      setSafeStatus("idle");

      if (canRecognize && shouldAutoListen && autoListenAfterSpeakRef.current) {
        listeningWantedRef.current = true;
        // slight natural pause
        setTimeout(() => {
          if (!isClosingRef.current && listeningWantedRef.current) startListening();
        }, 500);
      } else {
        // Ensure we are not left in a listening loop.
        listeningWantedRef.current = false;
        safeStopRecognition(recognitionRef.current);
        recognitionRef.current = null;
      }
    }
  };

  // ----- greeting -----
  const openAndGreet = async () => {
    if (greetedRef.current) return;
    if (greetInFlightRef.current) return;

    greetInFlightRef.current = true;
    setError(null);
    setOpen(true);
    setSafeStatus("opening");

    // stop everything before greeting
    interruptAll();

    try {
      // KEY CHANGE: greeting should NOT auto-start listening afterwards.
      await callAyo(GREETING_PROMPT, { playAudio: true, internal: true, autoListenAfterSpeak: false });

      greetedRef.current = true;
      pendingAutoGreetRef.current = false;

      // End in Ready mode (idle). User must click mic to start listening.
      setSafeStatus("idle");
      listeningWantedRef.current = false;
    } catch (e: any) {
      console.error("[Ayo] greet failed:", e);
      pendingAutoGreetRef.current = true;
      setSafeStatus("idle");
    } finally {
      greetInFlightRef.current = false;
    }
  };

  // ----- recognition loop (stable) -----
  const startListening = async () => {
    if (isClosingRef.current) return;
    if (!canRecognize) return;

    // avoid overlapping start attempts
    if (listenStartInFlightRef.current) return;
    listenStartInFlightRef.current = true;

    try {
      setError(null);

      const Ctor = getSpeechRecognitionCtor();
      if (!Ctor) {
        setError("Voice input is not supported in this browser. Please use Chrome or Edge.");
        setSafeStatus("error");
        return;
      }

      // if Ayo is speaking/thinking, do not start listening
      if (statusRef.current === "speaking" || statusRef.current === "thinking" || statusRef.current === "opening") {
        return;
      }

      // stop any previous session cleanly
      safeStopRecognition(recognitionRef.current);
      recognitionRef.current = null;

      const recognition = new Ctor();
      recognitionRef.current = recognition;

      // mark we want listening
      listeningWantedRef.current = true;
      resultReceivedThisCycleRef.current = false;

      // Push-to-talk: hard stop after LISTEN_MAX_MS even if SpeechRecognition gets stuck
      clearListenTimeout();
      listenTimeoutRef.current = window.setTimeout(() => {
        if (!isClosingRef.current && statusRef.current === "listening") {
          stopListening();
        }
      }, LISTEN_MAX_MS);

      recognition.lang = "en-GB";
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;
      recognition.continuous = false;

      recognition.onstart = () => {
        if (isClosingRef.current) return;
        setSafeStatus("listening");
      };

      recognition.onerror = (ev: any) => {
        if (isClosingRef.current) return;

        const code = ev?.error || "";

        // normal silence timeout → end session (push-to-talk)
        if (code === "no-speech" || code === "aborted") {
          stopListening();
          return;
        }

        if (code === "audio-capture") {
          setError("Microphone is unavailable. Close other apps using the mic, then try again.");
          setSafeStatus("error");
          listeningWantedRef.current = false;
          return;
        }

        if (code === "not-allowed" || code === "service-not-allowed") {
          setError("Microphone permission is blocked. Please allow mic access for this site and reload.");
          setSafeStatus("error");
          listeningWantedRef.current = false;
          return;
        }

        if (code === "network") {
          // transient speech service issue
          setError("Voice service temporarily unavailable. Retrying...");
          setSafeStatus("idle");
          if (listeningWantedRef.current) {
            setTimeout(() => {
              if (!isClosingRef.current && listeningWantedRef.current) startListening();
            }, 1200);
          }
          return;
        }

        setError(`Microphone input error: ${code || "unknown"}`);
        setSafeStatus("error");
        listeningWantedRef.current = false;
      };

      recognition.onresult = async (ev: any) => {
        if (isClosingRef.current) return;

        resultReceivedThisCycleRef.current = true;

        const transcript = ev?.results?.[0]?.[0]?.transcript?.trim?.() || "";
        if (!transcript) {
          setSafeStatus("idle");
          if (listeningWantedRef.current) {
            setTimeout(() => {
              if (!isClosingRef.current && listeningWantedRef.current) startListening();
            }, 700);
          }
          return;
        }

        try {
          // Push-to-talk: after Ayo responds, return to Ready (idle) and require manual mic click.
          await callAyo(transcript, { playAudio: true, internal: false, autoListenAfterSpeak: false });
        } catch (e: any) {
          console.error("[Ayo] call failed:", e);
          if (!isClosingRef.current) {
            setError(e?.message || "Ayo is momentarily unavailable.");
            setSafeStatus("error");
          }
        }
      };

      recognition.onend = () => {
        if (isClosingRef.current) return;

        // If we got a result, callAyo() will restart listening after it finishes speaking.
        if (resultReceivedThisCycleRef.current) return;

        // otherwise, it's usually silence end → end session (push-to-talk)
        if (statusRef.current === "listening") {
          stopListening();
        }
      };

      recognition.start();
    } catch {
      setError("Unable to start microphone. Please check permissions and try again.");
      setSafeStatus("error");
      listeningWantedRef.current = false;
    } finally {
      listenStartInFlightRef.current = false;
    }
  };

  const stopListening = () => {
    clearListenTimeout();
    listeningWantedRef.current = false;
    safeStopRecognition(recognitionRef.current);
    recognitionRef.current = null;
    setSafeStatus("idle");
  };

  // ----- autoStart behavior -----
  useEffect(() => {
    if (!autoStart) return;
    setOpen(true);
    pendingAutoGreetRef.current = true;
  }, [autoStart]);

  // greet on your custom “enter residence” gesture
  useEffect(() => {
    const onEnter = () => {
      if (!autoStart) return;
      if (greetedRef.current) return;
      pendingAutoGreetRef.current = true;
      openAndGreet();
    };

    window.addEventListener("topsuites:user-gesture", onEnter);
    return () => window.removeEventListener("topsuites:user-gesture", onEnter);
  }, [autoStart]);

  // Closed floating button
  if (!open) {
    return (
      <button
        onClick={openAndGreet}
        className="fixed bottom-[calc(env(safe-area-inset-bottom)+0.75rem)] right-[calc(env(safe-area-inset-right)+0.75rem)] sm:bottom-8 sm:right-8 z-50 bg-navy-900 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform duration-300 border border-gold-500/30 group"
        aria-label="Open Ayo concierge"
      >
        <div className="absolute inset-0 bg-gold-500 rounded-full opacity-0 group-hover:opacity-20 transition-opacity animate-pulse"></div>
        <div className="relative flex items-center gap-2">
          <Mic className="w-6 h-6 text-gold-500" />
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 text-xs font-bold uppercase tracking-widest whitespace-nowrap pl-0 group-hover:pl-2">
            Speak to Ayo
          </span>
        </div>
      </button>
    );
  }

  const showTapToStart = autoStart && pendingAutoGreetRef.current && !greetedRef.current;

  const busy = status === "thinking" || status === "opening";
  const speaking = status === "speaking";
  const listening = status === "listening";

  return (
    <div className="fixed bottom-[calc(env(safe-area-inset-bottom)+0.75rem)] right-[calc(env(safe-area-inset-right)+0.75rem)] sm:bottom-6 sm:right-6 z-50 w-[min(360px,calc(100vw-1.5rem))] max-h-[calc(100svh-1.5rem)] bg-navy-900 rounded-2xl shadow-2xl border border-white/10 overflow-hidden font-sans animate-slide-up flex flex-col">
      {/* Header */}
      <div className="bg-navy-800 p-4 sm:p-5 flex items-center justify-between border-b border-white/5">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-gold-500/10 flex items-center justify-center border border-gold-500/20 relative">
            <Sparkles className="w-5 h-5 text-gold-500" />
            {(status === "opening" || status === "thinking") && (
              <div className="absolute inset-0 rounded-full border-2 border-gold-500 border-t-transparent animate-spin"></div>
            )}
          </div>
          <div>
            <h3 className="font-serif text-xl text-white">Ayo</h3>
            <div className="flex items-center gap-2">
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  status === "error"
                    ? "bg-red-500"
                    : status === "listening"
                    ? "bg-green-400 animate-pulse"
                    : status === "speaking"
                    ? "bg-blue-400 animate-pulse"
                    : status === "thinking" || status === "opening"
                    ? "bg-yellow-500"
                    : "bg-white/40"
                }`}
              />
              <span className="text-[10px] uppercase tracking-widest text-white/50">
                {status === "error"
                  ? "Maintenance"
                  : status === "opening"
                  ? "Opening..."
                  : status === "listening"
                  ? "Ayo is listening"
                  : status === "thinking"
                  ? "Processing..."
                  : status === "speaking"
                  ? "Ayo is speaking"
                  : "Ready"}
              </span>
            </div>
          </div>
        </div>

        <button
          onClick={close}
          className="text-white/30 hover:text-white transition rounded-full p-2 hover:bg-white/5"
          aria-label="Close Ayo"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Body */}
      <div className="p-4 sm:p-5 bg-gradient-to-b from-navy-900 to-navy-950 overflow-y-auto">
        {showTapToStart && (
          <button
            onClick={openAndGreet}
            className="w-full mb-4 bg-gold-500 text-navy-900 py-3 rounded-xl font-bold uppercase tracking-widest text-[10px] shadow-lg"
          >
            Tap to Start Ayo (Greeting)
          </button>
        )}

        <div className="flex flex-wrap gap-2 mb-4">
          {QUICK_ACTIONS.map((a) => (
            <button
              key={a.label}
              onClick={async () => {
                // FULL interrupt: stops mic + stops Ayo speaking immediately
                interruptAll();
                try {
                  // Quick actions should NOT auto-open the mic after Ayo speaks.
                  await callAyo(a.prompt, { playAudio: true, internal: false, autoListenAfterSpeak: false });
                } catch (e: any) {
                  console.error("[Ayo] quick action failed:", e);
                  if (!isClosingRef.current) {
                    setError(e?.message || "Ayo is momentarily unavailable.");
                    setSafeStatus("error");
                  }
                }
              }}
              className="text-[10px] uppercase tracking-widest font-bold px-3 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white/90 border border-white/10"
              disabled={busy}
              title={speaking ? "This will interrupt Ayo and answer this instead" : "Ask Ayo"}
            >
              {a.label}
            </button>
          ))}
        </div>

        <div className="bg-white/5 border border-white/10 rounded-xl p-4 min-h-[120px]">
          {error ? (
            <div className="text-center py-4">
              <AlertCircle className="w-8 h-8 text-red-400 mx-auto mb-2" />
              <p className="text-white/80 text-xs font-light">{error}</p>
              <button
                onClick={() => {
                  setError(null);
                  setSafeStatus("idle");
                  // Keep in Ready mode; user can click the mic to speak.
                  listeningWantedRef.current = false;
                }}
                className="mt-3 text-[10px] bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-full inline-flex items-center gap-2 uppercase tracking-widest font-bold"
              >
                <RefreshCw className="w-3 h-3" /> Retry
              </button>
            </div>
          ) : (
            <>
              {lastUserText ? (
                <div className="mb-3">
                  <div className="text-[10px] uppercase tracking-widest text-white/50 font-bold mb-1">You</div>
                  <div className="text-white/90 text-sm font-light">{lastUserText}</div>
                </div>
              ) : (
                <div className="text-white/60 text-sm font-light">
                  Speak to Ayo for suites, pricing, location, or to book a viewing.
                </div>
              )}

              {lastAyoText && (
                <div className="mt-3 pt-3 border-t border-white/10">
                  <div className="text-[10px] uppercase tracking-widest text-gold-500 font-bold mb-1">Ayo</div>
                  <div className="text-white/90 text-sm font-light leading-relaxed">{lastAyoText}</div>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="p-4 bg-navy-950 border-t border-white/5 flex items-center justify-between">
        <div className="flex items-center gap-2 text-white/40">
          <Volume2 className="w-3 h-3" />
          <span className="text-[10px] uppercase tracking-widest">Click Speak to Ayo</span>
        </div>

        {listening ? (
          <button
            onClick={stopListening}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white transition"
            aria-label="Stop listening"
          >
            <MicOff className="w-5 h-5" />
          </button>
        ) : (
          <button
            onClick={() => {
              // If Ayo is speaking, this acts as an interrupt + start listening
              interruptAll();
              listeningWantedRef.current = true;
              startListening();
            }}
            disabled={!canRecognize || busy}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-gold-500/15 text-gold-500 hover:bg-gold-500 hover:text-navy-900 transition disabled:opacity-40"
            aria-label="Start listening"
            title={!canRecognize ? "Use Chrome or Edge for voice input" : "Speak to Ayo"}
          >
            <Mic className="w-5 h-5" />
          </button>
        )}
      </div>
    </div>
  );
}
