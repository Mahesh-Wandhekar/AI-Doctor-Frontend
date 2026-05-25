import React from 'react';
import './EmergencyBanner.css';

/**
 * EmergencyBanner — full-width red alert for dangerous symptoms
 * Shown when chat API returns emergencyDetected = true
 * @prop {string}   warning   - the emergency warning message from backend
 * @prop {function} onDismiss - callback to close the banner
 */
export default function EmergencyBanner({ warning, onDismiss }) {
  if (!warning) return null;

  function handleCall() {
    window.location.href = 'tel:108';
  }

  return (
    <div className="emergency-overlay" role="alertdialog" aria-modal="true" aria-label="Emergency Alert">
      <div className="emergency-banner animate-scaleIn" id="emergency-banner">
        {/* Pulsing icon */}
        <div className="emergency-icon-wrap">
          <div className="emergency-icon-ring" />
          <div className="emergency-icon">🚨</div>
        </div>

        {/* Content */}
        <div className="emergency-content">
          <h2 className="emergency-title">Emergency Alert</h2>
          <p className="emergency-message">{warning}</p>
          <p className="emergency-sub">
            Your symptoms may indicate a serious condition requiring immediate medical attention.
          </p>
        </div>

        {/* Actions */}
        <div className="emergency-actions">
          <button
            className="btn btn-danger emergency-call-btn"
            onClick={handleCall}
            id="emergency-call-btn"
          >
            📞 Call 108 Now
          </button>
          <button
            className="btn btn-ghost emergency-dismiss-btn"
            onClick={onDismiss}
            id="emergency-dismiss-btn"
          >
            Dismiss
          </button>
        </div>
      </div>
    </div>
  );
}
