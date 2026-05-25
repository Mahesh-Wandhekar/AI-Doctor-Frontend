import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authAPI, LANGUAGES } from '../api/apiClient';
import { useAuth } from '../context/AuthContext';
import './AuthPages.css';

export default function RegisterPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name:     '',
    mobile:   '',
    password: '',
    language: 'en',
    age:      '',
    gender:   '',
  });
  const [error,    setError]   = useState('');
  const [loading,  setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [step,     setStep]    = useState(1); // 2-step form for better UX

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  }

  function validateStep1() {
    if (!form.name.trim())   { setError('Please enter your full name.'); return false; }
    if (!form.mobile.trim()) { setError('Please enter your mobile number.'); return false; }
    if (form.mobile.length < 10) { setError('Please enter a valid mobile number.'); return false; }
    if (!form.password)       { setError('Please set a password (min 6 characters).'); return false; }
    if (form.password.length < 6) { setError('Password must be at least 6 characters.'); return false; }
    return true;
  }

  function handleNextStep(e) {
    e.preventDefault();
    if (validateStep1()) {
      setError('');
      setStep(2);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.language) { setError('Please select your preferred language.'); return; }

    setLoading(true);
    setError('');
    try {
      const payload = {
        name:     form.name.trim(),
        mobile:   form.mobile.trim(),
        password: form.password,
        language: form.language,
        age:      form.age ? parseInt(form.age, 10) : undefined,
        gender:   form.gender || undefined,
      };
      const data = await authAPI.register(payload);
      login(data);
      navigate('/chat', { replace: true });
    } catch (err) {
      setError(err.message?.includes('409') || err.message?.toLowerCase().includes('mobile')
        ? 'This mobile number is already registered. Please login instead.'
        : err.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-blob blob-a" />
      <div className="auth-blob blob-b" />

      <div className="auth-card card animate-scaleIn">
        {/* Header */}
        <div className="auth-header">
          <div className="auth-logo">🏥</div>
          <h1 className="auth-title">Create Account</h1>
          <p className="auth-subtitle">Join your multilingual wellness assistant</p>
        </div>

        {/* Step indicator */}
        <div className="auth-steps">
          <div className={`auth-step ${step >= 1 ? 'active' : ''}`}>
            <div className="step-dot">{step > 1 ? '✓' : '1'}</div>
            <span>Account</span>
          </div>
          <div className="step-line" />
          <div className={`auth-step ${step >= 2 ? 'active' : ''}`}>
            <div className="step-dot">2</div>
            <span>Preferences</span>
          </div>
        </div>

        {/* ===== STEP 1 ===== */}
        {step === 1 && (
          <form className="auth-form" onSubmit={handleNextStep} noValidate id="register-step1-form">
            <div className="form-group">
              <label className="form-label" htmlFor="name">Full Name</label>
              <div className="input-icon-wrap">
                <span className="input-icon">👤</span>
                <input
                  id="name"
                  name="name"
                  type="text"
                  className="form-input input-with-icon"
                  placeholder="Enter your full name"
                  value={form.name}
                  onChange={handleChange}
                  autoComplete="name"
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="mobile">Mobile Number</label>
              <div className="input-icon-wrap">
                <span className="input-icon">📱</span>
                <input
                  id="mobile"
                  name="mobile"
                  type="tel"
                  className="form-input input-with-icon"
                  placeholder="Enter your mobile number"
                  value={form.mobile}
                  onChange={handleChange}
                  inputMode="numeric"
                  maxLength={15}
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="reg-password">Password</label>
              <div className="input-icon-wrap">
                <span className="input-icon">🔒</span>
                <input
                  id="reg-password"
                  name="password"
                  type={showPass ? 'text' : 'password'}
                  className="form-input input-with-icon input-with-toggle"
                  placeholder="Create a password (min 6 chars)"
                  value={form.password}
                  onChange={handleChange}
                  autoComplete="new-password"
                />
                <button
                  type="button"
                  className="input-toggle-btn"
                  onClick={() => setShowPass(!showPass)}
                  aria-label="Toggle password visibility"
                >
                  {showPass ? '🙈' : '👁'}
                </button>
              </div>
            </div>

            {error && (
              <div className="alert alert-error animate-fadeIn" role="alert">⚠️ {error}</div>
            )}

            <button type="submit" className="btn btn-primary btn-full" id="register-next-btn">
              Continue →
            </button>
          </form>
        )}

        {/* ===== STEP 2 ===== */}
        {step === 2 && (
          <form className="auth-form" onSubmit={handleSubmit} noValidate id="register-step2-form">
            {/* Language */}
            <div className="form-group">
              <label className="form-label" htmlFor="language">Preferred Language</label>
              <select
                id="language"
                name="language"
                className="form-select"
                value={form.language}
                onChange={handleChange}
              >
                {LANGUAGES.map((l) => (
                  <option key={l.code} value={l.code}>
                    {l.flag} {l.native} ({l.label})
                  </option>
                ))}
              </select>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                AI will respond in this language
              </span>
            </div>

            {/* Age */}
            <div className="form-group">
              <label className="form-label" htmlFor="age">Age <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>(optional)</span></label>
              <div className="input-icon-wrap">
                <span className="input-icon">🎂</span>
                <input
                  id="age"
                  name="age"
                  type="number"
                  className="form-input input-with-icon"
                  placeholder="Your age"
                  value={form.age}
                  onChange={handleChange}
                  min={1} max={120}
                  inputMode="numeric"
                />
              </div>
            </div>

            {/* Gender */}
            <div className="form-group">
              <label className="form-label" htmlFor="gender">Gender <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>(optional)</span></label>
              <select
                id="gender"
                name="gender"
                className="form-select"
                value={form.gender}
                onChange={handleChange}
              >
                <option value="">Prefer not to say</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>

            {error && (
              <div className="alert alert-error animate-fadeIn" role="alert">⚠️ {error}</div>
            )}

            <div className="auth-step2-actions">
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => { setStep(1); setError(''); }}
                id="register-back-btn"
              >
                ← Back
              </button>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={loading}
                id="register-submit-btn"
                style={{ flex: 1 }}
              >
                {loading ? (
                  <><div className="spinner" /> Creating…</>
                ) : (
                  'Create Account 🎉'
                )}
              </button>
            </div>
          </form>
        )}

        <div className="divider">or</div>

        <div className="auth-footer">
          <p>
            Already have an account?{' '}
            <Link to="/login" className="auth-link" id="go-login-link">Sign in</Link>
          </p>
        </div>

        <div className="auth-notice">
          🛡️ Your health data is encrypted and never shared.
        </div>
      </div>
    </div>
  );
}
