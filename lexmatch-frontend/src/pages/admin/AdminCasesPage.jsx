import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAllCases } from '../../api';
import AdminSidebar from './AdminSidebar';

export default function AdminCasesPage() {
  const [cases,   setCases]   = useState([]);
  const [search,  setSearch]  = useState('');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    getAllCases()
      .then(r => setCases(Array.isArray(r.data) ? r.data : []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const getType   = c => c.caseType || c.title || c.type || '—';
  const getBudget = c => {
    const v = c.budget ?? c.minBudget;
    return v != null && !isNaN(Number(v)) ? `₹${Number(v).toLocaleString()}` : '—';
  };
  const getClient = c => c.clientName || c.client?.user?.name || c.client?.name || '—';
  const getLawyer = c => c.lawyerName || c.lawyer?.user?.name || c.lawyer?.name || 'Unassigned';

  const filtered = cases.filter(c => {
    const q = search.toLowerCase();
    return (
      getType(c).toLowerCase().includes(q) ||
      (c.description ?? '').toLowerCase().includes(q) ||
      (c.status ?? '').toLowerCase().includes(q) ||
      getClient(c).toLowerCase().includes(q)
    );
  });

  const statusBadge = s => ({
    OPEN:        'badge-gold',
    SUBMITTED:   'badge-gold',
    MATCHED:     'badge-success',
    IN_PROGRESS: 'badge-blue',
    SUCCESS:     'badge-success',
    FAILED:      'badge-danger',
    CLOSED:      'badge-gray',
  }[s] || 'badge-gray');

  return (
    <div className="admin-layout">
      <AdminSidebar />
      <div className="admin-main">
        <div className="page-header">
          <div>
            <h1>All Cases</h1>
            <p>{cases.length} total cases in the system.</p>
          </div>
        </div>

        <div className="card" style={{ marginBottom: '1rem', padding: '0.75rem 1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <i className="ti ti-search" style={{ color: 'var(--ink3)' }} />
            <input
              placeholder="Search by type, description, client or status..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{ border: 'none', outline: 'none', flex: 1, fontSize: 13,
                fontFamily: 'inherit', background: 'transparent', color: 'var(--ink)' }}
            />
            {search && <button className="btn btn-sm" onClick={() => setSearch('')}>Clear</button>}
          </div>
        </div>

        <div className="card">
          {loading ? (
            <p style={{ color: 'var(--ink3)' }}>Loading...</p>
          ) : (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Case Type</th>
                    <th>Description</th>
                    <th>Client</th>
                    <th>Lawyer</th>
                    <th>Budget</th>
                    <th>Status</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.length > 0 ? filtered.map((c, i) => (
                    <tr key={c.id ?? i}>
                      <td style={{ color: 'var(--ink3)', fontSize: 12 }}>{i + 1}</td>
                      <td style={{ fontWeight: 500 }}>{getType(c)}</td>
                      <td style={{ maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {c.description || '—'}
                      </td>
                      <td>{getClient(c)}</td>
                      <td>{getLawyer(c)}</td>
                      <td>{getBudget(c)}</td>
                      <td><span className={`badge ${statusBadge(c.status)}`}>{c.status || '—'}</span></td>
                      <td style={{ color: 'var(--ink3)', fontSize: 12 }}>
                        {c.createdAt ? new Date(c.createdAt).toLocaleDateString() : '—'}
                      </td>
                    </tr>
                  )) : (
                    <tr>
                      <td colSpan="8" style={{ textAlign: 'center', color: 'var(--ink3)', padding: '1.5rem 0' }}>
                        No cases found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}