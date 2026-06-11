// src/utils/auth.js
// Stores each role's session under its own prefixed keys.
// LAWYER writes lawyer_token, lawyer_user
// CLIENT writes client_token, client_user
// ADMIN  writes admin_token,  admin_user
// They never collide — all tabs work independently.

const PREFIX = { CLIENT: 'client', LAWYER: 'lawyer', ADMIN: 'admin' };

export function saveSession(role, data) {
  const p = PREFIX[role];
  if (!p) return;
  // Use sessionStorage so each TAB has its own independent copy
  sessionStorage.setItem(`${p}_token`, data.token);
  sessionStorage.setItem(`${p}_user`,  JSON.stringify({
    userId:     data.userId || data.id,
    name:       data.name,
    email:      data.email,
    role:       data.role,
    isApproved: data.isApproved ?? null,
    lawyerId:   data.lawyerId   ?? null,
  }));
}

export function getToken(role) {
  const p = PREFIX[role];
  return p ? sessionStorage.getItem(`${p}_token`) : null;
}

export function getUser(role) {
  const p = PREFIX[role];
  if (!p) return null;
  try { return JSON.parse(sessionStorage.getItem(`${p}_user`) || 'null'); }
  catch { return null; }
}

export function isLoggedIn(role) {
  return !!getToken(role);
}

export function clearSession(role) {
  const p = PREFIX[role];
  if (!p) return;
  sessionStorage.removeItem(`${p}_token`);
  sessionStorage.removeItem(`${p}_user`);
}

// Detects which role owns the current URL path
export function getRoleFromPath(pathname) {
  if (pathname.startsWith('/admin'))  return 'ADMIN';
  if (pathname.startsWith('/lawyer')) return 'LAWYER';
  return 'CLIENT';
}

export function getActiveUser() {
  const role = getRoleFromPath(window.location.pathname);
  const u = getUser(role);
  if (u) return u;
  for (const r of ['ADMIN', 'LAWYER', 'CLIENT']) {
    const fallbackU = getUser(r);
    if (fallbackU) return fallbackU;
  }
  return null;
}

export function getActiveToken() {
  const role = getRoleFromPath(window.location.pathname);
  const t = getToken(role);
  if (t) return t;
  for (const r of ['ADMIN', 'LAWYER', 'CLIENT']) {
    const fallbackT = getToken(r);
    if (fallbackT) return fallbackT;
  }
  return null;
}