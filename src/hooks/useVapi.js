import { useRef, useState, useCallback, useEffect } from 'react';

/**
 * useVapi — Custom hook to manage the Vapi Web SDK lifecycle.
 *
 * This hook lazily imports the Vapi SDK so the main bundle stays small,
 * handles microphone permission requests, and exposes connection state
 * plus control functions to the consuming component.
 *
 * Connection states: "idle" | "connecting" | "connected" | "ended"
 * Speaking states:   "listening" | "speaking"
 */

// ─────────────────────────────────────────────────────────────
// ⚠️  Paste your Vapi Public API Key here
const PUBLIC_KEY = 'facb6748-9e3b-434c-9ac9-aaf49108dd00';

// ⚠️  Paste your Assistant ID here
const ASSISTANT_ID = 'e92f2743-67d0-48ed-95b3-e9b3d7c55aaf';
// ─────────────────────────────────────────────────────────────

export default function useVapi() {
  const vapiRef = useRef(null);
  const [status, setStatus] = useState('idle'); // idle | connecting | connected | ended
  const [speakingState, setSpeakingState] = useState('listening'); // listening | speaking
  const [volumeLevel, setVolumeLevel] = useState(0);

  /**
   * Initialise the Vapi instance (once) and wire up event listeners.
   */
  const getVapi = useCallback(async () => {
    if (vapiRef.current) return vapiRef.current;

    // Dynamic import keeps the SDK out of the initial bundle
    const { default: Vapi } = await import('@vapi-ai/web');
    const instance = new Vapi(PUBLIC_KEY);

    // ── Event listeners ──
    instance.on('call-start', () => {
      setStatus('connected');
      setSpeakingState('listening');
    });

    instance.on('call-end', () => {
      setStatus('ended');
      setSpeakingState('listening');
      setVolumeLevel(0);
    });

    instance.on('speech-start', () => {
      setSpeakingState('speaking');
    });

    instance.on('speech-end', () => {
      setSpeakingState('listening');
    });

    instance.on('volume-level', (level) => {
      setVolumeLevel(level);
    });

    instance.on('error', (err) => {
      console.error('[Vapi Error]', JSON.stringify(err, null, 2));
      console.error('[Vapi Error] message:', err?.message || err?.error?.message || 'unknown');
      console.error('[Vapi Error] statusCode:', err?.statusCode || err?.error?.statusCode);
      setStatus('ended');
    });

    // Debug: log all messages from the assistant
    instance.on('message', (msg) => {
      console.log('[Vapi Message]', msg.type, msg);
    });

    vapiRef.current = instance;
    return instance;
  }, []);

  /**
   * Start a call — requests mic permission, then connects to the assistant.
   */
  const startCall = useCallback(async () => {
    try {
      setStatus('connecting');

      // Request microphone permission explicitly so the user sees the prompt,
      // then immediately release the stream so Vapi can acquire the mic cleanly.
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.getTracks().forEach((track) => track.stop());

      const vapi = await getVapi();
      await vapi.start(ASSISTANT_ID);
    } catch (err) {
      console.error('[Vapi] Failed to start call:', err);
      setStatus('ended');
    }
  }, [getVapi]);

  /**
   * End the current call gracefully.
   */
  const endCall = useCallback(() => {
    vapiRef.current?.stop();
    setStatus('ended');
  }, []);

  /**
   * Clean up on unmount.
   */
  useEffect(() => {
    return () => {
      vapiRef.current?.stop();
    };
  }, []);

  return { status, speakingState, volumeLevel, startCall, endCall };
}
