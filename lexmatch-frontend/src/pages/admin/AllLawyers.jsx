import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAdminLawyers, approveLawyer, suspendLawyer, reactivateLawyer } from '../../api';
import AdminSidebar from './AdminSidebar';

export default function AllLawyers() {
  const [lawyers,  setLawyers]  = useState([]);
  const [search,   setSearch]   = useState('');
  const [loading,  setLoading]  = useState(true);
  const navigate = useNavigate();

  const load = () => {
    setLoading(true);
    // /api/admin/lawyers returns LawyerAccountabilityDTO which has name, specialization,
    // rating, isApproved, isSuspended, totalCases etc.
    // For location + budget we also call /api/lawyers (public) and merge by lawyerId
    Promise.all([
      getAdminLawyers(),
      import('../../api').then(m => m.getAllLawyers()),
    ])
      .then(([adminRes, publicRes]) => {
        const adminList  = adminRes.data  || [];
        const publicList = publicRes.data || [];
        // Build a map of lawyerId -> public data for location/budget
        const publicMap = {};
        publicList.forEach(l => { publicMap[l.id] = l; });
        // Merge
        const merged = adminList.map(l => ({
          ...l,
          location:  publicMap[l.lawyerId]?.location  ?? l.location  ?? '',
          minBudget: publicMap[l.lawyerId]?.minBudget  ?? l.minBudget ?? null,
          hourlyRate:publicMap[l.lawyerId]?.hourlyRate ?? l.hourlyRate ?? null,
        }));
        setLawyers(merged);
      })
      .catch(() => {
        // Fallback to admin-only data
        getAdminLawyers()
          .then(r => setLawyers(r.data || []))
          .catch(() => {});
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const getName     = l => l.name     || '—';
  const getLocation = l => l.location || '—';
  const getBudget   = l => {
    const v = l.minBudget ?? l.hourlyRate;
    return v != null && !isNaN(Number(v)) ? `₹${Number(v).toLocaleString()}` : '—';
  };

  const filtered = lawyers.filter(l => {
    const q = search.toLowerCase();
    return (
      getName(l).toLowerCase().includes(q) ||
      (l.specialization || '').toLowerCase().includes(q) ||
      getLocation(l).toLowerCase().includes(q)
    );
  });

  const statusBadge = (l) => {
    if (l.isSuspended) return { cls: 'badge-danger',  label: 'SUSPENDED' };
    if (l.isApproved)  return { cls: 'badge-success', label: 'APPROVED'  };
    return               { cls: 'badge-gold',    label: 'PENDING'   };
  };

  const handleApprove    = async (id) => { try { await approveLawyer(id);    load(); } catch (e) { alert(e?.response?.data?.error || 'Failed'); } };
  const handleSuspend    = async (id) => { try { await suspendLawyer(id);    load(); } catch (e) { alert(e?.response?.data?.error || 'Failed'); } };
  const handleReactivate = async (id) => { try { await reactivateLawyer(id); load(); } catch (e) { alert(e?.response?.data?.error || 'Failed'); } };

  return (
    <div className="admin-layout">
      <AdminSidebar />
      <div className="admin-main">
        <div className="page-header">
          <div>
            <h1>All Lawyers</h1>
            <p>{lawyers.length} registered lawyers on the platform.</p>
          </div>
        </div>

        <div className="card" style={{ marginBottom: '1rem', padding: '0.75rem 1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <i className="ti ti-search" style={{ color: 'var(--ink3)' }} />
            <input
              placeholder="Search by name, specialization or location..."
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
                    <th>Name</th>
                    <th>Specialization</th>
                    <th>Location</th>
                    <th>Experience</th>
                    <th>Min Budget</th>
                    <th>Rating</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((l, i) => {
                    const { cls, label } = statusBadge(l);
                    return (
                      <tr key={l.lawyerId ?? l.id ?? i}>
                        <td style={{ color: 'var(--ink3)', fontSize: 12 }}>{i + 1}</td>
                        <td style={{ fontWeight: 500 }}>{getName(l)}</td>
                        <td>{l.specialization || '—'}</td>
                        <td>{getLocation(l)}</td>
                        <td>{l.experienceYears != null ? `${l.experienceYears} yrs` : '—'}</td>
                        <td>{getBudget(l)}</td>
                        <td>{l.rating != null ? l.rating.toFixed(1) : '—'}</td>
                        <td><span className={`badge ${cls}`}>{label}</span></td>
                        <td style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                          {!l.isApproved && !l.isSuspended && (
                            <button className="btn btn-sm btn-success" onClick={() => handleApprove(l.lawyerId)}>
                              Approve
                            </button>
                          )}
                          {!l.isSuspended ? (
                            <button className="btn btn-sm btn-danger" onClick={() => handleSuspend(l.lawyerId)}>
                              Suspend
                            </button>
                          ) : (
                            <button className="btn btn-sm" onClick={() => handleReactivate(l.lawyerId)}>
                              Reactivate
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                  {filtered.length === 0 && (
                    <tr>
                      <td colSpan="9" style={{ textAlign: 'center', color: 'var(--ink3)', padding: '1.5rem 0', fontSize: 13 }}>
                        {search ? `No results for "${search}"` : 'No lawyers found.'}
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