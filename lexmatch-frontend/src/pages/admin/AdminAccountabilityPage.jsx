import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAccountabilityData } from '../../api'; // ✅ correct export name from your api.js
import AdminSidebar from './AdminSidebar';

export default function AdminAccountabilityPage() {
  const [lawyers, setLawyers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    getAccountabilityData()
      .then(r => setLawyers(r.data))
      .catch(() => setError('Failed to load accountability data.'))
      .finally(() => setLoading(false));
  }, []);

  const total      = lawyers.length;
  const approved   = lawyers.filter(l => l.isApproved).length;
  const suspended  = lawyers.filter(l => l.isSuspended).length;
  const totalCases = lawyers.reduce((sum, l) => sum + (l.totalCases ?? 0), 0);

  return (
    <div className="admin-layout">
      <AdminSidebar />
      <div className="admin-main">
        <div className="page-header">
          <div>
            <h1>Accountability &amp; Reports</h1>
            <p>Track lawyer performance and platform accountability.</p>
          </div>
        </div>

        {loading ? (
          <p style={{ color: 'var(--ink3)' }}>Loading...</p>
        ) : error ? (
          <div className="card" style={{ padding: '1.5rem', color: '#c62828' }}>{error}</div>
        ) : (
          <>
            <div className="stats-grid" style={{ marginBottom: '1.5rem' }}>
              <div className="card" style={{ padding: '1.5rem', textAlign: 'center' }}>
                <div style={{ fontSize: 32, fontWeight: 700, color: 'var(--gold)' }}>{total}</div>
                <div style={{ fontSize: 13, color: 'var(--ink3)', marginTop: 8 }}>Total Lawyers</div>
              </div>
              <div className="card" style={{ padding: '1.5rem', textAlign: 'center' }}>
                <div style={{ fontSize: 32, fontWeight: 700, color: 'var(--success)' }}>{approved}</div>
                <div style={{ fontSize: 13, color: 'var(--ink3)', marginTop: 8 }}>Approved</div>
              </div>
              <div className="card" style={{ padding: '1.5rem', textAlign: 'center' }}>
                <div style={{ fontSize: 32, fontWeight: 700, color: '#D32F2F' }}>{suspended}</div>
                <div style={{ fontSize: 13, color: 'var(--ink3)', marginTop: 8 }}>Suspended</div>
              </div>
              <div className="card" style={{ padding: '1.5rem', textAlign: 'center' }}>
                <div style={{ fontSize: 32, fontWeight: 700, color: 'var(--ink)' }}>{totalCases}</div>
                <div style={{ fontSize: 13, color: 'var(--ink3)', marginTop: 8 }}>Total Cases Handled</div>
              </div>
            </div>

            <div className="card">
              <div className="card-title">Lawyer Performance Breakdown</div>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Name</th>
                      <th>Specialization</th>
                      <th>Rating</th>
                      <th>Total</th>
                      <th>Open</th>
                      <th>In Progress</th>
                      <th>Success</th>
                      <th>Failed</th>
                      <th>Closed</th>
                      <th>Success %</th>
                      <th>Fail %</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {lawyers.length > 0 ? lawyers.map((l, i) => (
                      <tr key={l.lawyerId ?? i}>
                        <td style={{ color: 'var(--ink3)', fontSize: 12 }}>{i + 1}</td>
                        <td style={{ fontWeight: 500 }}>{l.name ?? '—'}</td>
                        <td>{l.specialization ?? '—'}</td>
                        <td>{l.rating != null ? l.rating.toFixed(1) : '—'}</td>
                        <td>{l.totalCases ?? 0}</td>
                        <td>{l.openCases ?? 0}</td>
                        <td>{l.inProgressCases ?? 0}</td>
                        <td style={{ color: '#2e7d32', fontWeight: 600 }}>{l.successCases ?? 0}</td>
                        <td style={{ color: '#c62828', fontWeight: 600 }}>{l.failedCases ?? 0}</td>
                        <td>{l.closedCases ?? 0}</td>
                        <td style={{ color: '#2e7d32' }}>{l.successRate != null ? `${l.successRate}%` : '—'}</td>
                        <td style={{ color: '#c62828' }}>{l.failureRate != null ? `${l.failureRate}%` : '—'}</td>
                        <td>
                          <span className={`badge ${l.isSuspended ? 'badge-danger' : l.isApproved ? 'badge-success' : 'badge-gold'}`}>
                            {l.isSuspended ? 'Suspended' : l.isApproved ? 'Approved' : 'Pending'}
                          </span>
                        </td>
                      </tr>
                    )) : (
                      <tr>
                        <td colSpan="13" style={{ textAlign: 'center', color: 'var(--ink3)', padding: '2rem 0' }}>
                          No lawyer data available yet
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}