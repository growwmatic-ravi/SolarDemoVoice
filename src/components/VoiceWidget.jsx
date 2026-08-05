import { useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, MicOff, Loader2 } from 'lucide-react';
import useVapi from '../hooks/useVapi.js';

/**
 * Status badge label & colour mapping.
 */
const STATUS_META = {
  idle: { label: 'Ready', dot: 'bg-text-secondary/40' },
  connecting: { label: 'Connecting…', dot: 'bg-yellow-400' },
  connected: { label: null, dot: 'bg-accent' }, // overridden by speakingState
  ended: { label: 'Call Ended', dot: 'bg-red-400' },
};

const SPEAKING_LABELS = {
  listening: 'Listening…',
  speaking: 'AI Speaking…',
};

/**
 * Animated waveform bars rendered during an active call.
 */
function Waveform({ volumeLevel }) {
  const bars = useMemo(() => {
    return Array.from({ length: 24 }, (_, i) => {
      const centre = 12;
      const dist = Math.abs(i - centre) / centre; // 0 → 1
      const base = 0.35 + (1 - dist) * 0.65; // taller in centre
      return { id: i, delay: i * 0.06, base };
    });
  }, []);

  return (
    <div className="flex h-10 items-end justify-center gap-[3px]">
      {bars.map((bar) => (
        <motion.div
          key={bar.id}
          className="w-[3px] rounded-full bg-accent"
          animate={{
            height: [
              `${8 + volumeLevel * bar.base * 24}px`,
              `${4 + volumeLevel * bar.base * 10}px`,
              `${8 + volumeLevel * bar.base * 24}px`,
            ],
          }}
          transition={{
            repeat: Infinity,
            duration: 0.7 + bar.delay * 0.3,
            ease: 'easeInOut',
            delay: bar.delay,
          }}
        />
      ))}
    </div>
  );
}

/**
 * VoiceWidget — The main demo section containing the Vapi voice interface.
 */
export default function VoiceWidget() {
  const { status, speakingState, volumeLevel, startCall, endCall } = useVapi();

  const isActive = status === 'connected';
  const isConnecting = status === 'connecting';

  const handleToggle = useCallback(() => {
    if (isActive || isConnecting) {
      endCall();
    } else {
      startCall();
    }
  }, [isActive, isConnecting, startCall, endCall]);

  // Determine the status label
  const statusLabel =
    status === 'connected'
      ? SPEAKING_LABELS[speakingState]
      : STATUS_META[status]?.label;
  const dotClass =
    status === 'connected'
      ? speakingState === 'speaking'
        ? 'bg-accent'
        : 'bg-green-400'
      : STATUS_META[status]?.dot;

  return (
    <section id="demo" className="relative px-6 py-28 sm:py-36">
      {/* Section heading */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
        className="mx-auto mb-14 max-w-2xl text-center"
      >
        <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
          Try it <span className="text-accent">live</span>
        </h2>
        <p className="text-base text-text-secondary sm:text-lg">
          Click the button below and start a real conversation with Emma,
          your AI receptionist.
        </p>
      </motion.div>

      {/* Voice widget card */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8 }}
        className="glass-card glow-accent mx-auto flex max-w-lg flex-col items-center gap-8 p-10 sm:p-14"
      >
        {/* Status badge */}
        <div className="flex items-center gap-2 rounded-full border border-glass-border bg-glass px-4 py-1.5 text-sm text-text-secondary">
          <span className={`inline-block h-2 w-2 rounded-full ${dotClass}`} />
          <AnimatePresence mode="wait">
            <motion.span
              key={statusLabel}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2 }}
            >
              {statusLabel}
            </motion.span>
          </AnimatePresence>
        </div>

        {/* Waveform (visible when connected) */}
        <div className="flex h-12 items-center">
          <AnimatePresence>
            {isActive && (
              <motion.div
                key="waveform"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.4 }}
              >
                <Waveform volumeLevel={volumeLevel} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Mic / End button */}
        <motion.button
          id="voice-toggle-btn"
          onClick={handleToggle}
          whileTap={{ scale: 0.93 }}
          disabled={isConnecting}
          className={`relative flex h-20 w-20 cursor-pointer items-center justify-center rounded-full border text-white transition-all duration-300 disabled:cursor-not-allowed ${
            isActive
              ? 'border-red-400/40 bg-red-500/20 hover:bg-red-500/30'
              : 'border-accent/30 bg-accent/10 hover:bg-accent/20 hover:shadow-[0_0_40px_rgba(45,212,191,0.25)]'
          }`}
        >
          {/* Outer pulse ring when idle */}
          {!isActive && !isConnecting && (
            <>
              <span className="ripple-ring absolute inset-0 rounded-full border border-accent/20" />
              <span
                className="ripple-ring absolute inset-0 rounded-full border border-accent/10"
                style={{ animationDelay: '0.6s' }}
              />
            </>
          )}

          {isConnecting ? (
            <Loader2 className="h-7 w-7 animate-spin text-accent" />
          ) : isActive ? (
            <MicOff className="h-7 w-7 text-red-400" />
          ) : (
            <Mic className="h-7 w-7 text-accent" />
          )}
        </motion.button>

        {/* Action label */}
        <p className="text-sm text-text-secondary">
          {isActive
            ? 'Tap to end call'
            : isConnecting
              ? 'Requesting microphone…'
              : status === 'ended'
                ? 'Tap to call again'
                : 'Tap to talk to Emma'}
        </p>
      </motion.div>
    </section>
  );
}
