import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { loginUser } from '../api';
import '../styles/auth.css';

function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await loginUser(form);
      const { token, role, id, name, email, isApproved } = res.data;
      const userId = id || res.data.userId;

      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify({ userId, name, email, role, isApproved }));

      if (role === 'ADMIN') navigate('/admin');
      else if (role === 'LAWYER') navigate('/lawyer/dashboard');
      else navigate('/dashboard');

    } catch (err) {
      setError(err.response?.data?.error || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-logo">
          <span className="logo-icon">⚖️</span>
          <h1>LexMatch</h1>
          <p>Legal assistance, simplified.</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <h2>Sign In</h2>

          {error && <div className="auth-error">{error}</div>}

          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={form.password}
              onChange={e => setForm({ ...form, password: e.target.value })}
              required
            />
          </div>

          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div className="auth-footer">
          <p>New client? <Link to="/register">Create account</Link></p>
          <p>Lawyer? <Link to="/register/lawyer">Register as Lawyer</Link></p>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;