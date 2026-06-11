import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { registerLawyer } from './api';
import { saveSession } from './utils/auth';
import './styles/auth.css';

const SPECIALIZATIONS = [
  'Criminal Law', 'Family Law', 'Corporate Law', 'Civil Law',
  'Property Law', 'Tax Law', 'Labour Law', 'Cyber Law', 'Other'
];

function LawyerRegisterPage() {
  const [form, setForm] = useState({
    name: '', email: '', password: '', phone: '',
    specialization: '', experienceYears: '', hourlyRate: '', bio: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await registerLawyer({
        ...form,
        experienceYears: parseInt(form.experienceYears) || 0,
        hourlyRate: parseFloat(form.hourlyRate) || 0,
      });
      navigate('/login', { state: { message: 'Registration submitted! Please login to access your portal.' } });
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed.');
    } finally { setLoading(false); }
  };

  return (
    <div className="auth-container">
      <div className="auth-card" style={{ maxWidth: '600px' }}>
        <div className="auth-logo">
          <span style={{ fontSize: '32px' }}>⚖️</span>
          <h1>LexMatch</h1>
          <p>Join as a Lawyer</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <h2>Lawyer Registration</h2>
          {error && <div className="auth-error">{error}</div>}

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div className="form-group">
              <label>Full Name</label>
              <input type="text" placeholder="Advocate Name" value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })} required />
            </div>
            <div className="form-group">
              <label>Phone</label>
              <input type="tel" placeholder="+91 XXXXX XXXXX" value={form.phone}
                onChange={e => setForm({ ...form, phone: e.target.value })} />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input type="email" placeholder="advocate@example.com" value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })} required />
            </div>
            <div className="form-group">
              <label>Password</label>
              <input type="password" placeholder="••••••••" value={form.password}
                onChange={e => setForm({ ...form, password: e.target.value })} required />
            </div>
            <div className="form-group">
              <label>Specialization</label>
              <select value={form.specialization}
                onChange={e => setForm({ ...form, specialization: e.target.value })} required>
                <option value="">Select specialization</option>
                {SPECIALIZATIONS.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>Years of Experience</label>
              <input type="number" min="0" placeholder="5" value={form.experienceYears}
                onChange={e => setForm({ ...form, experienceYears: e.target.value })} />
            </div>
          </div>

          <div className="form-group">
            <label>Hourly Rate (₹)</label>
            <input type="number" min="0" placeholder="2000" value={form.hourlyRate}
              onChange={e => setForm({ ...form, hourlyRate: e.target.value })} />
          </div>

          <div className="form-group">
            <label>Bio / About</label>
            <textarea placeholder="Describe your experience..."
              rows="3" value={form.bio}
              onChange={e => setForm({ ...form, bio: e.target.value })} />
          </div>

          <button type="submit" className="btn-primary" style={{ width: '100%' }} disabled={loading}>
            {loading ? 'Submitting...' : 'Submit for Approval'}
          </button>
        </form>

        <div className="auth-footer" style={{ textAlign: 'center', marginTop: '16px' }}>
          <p>Already registered? <Link to="/login">Sign in</Link></p>
        </div>
      </div>
    </div>
  );
}

export default LawyerRegisterPage;