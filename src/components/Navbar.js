import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getLangLabel } from '../api/apiClient';
import './Navbar.css';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [showMenu, setShowMenu] = useState(false);

  function handleLogout() {
    logout();
    navigate('/login');
  }

  const isChat    = location.pathname === '/chat';
  const isProfile = location.pathname === '/profile';

  return (
    <header className="navbar">
      <div className="navbar-inner">
        {/* Logo */}
        <Link to="/chat" className="navbar-logo">
          <div className="navbar-logo-icon">
            <span>🏥</span>
          </div>
          <div className="navbar-logo-text">
            <span className="navbar-logo-title">AI Doctor</span>
            <span className="navbar-logo-sub">Wellness Assistant</span>
          </div>
        </Link>

        {/* Nav Links */}
        <nav className="navbar-links">
          <Link
            to="/chat"
            className={`navbar-link ${isChat ? 'active' : ''}`}
            id="nav-chat"
          >
            <span>💬</span> Chat
          </Link>
          <Link
            to="/profile"
            className={`navbar-link ${isProfile ? 'active' : ''}`}
            id="nav-profile"
          >
            <span>👤</span> Profile
          </Link>
        </nav>

        {/* User + Logout */}
        <div className="navbar-right">
          {user && (
            <button
              className="navbar-user-chip"
              onClick={() => setShowMenu(!showMenu)}
              id="nav-user-menu"
              aria-expanded={showMenu}
            >
              <div className="navbar-avatar">
                {user.name?.charAt(0)?.toUpperCase() || 'U'}
              </div>
              <span className="navbar-username">{user.name?.split(' ')[0]}</span>
              <span className="navbar-lang-badge">{getLangLabel(user.language)}</span>
              <span className="navbar-chevron" style={{ transform: showMenu ? 'rotate(180deg)' : 'rotate(0)' }}>▾</span>
            </button>
          )}

          {showMenu && (
            <div className="navbar-dropdown animate-scaleIn" id="nav-dropdown">
              <div className="navbar-dropdown-user">
                <div className="navbar-dropdown-avatar">
                  {user?.name?.charAt(0)?.toUpperCase()}
                </div>
                <div>
                  <div className="navbar-dropdown-name">{user?.name}</div>
                  <div className="navbar-dropdown-mobile">{user?.mobile}</div>
                </div>
              </div>
              <div className="navbar-dropdown-divider" />
              <Link to="/profile" className="navbar-dropdown-item" onClick={() => setShowMenu(false)}>
                ⚙️ Settings
              </Link>
              <button
                className="navbar-dropdown-item navbar-dropdown-logout"
                onClick={handleLogout}
                id="nav-logout-btn"
              >
                🚪 Logout
              </button>
            </div>
          )}

          {/* Overlay to close menu */}
          {showMenu && (
            <div
              className="navbar-overlay"
              onClick={() => setShowMenu(false)}
            />
          )}
        </div>
      </div>
    </header>
  );
}
