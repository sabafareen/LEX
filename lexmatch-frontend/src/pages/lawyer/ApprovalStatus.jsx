import React, { useState, useEffect } from 'react';
import { getLawyerStatus } from '../../api';
import { getUser } from '../../utils/auth';

const STEPS = ['Registered', 'Profile Submitted', 'BCI Verified', 'Admin Approved'];

export default function ApprovalStatus() {
  const user = getUser('LAWYER') || {};
  const userId = user.userId;
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userId) {
      setLoading(false);
      return;
    }
    getLawyerStatus(userId)
      .then(r => setProfile(r.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [userId]);

  const status = profile?.status;
  const doneSteps = status === 'APPROVED' ? 4 : status === 'REJECTED' ? 3 : 2;

  const statusConfig = {
    APPROVED: {
      bg: 'var(--success-lt)', border: 'var(--success)', color: 'var(--success)',
      msg: 'Your profile is approved and active. You appear in client recommendations.',
      icon: 'ti-shield-check'
    },
    PENDING: {
      bg: '#FFFDE7', border: '#B8860B', color: '#7A5800',
      msg: 'Your profile is under review. Admin will verify your BCI certificate and enrollment number.',
      icon: 'ti-clock'
    },
    REJECTED: {
      bg: 'var(--danger-lt)', border: 'var(--danger)', color: 'var(--danger)',
      msg: 'Your profile was rejected. Check that your BCI certificate and enrollment number are valid and contact support.',
      icon: 'ti-alert-circle'
    }
  };
  const cfg = statusConfig[status] || statusConfig.PENDING;

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Approval Status</h1>
          <p>Track your admin verification progress.</p>
        </div>
      </div>

      {/* 4-step tracker */}
      <div className="card" style={{ marginBottom: '1.25rem' }}>
        <div style={{ display: 'flex', gap: 0 }}>
          {STEPS.map((s, i) => {
            const done = i < doneSteps;
            const active = i === doneSteps - 1;
            return (
              <div key={s} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative' }}>
                {i < STEPS.length - 1 && (
                  <div style={{ position: 'absolute', top: 13, left: 'calc(50% + 14px)', right: 'calc(-50% + 14px)', height: 1, background: done ? 'var(--success)' : 'var(--border)' }} />
                )}
                <div style={{ width: 28, height: 28, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 500, marginBottom: 6, zIndex: 1, background: done ? 'var(--success)' : active ? 'var(--ink)' : 'var(--paper2)', color: done || active ? '#fff' : 'var(--ink3)', border: '0.5px solid var(--border)' }}>
                  {done ? <i className="ti ti-check" /> : i + 1}
                </div>
                <div style={{ fontSize: 11, color: 'var(--ink3)', textAlign: 'center' }}>{s}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Status banner */}
      {loading ? (
        <p style={{ color: 'var(--ink3)' }}>Loading status...</p>
      ) : !profile ? (
        <div className="card"><p style={{ color: 'var(--ink3)' }}>No profile found. Please complete your profile first.</p></div>
      ) : (
        <div className="card" style={{ borderColor: cfg.border, background: cfg.bg }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <i className={`ti ${cfg.icon}`} style={{ fontSize: 24, color: cfg.color }} />
            <div>
              <div style={{ fontWeight: 500, color: cfg.color }}>{status}</div>
              <div style={{ fontSize: 13, color: cfg.color, opacity: 0.8, marginTop: 3 }}>{cfg.msg}</div>
            </div>
          </div>

          {/* Profile details */}
          <div style={{ marginTop: 14, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, paddingTop: 12, borderTop: `0.5px solid ${cfg.border}` }}>
            {[['Specialization', profile.specialization], ['Location', profile.location]].map(([k, v]) => (
              <div key={k}>
                <div style={{ fontSize: 11, color: cfg.color, opacity: 0.7 }}>{k}</div>
                <div style={{ fontSize: 13, fontWeight: 500, color: cfg.color }}>{v}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
