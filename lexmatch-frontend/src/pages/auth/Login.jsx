import React, { useState } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { loginUser } from '../../api';
import { saveSession } from '../../utils/auth';

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const [role,    setRole]    = useState('CLIENT');
  const [form,    setForm]    = useState({ email: '', password: '' });
  const [error,   setError]   = useState('');
  const [loading, setLoading] = useState(false);

  const successMessage = location.state?.message || '';

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const { data } = await loginUser(form);

      // Save to role-scoped sessionStorage key — never touches other roles
      saveSession(data.role, data);

      if (data.lawyerId) {
        // Store lawyerId scoped to this tab only
        sessionStorage.setItem('lawyer_lawyerId', data.lawyerId);
      }

      const routes = { CLIENT: '/dashboard', LAWYER: '/lawyer/dashboard', ADMIN: '/admin' };
      navigate(routes[data.role] || '/login');

    } catch (err) {
      setError(err.response?.data?.error || 'Login failed');
    }
    setLoading(false);
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card card">
        <div className="auth-header">
          <i className="ti ti-scale" style={{ fontSize: 34, color: 'var(--gold)' }} aria-hidden="true" />
          <h1>LexMatch</h1>
          <p>Legal Expert Finder</p>
        </div>

        {successMessage && (
          <div style={{
            background: 'var(--success-lt)',
            color: 'var(--success)',
            border: '1px solid rgba(16, 185, 129, 0.2)',
            padding: '10px 14px',
            borderRadius: '8px',
            fontSize: '13px',
            textAlign: 'center',
            marginBottom: '16px',
            fontWeight: '500'
          }}>
            {successMessage}
          </div>
        )}

        {/* Role selector / Quick Login */}
        <div style={{ display: 'flex', gap: 8, marginBottom: '1.25rem' }}>
          {[
            { role: 'CLIENT', email: 'john@client.com', pass: 'password', label: 'Client' },
            { role: 'LAWYER', email: 'rajesh@lawyer.com', pass: 'password', label: 'Lawyer' },
            { role: 'ADMIN', email: 'admin@lexmatch.com', pass: 'admin123', label: 'Admin' }
          ].map(item => (
            <button key={item.role} type="button"
              onClick={() => {
                setRole(item.role);
                setForm({ email: item.email, password: item.pass });
              }}
              style={{
                flex: 1, padding: '8px 10px', borderRadius: 8, cursor: 'pointer',
                fontSize: 13, fontFamily: 'inherit',
                border: role === item.role ? '1.5px solid var(--gold)' : '0.5px solid var(--border)',
                background: role === item.role ? 'var(--gold)' : 'var(--card-bg)',
                color: role === item.role ? 'var(--primary)' : 'var(--ink3)',
                fontWeight: role === item.role ? 600 : 500,
                transition: 'all 0.2s ease',
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2
              }}>
              <span style={{ fontSize: '12px' }}>{item.label}</span>
              <span style={{ fontSize: '9px', opacity: 0.7 }}>Quick Fill</span>
            </button>
          ))}
        </div>

        <form onSubmit={submit} aria-label="Login form">
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" required
              placeholder="you@example.com"
              value={form.email} onChange={handle} />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input id="password" name="password" type="password" required
              placeholder="••••••••"
              value={form.password} onChange={handle} />
          </div>

          {error && <p className="auth-error" role="alert">{error}</p>}

          <div className="auth-actions">
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </div>
        </form>

        <p className="small-link">No account? <Link to="/register">Register here</Link></p>
        <p className="small-link">Lawyer? <Link to="/register/lawyer">Join as Lawyer</Link></p>
      </div>
    </div>
  );
}