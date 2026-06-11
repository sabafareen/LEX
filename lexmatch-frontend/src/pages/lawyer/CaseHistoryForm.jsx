import React, { useState, useEffect } from 'react';
import { addCaseHistory, getLawyerStatus } from '../../api';
import { getUser } from '../../utils/auth';

export default function CaseHistoryForm() {
  const user   = getUser('LAWYER') || {};
  const userId = user.userId;

  const [lawyerId, setLawyerId] = useState(null);
  const [profileLoading, setProfileLoading] = useState(true);
  const [history, setHistory]   = useState([]);
  const [msg,     setMsg]       = useState('');
  const [error,   setError]     = useState('');
  const [loading, setLoading]   = useState(false);
  const [form, setForm] = useState({
    caseType: 'Criminal Law', description: '',
    outcome: 'WON', year: new Date().getFullYear()
  });

  useEffect(() => {
    if (!userId) return;
    getLawyerStatus(userId)
      .then(r => {
        if (r.data?.id) {
          setLawyerId(r.data.id);
          if (r.data.caseHistories) {
            setHistory(r.data.caseHistories);
          }
        }
      })
      .catch(() => setError('Profile not found. Please complete your profile first.'))
      .finally(() => setProfileLoading(false));
  }, [userId]);

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (!lawyerId) { setError('Please complete your profile first.'); return; }
    setLoading(true); setMsg(''); setError('');
    try {
      await addCaseHistory({ ...form, lawyerId, year: Number(form.year) });
      setMsg('Case added to your history!');
      setHistory([...history, form]);
      setForm({ caseType: 'Criminal Law', description: '', outcome: 'WON', year: new Date().getFullYear() });
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to add');
    }
    setLoading(false);
  };

  const outcomeBadge = (o) => ({ WON: 'badge-success', LOST: 'badge-danger', SETTLED: 'badge-info' }[o] || '');

  return (
    <div>
      <div className="page-header">
        <div><h1>Case History</h1><p>Add past cases to strengthen your recommendation score.</p></div>
      </div>

      {profileLoading ? (
        <div className="card"><p style={{ textAlign: 'center', color: '#999' }}>Loading profile...</p></div>
      ) : !lawyerId ? (
        <div className="card">
          <p style={{ color: 'var(--danger)', fontWeight: 500 }}>{error || 'Please complete your profile first.'}</p>
          <a href="/lawyer/profile" className="btn btn-gold" style={{ marginTop: '0.75rem', display: 'inline-block' }}>Complete Profile</a>
        </div>
      ) : (
        <>
          <div className="card" style={{ marginBottom: '1.25rem' }}>
            <div className="card-title"><i className="ti ti-plus" /> Add Past Case</div>
            <form onSubmit={submit}>
              <div className="form-grid">
                <div className="form-group">
                  <label>Case Type</label>
                  <select name="caseType" value={form.caseType} onChange={handle}>
                    {['Criminal Law','Civil Law','Family Law','Corporate Law','Tax Law','Property Law'].map(t => <option key={t}>{t}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label>Outcome</label>
                  <select name="outcome" value={form.outcome} onChange={handle}>
                    <option value="WON">Won</option>
                    <option value="LOST">Lost</option>
                    <option value="SETTLED">Settled</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Year</label>
                  <input name="year" type="number" required min="1990" max={new Date().getFullYear()} value={form.year} onChange={handle} />
                </div>
                <div className="form-group form-full">
                  <label>Brief Description</label>
                  <textarea name="description" rows={3} placeholder="Summarise the case briefly..." value={form.description} onChange={handle} />
                </div>
              </div>
              {msg   && <p style={{ fontSize: 12, color: 'var(--success)', margin: '8px 0' }}>{msg}</p>}
              {error && <p style={{ fontSize: 12, color: 'var(--danger)',  margin: '8px 0' }}>{error}</p>}
              <button type="submit" className="btn btn-gold" style={{ marginTop: '0.75rem' }} disabled={loading}>
                <i className="ti ti-plus" /> {loading ? 'Adding...' : 'Add Case'}
              </button>
            </form>
          </div>

          {history.length > 0 && (
            <div className="card">
              <div className="card-title"><i className="ti ti-list" /> Your Case History</div>
              <div className="table-wrap">
                <table>
                  <thead><tr><th>Type</th><th>Description</th><th>Outcome</th><th>Year</th></tr></thead>
                  <tbody>
                    {history.map((h, i) => (
                      <tr key={i}>
                        <td>{h.caseType}</td>
                        <td style={{ maxWidth: '400px', whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>{h.description || '—'}</td>
                        <td><span className={`badge ${outcomeBadge(h.outcome)}`}>{h.outcome}</span></td>
                        <td>{h.year}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}