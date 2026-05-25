import { useState, useCallback, useRef } from 'react';
import { langToSTTCode } from '../api/apiClient';

/**
 * useTTS — Text-to-Speech hook using browser SpeechSynthesis API
 *
 * Returns:
 *   isSpeaking   — boolean
 *   speak(text, lang) — speak text in given language
 *   stop()            — cancel current speech
 *   isSupported       — boolean
 */
export function useTTS() {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const utteranceRef = useRef(null);

  const isSupported = 'speechSynthesis' in window;

  const speak = useCallback((text, lang = 'en') => {
    if (!isSupported || !text) return;

    // Cancel any ongoing speech first
    window.speechSynthesis.cancel();
    setIsSpeaking(false);

    // Small delay to allow cancel to process
    setTimeout(() => {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang   = langToSTTCode(lang);
      utterance.rate   = 0.9;
      utterance.pitch  = 1.0;
      utterance.volume = 1.0;

      // Try to find a matching voice for the language
      const voices = window.speechSynthesis.getVoices();
      const matched = voices.find((v) => v.lang.startsWith(langToSTTCode(lang).split('-')[0]));
      if (matched) utterance.voice = matched;

      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend   = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);

      utteranceRef.current = utterance;
      window.speechSynthesis.speak(utterance);
    }, 100);
  }, [isSupported]);

  const stop = useCallback(() => {
    if (isSupported) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  }, [isSupported]);

  return { isSpeaking, speak, stop, isSupported };
}
