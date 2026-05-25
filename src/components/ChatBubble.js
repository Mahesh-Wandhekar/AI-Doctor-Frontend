import React from 'react';
import './ChatBubble.css';

/**
 * ChatBubble — renders a single chat message
 * @prop {string}  role      - 'user' | 'ai'
 * @prop {string}  text      - message text
 * @prop {string}  timestamp - ISO datetime string
 * @prop {boolean} emergency - highlight if emergency
 * @prop {boolean} isSpeaking - TTS is currently speaking this bubble
 * @prop {function} onSpeak  - callback to play TTS for this bubble
 */
export default function ChatBubble({ role, text, timestamp, emergency, isSpeaking, onSpeak }) {
  const isUser = role === 'user';
  const isAI   = role === 'ai';

  function formatTime(ts) {
    if (!ts) return '';
    try {
      return new Date(ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } catch {
      return '';
    }
  }

  // Convert newlines to <br> and numbered lists to styled text
  function renderText(t) {
    if (!t) return null;
    return t.split('\n').map((line, i) => (
      <React.Fragment key={i}>
        {line}
        {i < t.split('\n').length - 1 && <br />}
      </React.Fragment>
    ));
  }

  return (
    <div className={`chat-bubble-row ${isUser ? 'row-user' : 'row-ai'} animate-fadeInUp`}>
      {/* AI Avatar */}
      {isAI && (
        <div className={`chat-avatar ${emergency ? 'avatar-emergency' : ''}`}>
          {emergency ? '🚨' : '🏥'}
        </div>
      )}

      {/* Bubble */}
      <div className={`chat-bubble ${isUser ? 'bubble-user' : 'bubble-ai'} ${emergency ? 'bubble-emergency' : ''}`}>
        {/* Provider badge for AI */}
        {isAI && !emergency && (
          <div className="chat-provider">
            <span className="provider-dot" /> AI Doctor
          </div>
        )}
        {emergency && (
          <div className="chat-provider emergency-label">
            ⚠️ Emergency Detected
          </div>
        )}

        <div className="chat-text">{renderText(text)}</div>

        <div className="chat-meta">
          <span className="chat-time">{formatTime(timestamp)}</span>
          {isAI && (
            <button
              className={`chat-speak-btn ${isSpeaking ? 'speaking' : ''}`}
              onClick={onSpeak}
              title={isSpeaking ? 'Stop speaking' : 'Listen to response'}
              aria-label={isSpeaking ? 'Stop speaking' : 'Listen to AI response'}
            >
              {isSpeaking ? '⏹' : '🔊'}
            </button>
          )}
          {isUser && (
            <span className="chat-status">✓✓</span>
          )}
        </div>
      </div>

      {/* User Avatar */}
      {isUser && (
        <div className="chat-avatar avatar-user">U</div>
      )}
    </div>
  );
}
