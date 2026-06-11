import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminSidebar from './AdminSidebar';
import { getAdminDashboard } from '../../api';
import '../../styles/admin.css';

const StatCard = ({ label, value, color }) => (
  <div className={`stat-card stat-${color}`}>
    <div className="stat-info">
      <div className="stat-value">{value ?? '—'}</div>
      <div className="stat-label">{label}</div>
    </div>
  </div>
);

function AdminDashboard() {
  const [stats,   setStats]   = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    getAdminDashboard()
      .then(res => setStats(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="admin-layout">
      <AdminSidebar />
      <div className="admin-main">
        <div className="admin-topbar">
          <h1>Dashboard</h1>
          <span className="topbar-date">
            {new Date().toLocaleDateString('en-IN', {
              weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
            })}
          </span>
        </div>

        {loading ? (
          <div className="admin-loading">Loading dashboard...</div>
        ) : (
          <>
            <section className="stats-section">
              <h2 className="section-title">Case Overview</h2>
              <div className="stats-grid">
                <StatCard label="Total Cases"  value={stats?.totalCases}      color="blue"   />
                <StatCard label="Open"         value={stats?.openCases}       color="yellow" />
                <StatCard label="In Progress"  value={stats?.inProgressCases} color="orange" />
                <StatCard label="Successful"   value={stats?.successCases}    color="green"  />
                <StatCard label="Failed"       value={stats?.failedCases}     color="red"    />
                <StatCard label="Closed"       value={stats?.closedCases}     color="gray"   />
              </div>
            </section>

            <section className="stats-section">
              <h2 className="section-title">Users Overview</h2>
              <div className="stats-grid">
                <StatCard label="Total Lawyers"      value={stats?.totalLawyers}           color="purple" />
                <StatCard label="Pending Approval"   value={stats?.pendingApprovalLawyers} color="yellow" />
                <StatCard label="Total Clients"      value={stats?.totalClients}           color="blue"   />
                <StatCard label="Suspended Accounts" value={stats?.suspendedAccounts}      color="red"    />
              </div>
            </section>

            {stats?.pendingApprovalLawyers > 0 && (
              <div className="admin-alert">
                <strong>{stats.pendingApprovalLawyers} lawyer(s)</strong> are waiting for approval.
                <button className="alert-link" onClick={() => navigate('/admin/lawyers/pending')}>
                  Review Now
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;