import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getIncomingRequests } from '../api';
import '../styles/portal.css';

function LawyerPortal() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const navigate = useNavigate();

  useEffect(() => {
    if (user.isApproved) fetchRequests();
    else setLoading(false);
  }, []);

  const fetchRequests = async () => {
    try {
      const res = await getIncomingRequests();
      setRequests(res.data || []);
    } catch (err) {
      console.error('Failed to load requests', err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  // Pending approval screen
  if (!user.isApproved) {
    return (
      <div className="portal-container">
        <div className="portal-header">
          <div className="portal-logo">⚖️ LexMatch</div>
          <button className="logout-btn" onClick={handleLogout}>Logout</button>
        </div>
        <div className="pending-notice">
          <div className="pending-icon">⏳</div>
          <h2>Account Pending Approval</h2>
          <p>Welcome, <strong>{user.name}</strong>!</p>
          <p>Your lawyer profile is currently under review by our admin team.</p>
          <p>You will be able to accept client cases once your profile is approved.</p>
          <div className="pending-tip">
            Please check back later or contact support if you have questions.
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="portal-container">
      <div className="portal-header">
        <div className="portal-logo">⚖️ LexMatch</div>
        <div className="portal-user">
          <span>Welcome, {user.name}</span>
          <button className="logout-btn" onClick={handleLogout}>Logout</button>
        </div>
      </div>

      <div className="portal-content">
        <div className="portal-sidebar">
          <nav className="portal-nav">
            <div className="nav-item active">📋 Client Requests</div>
          </nav>
        </div>

        <div className="portal-main">
          <h2>Client Requests</h2>
          <p className="subtitle">{requests.length} active conversation{requests.length !== 1 ? 's' : ''}</p>

          {loading ? (
            <div className="loading">Loading requests...</div>
          ) : requests.length === 0 ? (
            <div className="empty-state">
              <p>📭 No client requests yet.</p>
              <p>Clients will appear here once they contact you.</p>
            </div>
          ) : (
            <div className="requests-list">
              {requests.map(req => (
                <div
                  key={req.id}
                  className="request-card"
                  onClick={() => navigate(`/chat/${req.id}`)}
                >
                  <div className="request-avatar">{req.clientName?.charAt(0)}</div>
                  <div className="request-info">
                    <h4>{req.clientName}</h4>
                    <p>{req.caseTitle}</p>
                    <span className={`status-tag status-${req.status?.toLowerCase()}`}>
                      {req.status}
                    </span>
                  </div>
                  <div className="request-arrow">→</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default LawyerPortal;