import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authAPI } from '../api/apiClient';
import { useAuth } from '../context/AuthContext';
import './AuthPages.css';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [form, setForm]       = useState({ mobile: '', password: '' });
  const [error, setError]     = useState('');
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.mobile || !form.password) {
      setError('Please enter your mobile number and password.');
      return;
    }

    setLoading(true);
    setError('');
    try {
      const data = await authAPI.login(form.mobile, form.password);
      login(data);
      navigate('/chat', { replace: true });
    } catch (err) {
      setError(err.message?.includes('401')
        ? 'Invalid mobile number or password. Please try again.'
        : err.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-page">
      {/* Background blobs */}
      <div className="auth-blob blob-a" />
      <div className="auth-blob blob-b" />

      <div className="auth-card card animate-scaleIn">
        {/* Header */}
        <div className="auth-header">
          <div className="auth-logo">🏥</div>
          <h1 className="auth-title">Welcome back</h1>
          <p className="auth-subtitle">Sign in to continue your wellness journey</p>
        </div>

        {/* Form */}
        <form className="auth-form" onSubmit={handleSubmit} noValidate id="login-form">
          {/* Mobile */}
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
                autoComplete="tel"
                inputMode="numeric"
                maxLength={15}
              />
            </div>
          </div>

          {/* Password */}
          <div className="form-group">
            <label className="form-label" htmlFor="password">Password</label>
            <div className="input-icon-wrap">
              <span className="input-icon">🔒</span>
              <input
                id="password"
                name="password"
                type={showPass ? 'text' : 'password'}
                className="form-input input-with-icon input-with-toggle"
                placeholder="Enter your password"
                value={form.password}
                onChange={handleChange}
                autoComplete="current-password"
              />
              <button
                type="button"
                className="input-toggle-btn"
                onClick={() => setShowPass(!showPass)}
                aria-label={showPass ? 'Hide password' : 'Show password'}
              >
                {showPass ? '🙈' : '👁'}
              </button>
            </div>
          </div>

          {/* Error */}
          {error && (
            <div className="alert alert-error animate-fadeIn" role="alert">
              ⚠️ {error}
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            className="btn btn-primary btn-full"
            disabled={loading}
            id="login-submit-btn"
          >
            {loading ? (
              <><div className="spinner" /> Signing in…</>
            ) : (
              'Sign In →'
            )}
          </button>
        </form>

        <div className="divider">or</div>

        {/* Register link */}
        <div className="auth-footer">
          <p>
            Don't have an account?{' '}
            <Link to="/register" className="auth-link" id="go-register-link">
              Create account
            </Link>
          </p>
        </div>

        {/* Safety notice */}
        <div className="auth-notice">
          🛡️ Your health data is encrypted and never shared.
        </div>
      </div>
    </div>
  );
}
