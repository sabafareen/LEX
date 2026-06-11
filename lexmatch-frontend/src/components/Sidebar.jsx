import React from 'react';
import { NavLink } from 'react-router-dom';

// userName is passed from Layout which reads it from role-scoped auth.
// Sidebar itself has zero storage reads — fully stateless.
export default function Sidebar({ navItems, role, userName, onLogout }) {
  const displayName = userName || 'User';
  const [theme, setTheme] = React.useState(localStorage.getItem('theme') || 'light');

  React.useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  return (
    <aside>
      {/* Logo */}
      <div className="logo">
        <i className="ti ti-scale" />
        <span>LexMatch</span>
      </div>

      {/* Nav links */}
      <nav>
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={true}
            className={({ isActive }) => isActive ? 'active' : ''}
          >
            <i className={`ti ${item.icon}`} />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      {/* User info + logout */}
      <div className="userbox">
        <div className="avatar">{displayName.charAt(0).toUpperCase()}</div>
        <div className="info">
          <div className="name">{displayName}</div>
          <div className="role">{role}</div>
        </div>
        <button
          onClick={toggleTheme}
          title={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
          style={{
            background: 'transparent',
            border: 'none',
            color: 'rgba(255,255,255,0.6)',
            cursor: 'pointer',
            fontSize: '18px',
            transition: 'color 0.2s ease',
            marginRight: '12px',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = '#fff')}
          onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.6)')}
        >
          <i className={`ti ti-${theme === 'light' ? 'moon' : 'sun'}`} />
        </button>
        <button
          onClick={onLogout}
          title="Logout"
          style={{
            background: 'transparent',
            border: 'none',
            color: 'rgba(255,255,255,0.6)',
            cursor: 'pointer',
            fontSize: '18px',
            transition: 'color 0.2s ease',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = '#fff')}
          onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.6)')}
        >
          <i className="ti ti-logout" />
        </button>
      </div>
    </aside>
  );
}