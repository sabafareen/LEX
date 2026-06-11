import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import StatCard from '../../components/StatCard';
import { getLawyerStatus } from '../../api';
import { getUser } from '../../utils/auth';

export default function LawyerDashboard() {
  const navigate = useNavigate();
  const user     = getUser('LAWYER') || {};
  const name     = user.name;
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    // Uses /lawyers/me — JWT token identifies the user, no userId in URL
    getLawyerStatus()
      .then(r => setProfile(r.data))
      .catch(() => {});
  }, []);

  const isApproved = profile?.isApproved === true;

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Welcome, {name}</h1>
          <p>Manage your profile and track your approval status.</p>
        </div>
        <span className={`badge ${isApproved ? 'badge-success' : 'badge-gold'}`}>
          {isApproved ? 'Verified' : 'Pending Approval'}
        </span>
      </div>

      {!profile ? (
        <div className="notification" style={{ marginBottom: '1.25rem' }}>
          <i className="ti ti-alert-circle" />
          Profile not set up yet.
          <button className="btn btn-sm" style={{ marginLeft: 'auto' }}
            onClick={() => navigate('/lawyer/profile')}>
            Complete Profile →
          </button>
        </div>
      ) : (
        <div className="card" style={{
          borderColor: isApproved ? 'var(--success)' : 'var(--gold)',
          background: isApproved ? 'var(--success-lt)' : 'var(--gold-lt)',
          marginBottom: '1.25rem'
        }}>
          <p style={{ fontWeight: 500, color: isApproved ? 'var(--success)' : 'var(--gold-dk)' }}>
            {isApproved
              ? 'Your profile is approved — you appear in client searches.'
              : 'Your profile is under review by the admin.'}
          </p>
        </div>
      )}

      <div className="stats-grid">
        <StatCard value={profile?.experienceYears || '–'} label="Years Experience"  icon="ti-briefcase" />
        <StatCard value={profile?.specialization  || '–'} label="Specialization"    icon="ti-scale" />
        <StatCard value={profile?.hourlyRate ? `₹${profile.hourlyRate}` : '–'} label="Hourly Rate" icon="ti-currency-rupee" />
        <StatCard value={isApproved ? 'APPROVED' : 'PENDING'} label="Approval Status"
          color={isApproved ? 'var(--success)' : 'var(--gold)'} icon="ti-shield" />
      </div>

      <div className="card">
        <div className="card-title">
          <i className="ti ti-chart-bar" /> Recommendation Score Factors
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          {[
            ['Specialization match', '+30', '#185FA5'],
            ['Experience years',     '+30', '#0F6E56'],
            ['Rating',               '+20', '#B8860B'],
            ['Approval status',      '+20', '#993C1D'],
          ].map(([l, v, c]) => (
            <div key={l} style={{ background: 'var(--paper2)', borderRadius: 7, padding: '10px 12px', display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontSize: 12.5, color: 'var(--ink3)' }}>{l}</span>
              <span style={{ fontSize: 13, fontWeight: 500, color: c }}>{v}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}