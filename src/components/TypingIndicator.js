import React from 'react';
import './TypingIndicator.css';

/**
 * TypingIndicator — animated "AI is typing..." indicator
 * Shows 3 bouncing dots in an AI-style chat bubble
 */
export default function TypingIndicator() {
  return (
    <div className="typing-row animate-fadeIn" aria-live="polite" aria-label="AI is typing">
      <div className="typing-avatar">🏥</div>
      <div className="typing-bubble">
        <div className="typing-provider">
          <span className="provider-dot" /> AI Doctor
        </div>
        <div className="typing-dots">
          <span className="dot" style={{ animationDelay: '0ms' }} />
          <span className="dot" style={{ animationDelay: '160ms' }} />
          <span className="dot" style={{ animationDelay: '320ms' }} />
        </div>
      </div>
    </div>
  );
}
