import { useState, useRef, useCallback } from 'react';
import { langToSTTCode } from '../api/apiClient';

/**
 * useVoice — Web Speech API (Speech-to-Text) hook
 * Works in Chrome and Edge; gracefully degrades in unsupported browsers.
 *
 * Returns:
 *   isListening   — boolean, true while recording
 *   transcript    — string, last recognized text
 *   error         — string | null
 *   isSupported   — boolean, false if browser doesn't support STT
 *   startListening(lang) — begin recording
 *   stopListening()      — stop recording
 *   clearTranscript()    — reset transcript
 */
export function useVoice() {
  const [isListening, setIsListening]   = useState(false);
  const [transcript,  setTranscript]    = useState('');
  const [error,       setError]         = useState(null);
  const recognitionRef                  = useRef(null);

  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const isSupported = !!SR;

  const startListening = useCallback((lang = 'en', onResult) => {
    if (!SR) {
      setError('Voice input not supported. Please use Chrome or Edge.');
      return;
    }

    setError(null);
    setTranscript('');

    const recognition = new SR();
    recognition.lang            = langToSTTCode(lang);
    recognition.interimResults  = false;
    recognition.maxAlternatives = 1;
    recognition.continuous      = false;

    recognition.onstart = () => setIsListening(true);

    recognition.onresult = (event) => {
      const text = event.results[0][0].transcript;
      setTranscript(text);
      if (onResult) onResult(text);
    };

    recognition.onerror = (event) => {
      const msgs = {
        'not-allowed':       'Microphone access denied. Please allow microphone permission.',
        'no-speech':         'No speech detected. Please try again.',
        'network':           'Network error during voice recognition.',
        'audio-capture':     'No microphone found.',
        'aborted':           null, // user stopped — not an error
      };
      const msg = msgs[event.error];
      if (msg !== null) setError(msg || `Voice error: ${event.error}`);
      setIsListening(false);
    };

    recognition.onend = () => setIsListening(false);

    recognitionRef.current = recognition;
    recognition.start();
  }, [SR]);

  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      recognitionRef.current = null;
    }
    setIsListening(false);
  }, []);

  const clearTranscript = useCallback(() => setTranscript(''), []);

  return {
    isListening,
    transcript,
    error,
    isSupported,
    startListening,
    stopListening,
    clearTranscript,
  };
}
