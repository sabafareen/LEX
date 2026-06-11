import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getMyCases } from '../../api';

export default function MyCases() {
  const navigate  = useNavigate();
  const [cases,   setCases]   = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMyCases()
      .then(r => setCases(Array.isArray(r.data) ? r.data : []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const statusBadge = (s) => ({
    OPEN:        'badge-gold',
    IN_PROGRESS: 'badge-blue',
    CLOSED:      'badge-gray',
    SUCCESS:     'badge-success',
    FAILED:      'badge-danger',
  }[s] || 'badge-gray');

  const formatBudget = (val) => {
    if (val == null || val === '') return '—';
    const n = Number(val);
    return isNaN(n) ? '—' : `₹${n.toLocaleString()}`;
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>My Cases</h1>
          <p>Track all submitted cases and view matched lawyers.</p>
        </div>
        <button className="btn btn-gold" onClick={() => navigate('/submit-case')}>
          <i className="ti ti-plus" /> New Case
        </button>
      </div>

      <div className="card">
        {loading ? (
          <p style={{ color: 'var(--ink3)' }}>Loading...</p>
        ) : cases.length === 0 ? (
          <p style={{ color: 'var(--ink3)', textAlign: 'center', padding: '2rem 0' }}>
            No cases yet. <button className="btn btn-sm btn-gold" onClick={() => navigate('/submit-case')}>Submit your first case</button>
          </p>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Type</th>
                  <th>Description</th>
                  <th>Location</th>
                  <th>Budget</th>
                  <th>Urgency</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {cases.map((c, i) => (
                  <tr key={c.id}>
                    <td style={{ color: 'var(--ink3)' }}>{i + 1}</td>
                    <td style={{ fontWeight: 500 }}>{c.caseType || c.title || '—'}</td>
                    <td style={{ maxWidth: 180, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {c.description || '—'}
                    </td>
                    <td>{c.location || '—'}</td>
                    <td>{formatBudget(c.budget)}</td>
                    <td>
                      <span className="badge badge-gray" style={{ fontSize: 11 }}>
                        {c.urgency || '—'}
                      </span>
                    </td>
                    <td>
                      <span className={`badge ${statusBadge(c.status)}`}>{c.status || '—'}</span>
                    </td>
                    <td>
                      <button className="btn btn-sm"
                        onClick={() => navigate(`/recommendations?caseId=${c.id}`)}>
                        View Lawyers
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}