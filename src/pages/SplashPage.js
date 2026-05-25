import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './SplashPage.css';

export default function SplashPage() {
  const { isLoggedIn, isLoading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isLoading) return;
    const timer = setTimeout(() => {
      navigate(isLoggedIn ? '/chat' : '/login', { replace: true });
    }, 2000);
    return () => clearTimeout(timer);
  }, [isLoggedIn, isLoading, navigate]);

  return (
    <div className="splash-page" role="main">
      {/* Animated background blobs */}
      <div className="splash-blob blob-1" />
      <div className="splash-blob blob-2" />
      <div className="splash-blob blob-3" />

      {/* Main content */}
      <div className="splash-content">
        {/* Logo */}
        <div className="splash-logo-wrap animate-logoReveal">
          <div className="splash-logo">
            <span className="splash-logo-emoji">🏥</span>
          </div>
          <div className="splash-logo-ring ring-1" />
          <div className="splash-logo-ring ring-2" />
        </div>

        {/* Title */}
        <div className="splash-text animate-fadeInUp" style={{ animationDelay: '0.4s' }}>
          <h1 className="splash-title">AI Doctor</h1>
          <p className="splash-tagline">Your Multilingual Wellness Assistant</p>
        </div>

        {/* Feature pills */}
        <div className="splash-pills animate-fadeInUp" style={{ animationDelay: '0.7s' }}>
          <span className="splash-pill">🌐 10 Languages</span>
          <span className="splash-pill">🎤 Voice Input</span>
          <span className="splash-pill">🤖 AI Powered</span>
        </div>

        {/* Loader */}
        <div className="splash-loader animate-fadeIn" style={{ animationDelay: '1s' }}>
          <div className="splash-progress-track">
            <div className="splash-progress-bar" />
          </div>
          <p className="splash-loading-text">Loading your wellness companion…</p>
        </div>
      </div>

      {/* Bottom tagline */}
      <div className="splash-footer animate-fadeIn" style={{ animationDelay: '0.8s' }}>
        <p>Wellness guidance · Not medical advice</p>
      </div>
    </div>
  );
}
