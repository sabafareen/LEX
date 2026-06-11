import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createCase } from '../../api';

const CASE_TYPES = ['Criminal Law','Civil Law','Family Law','Corporate Law','Tax Law','Property Law','Labor Law','General'];
const URGENCY_OPTIONS = [
  { value: 'HIGH',   label: 'High – Within 48 hours' },
  { value: 'MEDIUM', label: 'Medium – Within 1 week' },
  { value: 'LOW',    label: 'Low – Flexible timeline' },
];

export default function SubmitCase() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState('');
  const [form, setForm] = useState({
    caseType:    'Criminal Law',
    urgency:     'MEDIUM',
    location:    '',
    budget:      '',
    description: '',
  });

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await createCase({
        caseType:    form.caseType,
        urgency:     form.urgency,
        location:    form.location    || '',
        budget:      form.budget !== '' ? Number(form.budget) : null,
        description: form.description || '',
      });
      navigate('/my-cases');
    } catch (err) {
      setError(err.response?.data?.error || err.response?.data?.message || 'Failed to submit case.');
    }
    setLoading(false);
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Submit a Case</h1>
          <p>Describe your legal issue — we'll find the best lawyers for you.</p>
        </div>
      </div>

      <div className="card">
        <div className="card-title"><i className="ti ti-file-description" /> Case Details</div>

        <form onSubmit={submit}>
          <div className="form-grid">
            <div className="form-group">
              <label>Case Type</label>
              <select name="caseType" value={form.caseType} onChange={handle} required>
                {CASE_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>

            <div className="form-group">
              <label>Urgency</label>
              <select name="urgency" value={form.urgency} onChange={handle}>
                {URGENCY_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </div>

            <div className="form-group">
              <label>Location</label>
              <input name="location" type="text" placeholder="e.g. Hyderabad"
                value={form.location} onChange={handle} />
            </div>

            <div className="form-group">
              <label>Budget (₹)</label>
              <input name="budget" type="number" placeholder="e.g. 5000"
                value={form.budget} onChange={handle} min="0" />
            </div>

            <div className="form-group form-full">
              <label>Case Description <span style={{ color: 'var(--danger)' }}>*</span></label>
              <textarea name="description" rows={5} required
                placeholder="Describe your legal problem in detail..."
                value={form.description} onChange={handle} />
            </div>
          </div>

          {error && (
            <div style={{ color: 'var(--danger)', fontSize: 13, margin: '8px 0', padding: '8px 12px', background: '#fdecea', borderRadius: 6 }}>
              {error}
            </div>
          )}

          <div style={{ display: 'flex', gap: 8, marginTop: '1.25rem' }}>
            <button type="submit" className="btn btn-gold" disabled={loading}>
              <i className="ti ti-search" /> {loading ? 'Submitting...' : 'Submit Case'}
            </button>
            <button type="button" className="btn" onClick={() => navigate('/dashboard')}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}