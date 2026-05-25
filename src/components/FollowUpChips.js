import React from 'react';
import './FollowUpChips.css';

/**
 * FollowUpChips — tappable suggestion chips below chat input
 * @prop {string[]} questions - array of follow-up questions from /ai/followup
 * @prop {function} onSelect  - callback(question) when chip is tapped
 */
export default function FollowUpChips({ questions, onSelect }) {
  if (!questions || questions.length === 0) return null;

  return (
    <div className="chips-container animate-fadeInUp" aria-label="Suggested follow-up questions">
      <span className="chips-label">💡 Suggested questions:</span>
      <div className="chips-list">
        {questions.map((q, i) => (
          <button
            key={i}
            className="chip"
            onClick={() => onSelect(q)}
            id={`followup-chip-${i}`}
            title={q}
          >
            {q}
          </button>
        ))}
      </div>
    </div>
  );
}
