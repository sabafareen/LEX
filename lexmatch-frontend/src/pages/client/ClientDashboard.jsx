import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import StatCard from '../../components/StatCard';
import { getMyCases } from '../../api';
import { getUser } from '../../utils/auth';

export default function ClientDashboard() {
  const navigate = useNavigate();
  const user     = getUser('CLIENT') || {};
  const name     = user.name;

  const [cases,   setCases]   = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMyCases()
      .then(r => setCases(r.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const open       = cases.filter(c => c.status === 'OPEN').length;
  const inProgress = cases.filter(c => c.status === 'IN_PROGRESS').length;

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Good morning, {name}</h1>
          <p>Here is your legal case summary.</p>
        </div>
        <span className="badge badge-info">Client</span>
      </div>

      <div className="stats-grid">
        <StatCard value={cases.length} label="Total Cases"   icon="ti-folder" />
        <StatCard value={open}         label="Open Cases"    icon="ti-clock"  color="var(--gold)" />
        <StatCard value={inProgress}   label="In Progress"   icon="ti-loader" color="var(--success)" />
        <StatCard value={cases.filter(c => c.status === 'CLOSED').length} label="Closed" icon="ti-check" />
      </div>

      <div className="card">
        <div className="card-title"><i className="ti ti-clock" /> Recent Cases</div>
        {loading ? (
          <p style={{ color: 'var(--ink3)', fontSize: 13 }}>Loading cases...</p>
        ) : cases.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '2rem 0' }}>
            <p style={{ color: 'var(--ink3)', marginBottom: 12 }}>No cases submitted yet.</p>
            <button className="btn btn-gold" onClick={() => navigate('/submit-case')}>+ Submit your first case</button>
          </div>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr><th>Type</th><th>Description</th><th>Budget</th><th>Status</th><th>Date</th></tr>
              </thead>
              <tbody>
                {cases.map(c => (
                  <tr key={c.id}>
                    <td>{c.caseType}</td>
                    <td style={{ maxWidth: 180, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{c.description}</td>
                    <td>₹{Number(c.budget).toLocaleString()}</td>
                    <td><span className={`badge ${c.status === 'IN_PROGRESS' ? 'badge-success' : c.status === 'OPEN' ? 'badge-gold' : 'badge-info'}`}>{c.status}</span></td>
                    <td style={{ color: 'var(--ink3)', fontSize: 12 }}>{new Date(c.createdAt).toLocaleDateString()}</td>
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