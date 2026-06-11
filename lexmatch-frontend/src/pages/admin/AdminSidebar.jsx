import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { clearSession, getUser } from '../../utils/auth';
import '../../styles/admin.css';

// Icons matching the client/lawyer sidebar style (tabler icons)
const NAV_ITEMS = [
  { path: '/admin',                 label: 'Dashboard',       icon: 'ti-layout-dashboard' },
  { path: '/admin/lawyers/pending', label: 'Pending Lawyers', icon: 'ti-user-check'       },
  { path: '/admin/lawyers',         label: 'All Lawyers',     icon: 'ti-users'            },
  { path: '/admin/clients',         label: 'Clients',         icon: 'ti-user'             },
  { path: '/admin/cases',           label: 'Cases',           icon: 'ti-briefcase'        },
  { path: '/admin/audit',           label: 'Audit Log',       icon: 'ti-clipboard-list'   },
];

export default function AdminSidebar() {
  const navigate = useNavigate();
  const user     = getUser('ADMIN') || {};
  const name     = user.name || 'Admin';
  const [theme, setTheme] = React.useState(localStorage.getItem('theme') || 'light');

  React.useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const handleLogout = () => {
    clearSession('ADMIN');
    navigate('/login');
  };

  return (
    <aside className="admin-sidebar">
      {/* Brand — same style as client sidebar */}
      <div className="logo" style={{ padding: '20px 18px 16px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
        <i className="ti ti-scale" style={{ fontSize: 22, color: 'var(--gold, #C9A84C)', marginRight: 10 }} />
        <span style={{ fontWeight: 700, fontSize: 16 }}>LexMatch</span>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: '12px 8px' }}>
        {NAV_ITEMS.map(item => (
          <NavLink
            key={item.path}
            to={item.path}
            end={true}
            className={({ isActive }) => isActive ? 'active' : ''}
            style={({ isActive }) => ({
              display: 'flex', alignItems: 'center', gap: 10,
              padding: '10px 14px', borderRadius: 8, marginBottom: 4,
              textDecoration: 'none', fontSize: 14, fontWeight: 500,
              color: isActive ? '#fff' : 'rgba(255,255,255,0.65)',
              background: isActive ? 'rgba(255,255,255,0.12)' : 'transparent',
              transition: 'background 0.15s, color 0.15s',
            })}
          >
            <i className={`ti ${item.icon}`} style={{ fontSize: 17, minWidth: 18 }} />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      {/* User box — same style as client sidebar userbox */}
      <div className="userbox" style={{ padding: '12px 16px', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
        <div className="avatar">{name.charAt(0).toUpperCase()}</div>
        <div className="info">
          <div className="name">{name}</div>
          <div className="role">ADMIN</div>
        </div>
        <button
          onClick={toggleTheme}
          title={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
          style={{
            background: 'transparent', border: 'none',
            color: 'rgba(255,255,255,0.6)', cursor: 'pointer',
            fontSize: 18, transition: 'color 0.2s', marginRight: 12,
          }}
          onMouseEnter={e => e.currentTarget.style.color = '#fff'}
          onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.6)'}
        >
          <i className={`ti ti-${theme === 'light' ? 'moon' : 'sun'}`} />
        </button>
        <button
          onClick={handleLogout}
          title="Logout"
          style={{
            background: 'transparent', border: 'none',
            color: 'rgba(255,255,255,0.6)', cursor: 'pointer',
            fontSize: 18, transition: 'color 0.2s',
          }}
          onMouseEnter={e => e.currentTarget.style.color = '#fff'}
          onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.6)'}
        >
          <i className="ti ti-logout" />
        </button>
      </div>
    </aside>
  );
}