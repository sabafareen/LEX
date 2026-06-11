import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import LawyerCard from '../../components/LawyerCard';
import ContactLawyerModal from '../../components/ContactLawyerModal';
import { getAllLawyers, getCaseById, getCaseRecommendations } from '../../api';

export default function Recommendations() {
  const navigate = useNavigate();
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const caseId = searchParams.get('caseId');

  const [results, setResults]               = useState([]); // { lawyer: LawyerDTO, score: number | null }[]
  const [activeCase, setActiveCase]         = useState(null);
  const [loading, setLoading]               = useState(true);
  const [error, setError]                   = useState('');
  const [selectedLawyer, setSelectedLawyer] = useState(null);
  const [filter, setFilter]                 = useState('');

  useEffect(() => {
    setLoading(true);
    setError('');
    if (caseId) {
      Promise.all([
        getCaseById(caseId),
        getCaseRecommendations(caseId)
      ])
        .then(([caseRes, recRes]) => {
          setActiveCase(caseRes.data);
          setResults(recRes.data || []);
        })
        .catch((err) => {
          console.error(err);
          setError('Could not load recommendations for this case');
        })
        .finally(() => setLoading(false));
    } else {
      getAllLawyers()
        .then(r => {
          const lawyers = r.data || [];
          setResults(lawyers.map(l => ({ lawyer: l, score: null })));
        })
        .catch(() => setError('Could not load lawyers'))
        .finally(() => setLoading(false));
    }
  }, [caseId]);

  const filtered = filter
    ? results.filter(item =>
        item.lawyer.specialization?.toLowerCase().includes(filter.toLowerCase()) ||
        item.lawyer.name?.toLowerCase().includes(filter.toLowerCase())
      )
    : results;

  const handleContact = (lawyer) => setSelectedLawyer(lawyer);
  const handleContactSubmit = () => setSelectedLawyer(null);

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>{activeCase ? 'Recommended Lawyers' : 'Find a Lawyer'}</h1>
          <p>
            {activeCase
              ? `Top personalized matches based on your case details.`
              : 'Browse approved lawyers and contact them directly.'}
          </p>
        </div>
      </div>

      {/* Case Info Banner */}
      {activeCase && (
        <div className="card" style={{
          marginBottom: '1.25rem',
          background: 'linear-gradient(135deg, var(--paper), var(--paper2))',
          borderLeft: '4px solid var(--gold)',
          padding: '16px 20px',
          boxShadow: 'var(--shadow-sm)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 16 }}>
            <div style={{ flex: '1 1 300px' }}>
              <span style={{ fontSize: '11px', color: 'var(--gold-dk)', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                Recommending For Case
              </span>
              <h2 style={{ margin: '4px 0 6px 0', fontSize: '18px', fontWeight: '700', color: 'var(--ink)' }}>
                {activeCase.caseType || activeCase.title}
              </h2>
              <p style={{ margin: 0, fontSize: '13.5px', color: 'var(--ink2)', lineHeight: '1.4' }}>
                {activeCase.description}
              </p>
            </div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <div style={{ background: 'var(--paper2)', padding: '6px 12px', borderRadius: 8, border: '1px solid var(--border)', textAlign: 'center', minWidth: 90 }}>
                <div style={{ fontSize: 10, color: 'var(--ink3)', fontWeight: 600 }}>Budget</div>
                <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--ink)' }}>
                  {activeCase.budget ? `₹${Number(activeCase.budget).toLocaleString()}` : 'Open'}
                </div>
              </div>
              <div style={{ background: 'var(--paper2)', padding: '6px 12px', borderRadius: 8, border: '1px solid var(--border)', textAlign: 'center', minWidth: 90 }}>
                <div style={{ fontSize: 10, color: 'var(--ink3)', fontWeight: 600 }}>Location</div>
                <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--ink)' }}>
                  {activeCase.location || '—'}
                </div>
              </div>
              <div style={{ background: 'var(--paper2)', padding: '6px 12px', borderRadius: 8, border: '1px solid var(--border)', textAlign: 'center', minWidth: 90 }}>
                <div style={{ fontSize: 10, color: 'var(--ink3)', fontWeight: 600 }}>Urgency</div>
                <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--danger)' }}>
                  {activeCase.urgency || '—'}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Filter */}
      <div className="card" style={{ marginBottom: '1.25rem', display: 'flex', gap: 12, alignItems: 'center' }}>
        <input
          type="text"
          placeholder="Filter by name or specialization..."
          value={filter}
          onChange={e => setFilter(e.target.value)}
          style={{
            flex: 1, padding: '10px 14px', borderRadius: 8,
            border: '1px solid var(--border)', fontSize: 14,
            fontFamily: 'inherit', outline: 'none',
          }}
        />
        {filter && (
          <button className="btn btn-sm" onClick={() => setFilter('')}>Clear</button>
        )}
      </div>

      {loading && <p style={{ color: 'var(--ink3)' }}>Loading matches...</p>}
      {error   && <p style={{ color: 'var(--danger)' }}>{error}</p>}

      {/* Lawyer cards grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        {filtered.map((item, i) => (
          <LawyerCard
            key={item.lawyer.id || i}
            lawyer={item.lawyer}
            rank={i + 1}
            score={item.score}
            onContact={() => handleContact(item.lawyer)}
          />
        ))}
      </div>

      {!loading && filtered.length === 0 && !error && (
        <div style={{ textAlign: 'center', padding: '3rem 0' }}>
          <p style={{ color: 'var(--ink3)', marginBottom: 12 }}>
            No matches found{filter ? ` for "${filter}"` : ''}.
          </p>
          <button className="btn" onClick={() => navigate('/dashboard')}>Back to Dashboard</button>
        </div>
      )}

      {selectedLawyer && (
        <ContactLawyerModal
          lawyer={selectedLawyer}
          onClose={() => setSelectedLawyer(null)}
          onSubmit={handleContactSubmit}
        />
      )}
    </div>
  );
}