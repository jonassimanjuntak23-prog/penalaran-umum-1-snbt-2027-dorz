import { useCallback, useEffect, useRef, useState } from 'react';
import { SpeechSegment, splitBilingualSegments } from '../utils/speechSegments';

export type NarratorStatus = 'idle' | 'speaking' | 'paused';
export type NarratorTarget = 'question' | 'explanation' | null;
export type NarratorSpeed = 0.8 | 1 | 1.2 | 1.5;

export const NARRATOR_SPEEDS: NarratorSpeed[] = [0.8, 1, 1.2, 1.5];

function pickVoice(voices: SpeechSynthesisVoice[], lang: SpeechSegment['lang']): SpeechSynthesisVoice | null {
  if (voices.length === 0) return null;
  if (lang === 'id-ID') {
    return (
      voices.find((v) => v.lang.toLowerCase() === 'id-id') ||
      voices.find((v) => v.lang.toLowerCase().startsWith('id')) ||
      voices.find((v) => v.lang.toLowerCase().startsWith('ms')) ||
      null
    );
  }
  return (
    voices.find((v) => v.lang.toLowerCase() === 'en-us') ||
    voices.find((v) => v.lang.toLowerCase() === 'en-gb') ||
    voices.find((v) => v.lang.toLowerCase().startsWith('en')) ||
    null
  );
}

export function useBilingualNarrator() {
  const [status, setStatus] = useState<NarratorStatus>('idle');
  const [activeTarget, setActiveTarget] = useState<NarratorTarget>(null);
  const [rate, setRate] = useState<NarratorSpeed>(1);
  const [notice, setNotice] = useState<string | null>(null);

  const isSupported =
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    'SpeechSynthesisUtterance' in window;

  const queueRef = useRef<SpeechSegment[]>([]);
  const indexRef = useRef<number>(0);
  const runIdRef = useRef<number>(0);
  const rateRef = useRef<NarratorSpeed>(rate);
  const voicesRef = useRef<SpeechSynthesisVoice[]>([]);

  useEffect(() => {
    rateRef.current = rate;
  }, [rate]);

  useEffect(() => {
    if (!isSupported) return;
    const loadVoices = () => {
      voicesRef.current = window.speechSynthesis.getVoices();
    };
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
    return () => {
      window.speechSynthesis.onvoiceschanged = null;
    };
  }, [isSupported]);

  const stop = useCallback(() => {
    runIdRef.current += 1;
    queueRef.current = [];
    indexRef.current = 0;
    if (isSupported) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore cancel errors
      }
    }
    setStatus('idle');
    setActiveTarget(null);
  }, [isSupported]);

  const speakNext = useCallback(
    (runId: number) => {
      if (!isSupported || runId !== runIdRef.current) return;
      const seg = queueRef.current[indexRef.current];
      if (!seg) {
        setStatus('idle');
        setActiveTarget(null);
        return;
      }

      const utterance = new SpeechSynthesisUtterance(seg.text);
      utterance.lang = seg.lang;
      utterance.rate = rateRef.current;

      const selectedVoice = pickVoice(voicesRef.current, seg.lang);
      if (selectedVoice) {
        utterance.voice = selectedVoice;
      }

      utterance.onend = () => {
        if (runId !== runIdRef.current) return;
        indexRef.current += 1;
        speakNext(runId);
      };

      utterance.onerror = () => {
        if (runId !== runIdRef.current) return;
        // Skip problematic chunk gently without stalling the session
        indexRef.current += 1;
        if (indexRef.current < queueRef.current.length) {
          speakNext(runId);
        } else {
          setStatus('idle');
          setActiveTarget(null);
        }
      };

      try {
        window.speechSynthesis.speak(utterance);
      } catch {
        setNotice('Browser tidak dapat memulai sintesis suara saat ini.');
        stop();
      }
    },
    [isSupported, stop],
  );

  const speak = useCallback(
    (text: string, target: Exclude<NarratorTarget, null>) => {
      setNotice(null);
      if (!isSupported) {
        setNotice('Browser/perangkat ini belum mendukung Web Speech API (SpeechSynthesis).');
        return;
      }

      stop();
      const segments = splitBilingualSegments(text);
      if (segments.length === 0) return;

      const nextRunId = runIdRef.current;
      queueRef.current = segments;
      indexRef.current = 0;
      setActiveTarget(target);
      setStatus('speaking');

      const voices = window.speechSynthesis.getVoices();
      voicesRef.current = voices;
      if (voices.length > 0 && !pickVoice(voices, 'id-ID')) {
        setNotice('Suara bahasa Indonesia (id-ID) tidak terpasang di perangkat; menggunakan suara default browser.');
      }

      speakNext(nextRunId);
    },
    [isSupported, speakNext, stop],
  );

  const togglePause = useCallback(() => {
    if (!isSupported || status === 'idle') return;
    try {
      if (status === 'speaking') {
        window.speechSynthesis.pause();
        setStatus('paused');
      } else {
        window.speechSynthesis.resume();
        setStatus('speaking');
      }
    } catch {
      stop();
    }
  }, [isSupported, status, stop]);

  useEffect(() => {
    return () => {
      stop();
    };
  }, [stop]);

  return {
    isSupported,
    status,
    activeTarget,
    rate,
    setRate,
    notice,
    dismissNotice: () => setNotice(null),
    speak,
    togglePause,
    stop,
  };
}
