import React from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from './Sidebar';
import { getUser, clearSession } from '../utils/auth';

export default function Layout({ children }) {
  const navigate = useNavigate();

  // Determine role from URL — each tab reads its own role from the path
  const path = window.location.pathname;
  let role = 'CLIENT';
  if (path.startsWith('/admin'))  role = 'ADMIN';
  if (path.startsWith('/lawyer')) role = 'LAWYER';

  const user     = getUser(role) || {};
  const userName = user.name || 'User';

  const handleLogout = () => {
    clearSession(role); // ✅ Only clears THIS tab's role — others unaffected
    navigate('/login');
  };

  const itemsByRole = {
    CLIENT: [
      { path: '/dashboard',   label: 'Dashboard',   icon: 'ti-dashboard' },
      { path: '/submit-case', label: 'Submit Case', icon: 'ti-file'      },
      { path: '/my-cases',    label: 'My Cases',    icon: 'ti-briefcase' },
      { path: '/chats',       label: 'Chats',       icon: 'ti-message'   },
    ],
    LAWYER: [
      { path: '/lawyer/dashboard',    label: 'Dashboard',    icon: 'ti-dashboard' },
      { path: '/lawyer/profile',      label: 'Profile',      icon: 'ti-user'      },
      { path: '/lawyer/case-history', label: 'Case History', icon: 'ti-notes'     },
      { path: '/lawyer/requests',     label: 'Requests',     icon: 'ti-mail'      },
    ],
    ADMIN: [
      { path: '/admin',                 label: 'Dashboard',       icon: 'ti-dashboard' },
      { path: '/admin/lawyers/pending', label: 'Pending Lawyers', icon: 'ti-timer'     },
      { path: '/admin/lawyers',         label: 'All Lawyers',     icon: 'ti-users'     },
      { path: '/admin/clients',         label: 'All Clients',     icon: 'ti-user'      },
      { path: '/admin/cases',           label: 'All Cases',       icon: 'ti-briefcase' },
    ],
  };

  const navItems = itemsByRole[role] || [];

  const headerLabel = {
    CLIENT: 'Client Dashboard',
    LAWYER: 'Lawyer Portal',
    ADMIN:  'Admin Panel',
  }[role] || 'Dashboard';

  return (
    <div className="app-shell">
      <Sidebar navItems={navItems} role={role} userName={userName} onLogout={handleLogout} />
      <main className="app-content">
        <header className="app-header">
          <div className="header-left">
            <h2>{headerLabel}</h2>
          </div>
          <div className="header-right">
            <span style={{ fontSize: 13, color: 'var(--ink3)' }}>
              Hello, <strong>{userName}</strong>
            </span>
            <button
              onClick={handleLogout}
              style={{
                background: 'linear-gradient(135deg, var(--danger), #DC2626)',
                color: '#fff', border: 'none', padding: '8px 16px',
                borderRadius: '6px', cursor: 'pointer', fontSize: '12px',
                fontWeight: '600', transition: 'all 0.2s ease',
              }}
            >
              Logout
            </button>
          </div>
        </header>
        <section className="app-body">
          {children}
        </section>
      </main>
    </div>
  );
}