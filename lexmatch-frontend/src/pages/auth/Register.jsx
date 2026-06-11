import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { registerUser, registerLawyer } from '../../api';

export default function Register() {
  const navigate = useNavigate();
  const [role, setRole]   = useState('CLIENT');
  const [form, setForm]   = useState({
    name: '', email: '', password: '', phone: '',
    specialization: '', experienceYears: '', hourlyRate: '', bio: ''
  });
  const [msg, setMsg]     = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handle = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true); setError(''); setMsg('');
    try {
      if (role === 'LAWYER') {
        await registerLawyer({
          ...form,
          experienceYears: parseInt(form.experienceYears) || 0,
          hourlyRate: parseFloat(form.hourlyRate) || 0,
        });
      } else {
        await registerUser({
          name: form.name,
          email: form.email,
          password: form.password,
          role
        });
      }
      setMsg('Registered successfully! Redirecting...');
      setTimeout(() => {
        navigate('/login', { state: { message: 'Registration successful! Please sign in to access your account.' } });
      }, 1500);
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed');
    }
    setLoading(false);
  };

  const ROLES = ['CLIENT', 'LAWYER', 'ADMIN'];

  return (
    <div className="auth-wrapper">
      <div className="auth-card card" style={{ maxWidth: role === 'LAWYER' ? '540px' : '420px', transition: 'max-width 0.25s ease' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '1rem' }}>
          Create Account
        </h2>

        {/* Role selector */}
        <div style={{ display: 'flex', gap: 8, marginBottom: '1.25rem' }}>
          {ROLES.map(r => (
            <button key={r} type="button"
              onClick={() => setRole(r)}
              style={{
                flex: 1, padding: '8px 10px', borderRadius: 8, cursor: 'pointer',
                fontSize: 13, fontFamily: 'inherit',
                border: role === r ? '1.5px solid var(--gold)' : '0.5px solid var(--border)',
                background: role === r ? 'var(--gold)' : 'var(--card-bg)',
                color: role === r ? 'var(--primary)' : 'var(--ink3)',
                fontWeight: role === r ? 600 : 500,
              }}>
              {r}
            </button>
          ))}
        </div>

        <form onSubmit={submit}>
          <div className="form-group">
            <label>Full Name</label>
            <input name="name" required placeholder="Kavya Reddy"
              value={form.name} onChange={handle} />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input name="email" type="email" required
              placeholder="you@example.com"
              value={form.email} onChange={handle} />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input name="password" type="password" required
              placeholder="Min 6 characters"
              value={form.password} onChange={handle} />
          </div>

          {/* Lawyer-specific fields */}
          {role === 'LAWYER' && (
            <>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div className="form-group">
                  <label>Phone</label>
                  <input name="phone" type="tel" placeholder="+91 XXXXX XXXXX" value={form.phone} onChange={handle} />
                </div>
                <div className="form-group">
                  <label>Specialization</label>
                  <select name="specialization" value={form.specialization} onChange={handle} required>
                    <option value="">Select specialization</option>
                    {[
                      'Criminal Law', 'Family Law', 'Corporate Law', 'Civil Law',
                      'Property Law', 'Tax Law', 'Labour Law', 'Cyber Law', 'Other'
                    ].map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label>Years of Experience</label>
                  <input name="experienceYears" type="number" min="0" placeholder="5" value={form.experienceYears} onChange={handle} />
                </div>
                <div className="form-group">
                  <label>Hourly Rate (₹)</label>
                  <input name="hourlyRate" type="number" min="0" placeholder="2000" value={form.hourlyRate} onChange={handle} />
                </div>
              </div>
              <div className="form-group">
                <label>Bio / About</label>
                <textarea name="bio" placeholder="Describe your experience..." rows="3" value={form.bio} onChange={handle} />
              </div>
            </>
          )}

          {msg   && <p style={{ fontSize: 13, color: 'var(--success)', marginBottom: 10 }}>{msg}</p>}
          {error && <p style={{ fontSize: 13, color: 'var(--danger)', marginBottom: 10 }}>{error}</p>}

          <button type="submit" className="btn btn-gold" disabled={loading} style={{ width: '100%', justifyContent: 'center' }}>
            {loading ? 'Creating account...' : 'Register'}
          </button>
        </form>

        <p className="small-link">
          Already registered?{' '}
          <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}