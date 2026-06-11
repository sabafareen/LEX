import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAuditLogs } from '../../api';
import AdminSidebar from './AdminSidebar';

export default function AdminAuditPage() {
  const [auditLogs, setAuditLogs] = useState([]);
  const [loading,   setLoading]   = useState(true);
  const [error,     setError]     = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    getAuditLogs()
      .then(r => setAuditLogs(r.data))
      .catch(() => setError('Failed to load audit logs.'))
      .finally(() => setLoading(false));
  }, []);

  const actionColor = action => ({
    APPROVE_LAWYER:    '#2e7d32',
    SUSPEND_LAWYER:    '#c62828',
    REACTIVATE_LAWYER: '#1565c0',
    SUSPEND_CLIENT:    '#c62828',
    REACTIVATE_CLIENT: '#1565c0',
  }[action] || 'inherit');

  return (
    <div className="admin-layout">
      <AdminSidebar />
      <div className="admin-main">
        <div className="page-header">
          <div>
            <h1>Audit Logs</h1>
            <p>System activities and administrative actions.</p>
          </div>
        </div>

        {loading ? (
          <p style={{ color: 'var(--ink3)' }}>Loading...</p>
        ) : error ? (
          <div className="card" style={{ padding: '1.5rem', color: '#c62828' }}>{error}</div>
        ) : (
          <div className="card">
            <div className="card-title">Audit Trail</div>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Timestamp</th>
                    <th>Admin</th>
                    <th>Action</th>
                    <th>Target Type</th>
                    <th>Target ID</th>
                    <th>Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {auditLogs.length > 0 ? (
                    auditLogs.map((log, i) => (
                      <tr key={i}>
                        <td style={{ color: 'var(--ink3)', fontSize: 12, whiteSpace: 'nowrap' }}>
                          {log.createdAt
                            ? new Date(log.createdAt).toLocaleString('en-IN')
                            : log.timestamp ?? '—'}
                        </td>
                        <td style={{ fontWeight: 500 }}>
                          {log.admin?.name ?? log.adminName ?? log.admin ?? '—'}
                        </td>
                        <td>
                          <span style={{
                            fontWeight: 600,
                            color: actionColor(log.action),
                            fontSize: 12,
                            letterSpacing: '0.02em',
                          }}>
                            {log.action ?? '—'}
                          </span>
                        </td>
                        <td>{log.targetType ?? '—'}</td>
                        <td style={{ color: 'var(--ink3)', fontSize: 12 }}>{log.targetId ?? '—'}</td>
                        <td style={{ maxWidth: 250, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {log.notes ?? log.details ?? '—'}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="6" style={{ textAlign: 'center', color: 'var(--ink3)', padding: '2rem 0' }}>
                        No audit logs available yet
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}