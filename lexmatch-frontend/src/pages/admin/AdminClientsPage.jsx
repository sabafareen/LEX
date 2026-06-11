import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAllClients, suspendClient, reactivateClient } from '../../api';
import AdminSidebar from './AdminSidebar';

export default function AdminClientsPage() {
  const [clients, setClients] = useState([]);
  const [search,  setSearch]  = useState('');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const load = () => {
    setLoading(true);
    getAllClients()
      .then(r => setClients(r.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  // Backend returns User objects directly (not nested under .user)
  const getName  = c => c.user?.name  ?? c.name  ?? '—';
  const getEmail = c => c.user?.email ?? c.email ?? '—';
  const getDate  = c => {
    const d = c.user?.createdAt ?? c.createdAt;
    return d ? new Date(d).toLocaleDateString() : '—';
  };
  const getSuspended = c => c.user?.isSuspended ?? c.isSuspended ?? false;

  const filtered = clients.filter(c => {
    const q = search.toLowerCase();
    return getName(c).toLowerCase().includes(q) || getEmail(c).toLowerCase().includes(q);
  });

  const handleSuspend = async (id) => {
    try { await suspendClient(id); load(); } catch (e) { alert(e?.response?.data?.error || 'Failed'); }
  };
  const handleReactivate = async (id) => {
    try { await reactivateClient(id); load(); } catch (e) { alert(e?.response?.data?.error || 'Failed'); }
  };

  return (
    <div className="admin-layout">
      <AdminSidebar />
      <div className="admin-main">
        <div className="page-header">
          <div>
            <h1>All Clients</h1>
            <p>{clients.length} registered clients on the platform.</p>
          </div>
        </div>

        {/* Search */}
        <div className="card" style={{ marginBottom: '1rem', padding: '0.75rem 1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <i className="ti ti-search" style={{ color: 'var(--ink3)' }} />
            <input
              placeholder="Search by name or email..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{ border: 'none', outline: 'none', flex: 1, fontSize: 13,
                fontFamily: 'inherit', background: 'transparent', color: 'var(--ink)' }}
            />
            {search && (
              <button className="btn btn-sm" onClick={() => setSearch('')}>Clear</button>
            )}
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
                    <th>Name</th>
                    <th>Email</th>
                    <th>Status</th>
                    <th>Joined</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.length > 0 ? filtered.map((c, i) => {
                    const suspended = getSuspended(c);
                    return (
                      <tr key={c.id ?? i}>
                        <td style={{ color: 'var(--ink3)', fontSize: 12 }}>{i + 1}</td>
                        <td style={{ fontWeight: 500 }}>{getName(c)}</td>
                        <td>{getEmail(c)}</td>
                        <td>
                          <span className={`badge ${suspended ? 'badge-danger' : 'badge-success'}`}>
                            {suspended ? 'Suspended' : 'Active'}
                          </span>
                        </td>
                        <td style={{ color: 'var(--ink3)', fontSize: 12 }}>{getDate(c)}</td>
                        <td style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                          {suspended ? (
                            <button className="btn btn-sm" onClick={() => handleReactivate(c.id)}>
                              Reactivate
                            </button>
                          ) : (
                            <button className="btn btn-sm btn-danger" onClick={() => handleSuspend(c.id)}>
                              Suspend
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  }) : (
                    <tr>
                      <td colSpan="6" style={{ textAlign: 'center', color: 'var(--ink3)', padding: '1.5rem 0' }}>
                        No clients found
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