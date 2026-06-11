import React from 'react';

export default function StatCard({
  value, label, trend, color, icon
}) {
  return (
    <div className="stat-box">
      {icon && (
        <i className={`ti ${icon}`}
          style={{ fontSize: 20, color: color || 'var(--gold)',
            marginBottom: 6, display: 'block' }} />
      )}
      <div className="stat-val"
        style={color ? { color } : {}}>
        {value}
      </div>
      <div className="stat-lbl">{label}</div>
      {trend && (
        <div style={{ fontSize: 11.5, marginTop: 5,
          color: 'var(--success)' }}>
          {trend}
        </div>
      )}
    </div>
  );
}