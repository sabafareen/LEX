import React from 'react';

const COLORS = [
  { bg: '#E6F1FB', color: '#0C447C' },
  { bg: '#E1F5EE', color: '#085041' },
  { bg: '#FAECE7', color: '#712B13' },
  { bg: '#FBEAF0', color: '#72243E' },
  { bg: '#FAEEDA', color: '#633806' },
];

export default function LawyerCard({ lawyer, rank, score, onContact }) {
  const c    = COLORS[(rank - 1) % COLORS.length];
  const name = lawyer.name || lawyer.user?.name || 'Lawyer';
  const initials = name.split(' ').map(w => w[0]).join('').slice(0, 2);

  const handleContact = () => {
    if (onContact) {
      onContact({ lawyer, rank, score });
    }
  };

  return (
    <div className="card" style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 12,
      overflow: 'hidden',
      position: 'relative'
    }}>
      {/* Rank badge - top right */}
      <div style={{
        position: 'absolute',
        top: 12,
        right: 12,
        background: 'linear-gradient(135deg, var(--gold), var(--gold-dk))',
        color: '#fff',
        padding: '6px 12px',
        borderRadius: '20px',
        fontSize: '12px',
        fontWeight: '700',
        boxShadow: '0 4px 12px rgba(212, 175, 55, 0.3)'
      }}>
        {score !== null && score !== undefined ? `#${rank} Match` : `#${rank}`}
      </div>

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
        <div style={{
          width: 48,
          height: 48,
          borderRadius: '12px',
          background: `linear-gradient(135deg, ${c.bg}, ${c.bg}dd)`,
          color: c.color,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 16,
          fontWeight: '700',
          flexShrink: 0,
          boxShadow: 'var(--shadow-md)'
        }}>
          {initials}
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: '700', fontSize: 15, color: 'var(--ink)' }}>{name}</div>
          <div style={{ fontSize: 13, color: 'var(--ink3)', marginTop: 3 }}>
            {lawyer.specialization} · {lawyer.location}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 4 }}>
            <span style={{ fontSize: 12, color: 'var(--success)', fontWeight: '600' }}>
              ✓ Verified Professional
            </span>
            {lawyer.rating && lawyer.rating > 0 ? (
              <span style={{ fontSize: 12, color: 'var(--gold-dk)', fontWeight: '700', display: 'flex', alignItems: 'center', gap: 2 }}>
                ★ {Number(lawyer.rating).toFixed(1)}
              </span>
            ) : null}
          </div>
        </div>
      </div>

      {/* Meta Stats */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 10,
        padding: '10px 0'
      }}>
        <div style={{
          background: 'var(--info-lt)',
          padding: '8px 10px',
          borderRadius: '8px',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '11px', color: 'var(--info)', fontWeight: '600', marginBottom: '2px' }}>Experience</div>
          <div style={{ fontSize: '16px', fontWeight: '700', color: 'var(--info)' }}>{lawyer.experienceYears}+ Yrs</div>
        </div>
        <div style={{
          background: 'var(--gold-lt)',
          padding: '8px 10px',
          borderRadius: '8px',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '11px', color: 'var(--gold-dk)', fontWeight: '600', marginBottom: '2px' }}>Min Budget</div>
          <div style={{ fontSize: '14px', fontWeight: '700', color: 'var(--gold-dk)' }}>
            ₹{Number(lawyer.minBudget || lawyer.hourlyRate || 0).toLocaleString()}
          </div>
        </div>
      </div>

      {/* Score bar */}
      {score !== null && score !== undefined && (
        <div style={{ paddingTop: '4px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
            <span style={{ fontSize: '12px', fontWeight: '600', color: 'var(--ink2)' }}>Match Score</span>
            <span style={{ fontSize: '14px', fontWeight: '700', color: 'var(--success)' }}>
              {score}%
            </span>
          </div>
          <div className="score-bar">
            <div className="score-fill" style={{ width: `${score}%` }} />
          </div>
        </div>
      )}

      {/* Tags */}
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        <span className="badge" style={{
          background: 'var(--secondary-light)',
          color: '#fff',
          fontSize: '11px'
        }}>
          <i className="ti ti-map-pin" style={{ fontSize: '11px', marginRight: '2px' }} />
          {lawyer.location}
        </span>
        <span className="badge" style={{
          background: 'var(--info-lt)',
          color: 'var(--info)',
          fontSize: '11px'
        }}>
          <i className="ti ti-briefcase" style={{ fontSize: '11px', marginRight: '2px' }} />
          {lawyer.specialization}
        </span>
      </div>

      <button
        className="btn btn-gold"
        style={{
          width: '100%',
          justifyContent: 'center',
          marginTop: 4,
          fontSize: '13px',
          fontWeight: '700'
        }}
        onClick={handleContact}
      >
        <i className="ti ti-message-circle" /> Contact Lawyer
      </button>
    </div>
  );
}