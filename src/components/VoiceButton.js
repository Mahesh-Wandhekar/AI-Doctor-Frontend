import React from 'react';
import './VoiceButton.css';

/**
 * VoiceButton — microphone toggle button for voice input
 * @prop {boolean}  isListening  - true while recording
 * @prop {boolean}  isSupported  - false if browser doesn't support STT
 * @prop {function} onStart      - callback to start recording
 * @prop {function} onStop       - callback to stop recording
 */
export default function VoiceButton({ isListening, isSupported, onStart, onStop }) {
  if (!isSupported) {
    return (
      <button
        className="voice-btn voice-btn-unsupported"
        title="Voice input not supported in this browser. Use Chrome or Edge."
        disabled
        aria-label="Voice input not available"
        id="voice-btn"
      >
        🎤
      </button>
    );
  }

  return (
    <button
      className={`voice-btn ${isListening ? 'voice-btn-active' : ''}`}
      onClick={isListening ? onStop : onStart}
      title={isListening ? 'Stop recording' : 'Start voice input'}
      aria-label={isListening ? 'Stop voice recording' : 'Start voice recording'}
      id="voice-btn"
    >
      {isListening ? (
        <span className="voice-stop-icon">⏹</span>
      ) : (
        <span>🎤</span>
      )}
      {isListening && <div className="voice-ripple" />}
    </button>
  );
}
