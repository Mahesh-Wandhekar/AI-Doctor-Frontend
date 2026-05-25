import React, { useState, useEffect } from 'react';
import { userAPI, LANGUAGES } from '../api/apiClient';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import './ProfilePage.css';

export default function ProfilePage() {
  const { user, updateUser } = useAuth();

  const [form,    setForm]    = useState({ name: '', language: 'en', age: '', gender: '' });
  const [loading, setLoading] = useState(true);
  const [saving,  setSaving]  = useState(false);
  const [success, setSuccess] = useState('');
  const [error,   setError]   = useState('');

  // Load profile on mount
  useEffect(() => {
    async function loadProfile() {
      try {
        const data = await userAPI.getProfile();
        setForm({
          name:     data.name     || '',
          language: data.language || 'en',
          age:      data.age      ? String(data.age) : '',
          gender:   data.gender   || '',
        });
      } catch (err) {
        setError('Could not load profile. Please try again.');
      } finally {
        setLoading(false);
      }
    }
    loadProfile();
  }, []);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
    setSuccess('');
    setError('');
  }

  async function handleSave(e) {
    e.preventDefault();
    if (!form.name.trim()) { setError('Name cannot be empty.'); return; }

    setSaving(true);
    setError('');
    setSuccess('');
    try {
      const payload = {
        name:     form.name.trim(),
        language: form.language,
        age:      form.age ? parseInt(form.age, 10) : undefined,
        gender:   form.gender || undefined,
      };
      await userAPI.updateProfile(payload);
      updateUser({ name: payload.name, language: payload.language });
      setSuccess('Profile updated successfully! ✓');
    } catch (err) {
      setError(err.message || 'Failed to save profile. Please try again.');
    } finally {
      setSaving(false);
    }
  }

  const selectedLang = LANGUAGES.find((l) => l.code === form.language);

  return (
    <div className="profile-page">
      <Navbar />

      <main className="profile-main">
        {/* Header */}
        <div className="profile-header animate-fadeInDown">
          <div className="profile-avatar-large">
            {user?.name?.charAt(0)?.toUpperCase() || 'U'}
          </div>
          <div>
            <h1 className="profile-name">{user?.name || 'Your Profile'}</h1>
            <p className="profile-mobile">📱 {user?.mobile}</p>
            {selectedLang && (
              <span className="badge badge-primary" style={{ marginTop: 6 }}>
                {selectedLang.flag} {selectedLang.native}
              </span>
            )}
          </div>
        </div>

        {/* Loading */}
        {loading && (
          <div className="profile-loading">
            <div className="spinner" />
            <p>Loading profile…</p>
          </div>
        )}

        {/* Form */}
        {!loading && (
          <form className="profile-form card animate-fadeInUp" onSubmit={handleSave} id="profile-form">
            <h2 className="profile-section-title">Personal Information</h2>

            {/* Name */}
            <div className="form-group">
              <label className="form-label" htmlFor="profile-name">Full Name</label>
              <input
                id="profile-name"
                name="name"
                type="text"
                className="form-input"
                value={form.name}
                onChange={handleChange}
                placeholder="Your full name"
                autoComplete="name"
              />
            </div>

            {/* Mobile — Read only */}
            <div className="form-group">
              <label className="form-label">Mobile Number</label>
              <div className="profile-readonly-field">
                <span>📱</span>
                <span>{user?.mobile}</span>
                <span className="profile-readonly-badge">Cannot change</span>
              </div>
            </div>

            <div className="profile-row">
              {/* Age */}
              <div className="form-group" style={{ flex: 1 }}>
                <label className="form-label" htmlFor="profile-age">Age</label>
                <input
                  id="profile-age"
                  name="age"
                  type="number"
                  className="form-input"
                  value={form.age}
                  onChange={handleChange}
                  placeholder="Your age"
                  min={1} max={120}
                  inputMode="numeric"
                />
              </div>

              {/* Gender */}
              <div className="form-group" style={{ flex: 1 }}>
                <label className="form-label" htmlFor="profile-gender">Gender</label>
                <select
                  id="profile-gender"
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
            </div>

            {/* Language */}
            <div className="form-group">
              <label className="form-label" htmlFor="profile-language">AI Response Language</label>
              <select
                id="profile-language"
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
                The AI will respond in this language from your next message.
              </span>
            </div>

            {/* Success / Error */}
            {success && (
              <div className="alert alert-success animate-fadeIn" role="status">{success}</div>
            )}
            {error && (
              <div className="alert alert-error animate-fadeIn" role="alert">⚠️ {error}</div>
            )}

            {/* Save */}
            <button
              type="submit"
              className="btn btn-primary"
              disabled={saving}
              id="profile-save-btn"
            >
              {saving ? (
                <><div className="spinner" /> Saving…</>
              ) : (
                '💾 Save Changes'
              )}
            </button>
          </form>
        )}

        {/* AI Safety Notice */}
        <div className="profile-safety-card animate-fadeInUp" style={{ animationDelay: '0.1s' }}>
          <h3>🛡️ AI Safety & Disclaimer</h3>
          <ul>
            <li>AI Doctor provides wellness guidance only — not medical diagnosis.</li>
            <li>Never prescribes medications or clinical treatments.</li>
            <li>Always encourages professional consultation for serious symptoms.</li>
            <li>Your conversations are securely encrypted.</li>
          </ul>
        </div>
      </main>
    </div>
  );
}
