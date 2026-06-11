import React, { useState } from 'react';
import { createConversation } from '../api';
import { getUser } from '../utils/auth';

export default function ContactLawyerModal({ lawyer, onClose, onSubmit }) {
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const client = getUser('CLIENT') || {};
      const clientId = client.userId;
      const lawyerId = lawyer.id;
      await createConversation({ clientId, lawyerId, message });
      setSuccess(true);
      setTimeout(() => {
        setMessage('');
        onClose();
      }, 2000);
    } catch (error) {
      console.error('Error sending contact request:', error);
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal-content" onClick={e => e.stopPropagation()}>
          <div style={{ textAlign: 'center', padding: '20px 0' }}>
            <div style={{
              width: 64,
              height: 64,
              borderRadius: '50%',
              background: 'var(--success)',
              color: '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 32,
              margin: '0 auto 16px',
              animation: 'slideUp 0.5s ease-out'
            }}>
              <i className="ti ti-circle-check" />
            </div>
            <h3 style={{ margin: '0 0 8px', color: 'var(--ink)', fontSize: '18px', fontWeight: '700' }}>Request Sent! 🎉</h3>
            <p style={{ color: 'var(--ink3)', fontSize: 13, margin: 0 }}>
              <strong>{lawyer.name || lawyer.user?.name || 'Lawyer'}</strong> will review your request and contact you soon.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, paddingBottom: 16, borderBottom: '1px solid var(--border)' }}>
          <div>
            <h3 style={{ margin: 0, fontSize: '18px', fontWeight: '700', color: 'var(--ink)' }}>Contact {lawyer.name || lawyer.user?.name || 'Lawyer'}</h3>
            <p style={{ margin: '4px 0 0', fontSize: '12px', color: 'var(--ink3)' }}>Send a message to discuss your case</p>
          </div>
          <button
            className="btn"
            onClick={onClose}
            style={{
              background: 'var(--paper2)',
              color: 'var(--ink3)',
              border: 'none',
              fontSize: 20,
              padding: '4px 8px',
              borderRadius: '6px',
              cursor: 'pointer'
            }}
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: 14, padding: '12px 14px', background: 'var(--info-lt)', borderRadius: '8px', border: '1px solid var(--info)' }}>
            <p style={{ fontSize: 13, color: 'var(--ink2)', margin: '0 0 6px', fontWeight: '600' }}>
              {lawyer.specialization}
            </p>
            <p style={{ fontSize: 12, color: 'var(--ink3)', margin: 0 }}>
              📍 {lawyer.location} • ⚖️ {lawyer.experienceYears} years • 💰 ₹{Number(lawyer.minBudget).toLocaleString()}/hearing
            </p>
          </div>

          {lawyer.caseHistories && lawyer.caseHistories.length > 0 && (
            <div style={{ marginBottom: 16 }}>
              <h4 style={{ margin: '0 0 8px', fontSize: '13px', fontWeight: '600', color: 'var(--ink2)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                Past Cases & Outcomes
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, maxHeight: 150, overflowY: 'auto', paddingRight: 4 }}>
                {lawyer.caseHistories.map((h, i) => (
                  <div key={i} style={{ padding: '8px 10px', background: 'var(--paper2)', borderRadius: '6px', fontSize: '12.5px', border: '1px solid var(--border)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: '600', color: 'var(--ink)' }}>
                      <span>{h.caseType}</span>
                      <span style={{
                        fontSize: '11px',
                        padding: '2px 6px',
                        borderRadius: '4px',
                        background: h.outcome === 'WON' ? 'var(--success-lt)' : h.outcome === 'LOST' ? 'var(--danger-lt)' : 'var(--info-lt)',
                        color: h.outcome === 'WON' ? 'var(--success)' : h.outcome === 'LOST' ? 'var(--danger)' : 'var(--info)'
                      }}>
                        {h.outcome}
                      </span>
                    </div>
                    {h.description && (
                      <p style={{ color: 'var(--ink3)', fontSize: '11.5px', margin: '4px 0 0' }}>
                        {h.description}
                      </p>
                    )}
                    <div style={{ fontSize: '10px', color: 'var(--ink3)', marginTop: 4, textAlign: 'right' }}>
                      Year: {h.year}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="form-group" style={{ marginBottom: 16 }}>
            <label>Your Message</label>
            <textarea
              value={message}
              onChange={e => setMessage(e.target.value)}
              placeholder="Briefly describe your case and reason for contacting this lawyer..."
              rows={5}
              required
              style={{
                width: '100%',
                padding: '12px 14px',
                border: '1px solid var(--border)',
                borderRadius: '8px',
                fontFamily: 'Inter, sans-serif',
                fontSize: 13,
                resize: 'none',
                fontWeight: '400'
              }}
            />
          </div>

          <div style={{ display: 'flex', gap: 10 }}>
            <button
              type="submit"
              className="btn btn-gold"
              disabled={loading}
              style={{ flex: 1, justifyContent: 'center', opacity: loading ? 0.6 : 1 }}
            >
              <i className="ti ti-send" /> {loading ? 'Sending...' : 'Send Request'}
            </button>
            <button
              type="button"
              className="btn"
              onClick={onClose}
              style={{ justifyContent: 'center', background: 'var(--paper2)', color: 'var(--ink)' }}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

