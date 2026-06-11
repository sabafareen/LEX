import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminSidebar from './AdminSidebar';
// Sidebar is provided by Layout
import { getPendingLawyers, approveLawyer, rejectLawyer } from '../../api';

const NAV = [
  { icon: 'ti-layout-dashboard', label: 'Dashboard',       path: '/admin' },
  { icon: 'ti-user-check',       label: 'Pending Lawyers', path: '/admin/pending' },
  { icon: 'ti-users',            label: 'All Lawyers',     path: '/admin/lawyers' },
];

export default function PendingLawyers() {
  const [pending, setPending] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast,   setToast]   = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    getPendingLawyers()
      .then(r => setPending(r.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2500);
  };

  const approve = async (id) => {
    try {
      await approveLawyer(id);
      setPending(pending.filter(l => l.id !== id));
      showToast('Lawyer approved successfully');
    } catch { showToast('Action failed'); }
  };

  const reject = async (id) => {
    try {
      await rejectLawyer(id);
      setPending(pending.filter(l => l.id !== id));
      showToast('Lawyer rejected');
    } catch { showToast('Action failed'); }
  };

  return (
    <div className="admin-layout">
      <AdminSidebar />
      <div className="admin-main">
        <div className="page-header">
          <div>
            <h1>Pending Verifications</h1>
            <p>Review BCI certificates before approving.</p>
          </div>
          <span className="badge badge-gold">{pending.length} pending</span>
        </div>

        {toast && (
          <div className="notification" style={{ marginBottom: '1rem', background: 'var(--success-lt)', borderColor: 'var(--success)', color: 'var(--success)' }}>
            <i className="ti ti-check" /> {toast}
          </div>
        )}

        {loading ? (
          <p style={{ color: 'var(--ink3)' }}>Loading...</p>
        ) : pending.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', padding: '3rem 0' }}>
            <i className="ti ti-circle-check" style={{ fontSize: 36, color: 'var(--success)', marginBottom: 10, display: 'block' }} />
            <p style={{ color: 'var(--ink3)' }}>All caught up — no pending lawyers.</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {pending.map(l => (
              <div key={l.id} className="card">
                {/* Header */}
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: 10 }}>
                  <div style={{ width: 38, height: 38, borderRadius: '50%', background: 'var(--paper2)', color: 'var(--ink)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 500, flexShrink: 0 }}>
                    {(l.name || 'L').split(' ').map(w => w[0]).join('').slice(0, 2)}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 500 }}>{l.name}</div>
                    <div style={{ fontSize: 12, color: 'var(--ink3)' }}>{l.specialization} · {l.location} · {l.experienceYears} yrs</div>
                  </div>
                  <span className="badge badge-gold">Pending</span>
                </div>

                {/* Credentials */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 12 }}>
                  {[
                    ['BCI Certificate', l.bciCertificate],
                    ['Enrollment No.', l.enrollmentNumber],
                    ['Experience', `${l.experienceYears} years`],
                    ['Min Budget', `₹${Number(l.minBudget).toLocaleString()}`],
                  ].map(([k, v]) => (
                    <div key={k}>
                      <div style={{ fontSize: 11, color: 'var(--ink3)' }}>{k}</div>
                      <div style={{ fontSize: 13, fontWeight: 500 }}>{v}</div>
                    </div>
                  ))}
                </div>

                {/* Actions */}
                <div style={{ display: 'flex', gap: 8, paddingTop: 10, borderTop: '0.5px solid var(--border)' }}>
                  <button className="btn btn-success btn-sm" onClick={() => approve(l.id)}><i className="ti ti-check" /> Approve</button>
                  <button className="btn btn-danger btn-sm" onClick={() => reject(l.id)}><i className="ti ti-x" /> Reject</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}