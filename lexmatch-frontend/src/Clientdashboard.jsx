import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getLawyers, getConversations, createConversation, uploadFile } from '../api';
import '../styles/dashboard.css';

function ClientDashboard() {
  const [lawyers, setLawyers] = useState([]);
  const [conversations, setConversations] = useState([]);
  const [view, setView] = useState('lawyers'); // 'lawyers' | 'chats'
  const [showModal, setShowModal] = useState(false);
  const [selectedLawyer, setSelectedLawyer] = useState(null);
  const [caseTitle, setCaseTitle] = useState('');
  const [firFile, setFirFile] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [loading, setLoading] = useState(true);
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const navigate = useNavigate();

  useEffect(() => {
    fetchLawyers();
    fetchConversations();
  }, []);

  const fetchLawyers = async () => {
    try {
      const res = await getLawyers();
      setLawyers(res.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchConversations = async () => {
    try {
      const res = await getConversations();
      setConversations(res.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  const handleContactLawyer = (lawyer) => {
    setSelectedLawyer(lawyer);
    setCaseTitle('');
    setFirFile(null);
    setShowModal(true);
  };

  const handleSubmitCase = async (e) => {
    e.preventDefault();
    if (!caseTitle.trim()) return;
    setSubmitting(true);

    try {
      let firUrl = null;
      let firFileName = null;

      // Upload FIR if attached
      if (firFile) {
        const uploadRes = await uploadFile(firFile);
        firUrl = uploadRes.data.fileUrl;
        firFileName = uploadRes.data.fileName;
      }

      const res = await createConversation({
        lawyerId: selectedLawyer.id,
        caseTitle: caseTitle.trim(),
      });

      setShowModal(false);
      fetchConversations();
      navigate(`/chat/${res.data.id}`);
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to create case.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  return (
    <div className="dashboard-container">
      {/* Header */}
      <div className="dashboard-header">
        <div className="dashboard-logo">⚖️ LexMatch</div>
        <div className="dashboard-user">
          <span>Hello, {user.name}</span>
          <button className="logout-btn" onClick={handleLogout}>Logout</button>
        </div>
      </div>

      {/* Nav */}
      <div className="dashboard-nav">
        <button className={`nav-tab ${view === 'lawyers' ? 'active' : ''}`}
          onClick={() => setView('lawyers')}>
          👨‍⚖️ Find a Lawyer
        </button>
        <button className={`nav-tab ${view === 'chats' ? 'active' : ''}`}
          onClick={() => { setView('chats'); fetchConversations(); }}>
          💬 My Conversations ({conversations.length})
        </button>
      </div>

      {/* Content */}
      <div className="dashboard-content">
        {view === 'lawyers' && (
          <div>
            <h2>Available Lawyers</h2>
            {loading ? (
              <div className="loading">Loading lawyers...</div>
            ) : lawyers.length === 0 ? (
              <div className="empty-state">No lawyers available at this time.</div>
            ) : (
              <div className="lawyers-grid">
                {lawyers.map(lawyer => (
                  <div key={lawyer.id} className="lawyer-card">
                    <div className="lawyer-avatar">{lawyer.name?.charAt(0)}</div>
                    <div className="lawyer-info">
                      <h3>{lawyer.name}</h3>
                      <p className="specialization">⚖️ {lawyer.specialization}</p>
                      <p className="experience">📅 {lawyer.experienceYears} years experience</p>
                      <p className="rate">₹{lawyer.hourlyRate}/hr</p>
                      {lawyer.rating > 0 && <p className="rating">⭐ {lawyer.rating}</p>}
                    </div>
                    {lawyer.bio && <p className="lawyer-bio">{lawyer.bio}</p>}
                    <button className="btn-contact"
                      onClick={() => handleContactLawyer(lawyer)}>
                      Contact Lawyer
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {view === 'chats' && (
          <div>
            <h2>My Conversations</h2>
            {conversations.length === 0 ? (
              <div className="empty-state">
                <p>No conversations yet. Contact a lawyer to get started.</p>
              </div>
            ) : (
              <div className="conversations-list">
                {conversations.map(conv => (
                  <div key={conv.id} className="conversation-card"
                    onClick={() => navigate(`/chat/${conv.id}`)}>
                    <div className="conv-avatar">{conv.lawyerName?.charAt(0)}</div>
                    <div className="conv-info">
                      <h4>{conv.lawyerName}</h4>
                      <p>{conv.caseTitle}</p>
                    </div>
                    <span className={`status-tag status-${conv.status?.toLowerCase()}`}>
                      {conv.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Contact Lawyer Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Contact {selectedLawyer?.name}</h3>
              <button className="modal-close" onClick={() => setShowModal(false)}>✕</button>
            </div>
            <form onSubmit={handleSubmitCase} className="modal-form">
              <div className="form-group">
                <label>Case Title / Brief Description *</label>
                <input
                  type="text"
                  placeholder="e.g., Property dispute with neighbour"
                  value={caseTitle}
                  onChange={e => setCaseTitle(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label>Attach FIR / Document (optional)</label>
                <div className="file-upload-area">
                  <input
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png"
                    onChange={e => setFirFile(e.target.files[0])}
                    id="fir-upload"
                  />
                  <label htmlFor="fir-upload" className="file-upload-label">
                    {firFile ? `📎 ${firFile.name}` : '📎 Click to attach PDF or Image'}
                  </label>
                </div>
              </div>
              <div className="modal-actions">
                <button type="button" className="btn-secondary" onClick={() => setShowModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn-primary" disabled={submitting}>
                  {submitting ? 'Sending...' : 'Send Request'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default ClientDashboard;