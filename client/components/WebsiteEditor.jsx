'use client';
import { useEffect, useState } from 'react';
import CmsPage from './CmsPage.jsx';

export default function WebsiteEditor() {
  const [auth, setAuth] = useState(null);
  useEffect(() => {
    let user = null;
    try { user = JSON.parse(localStorage.getItem('ca_web_user') || 'null'); } catch {}
    const token = localStorage.getItem('ca_web_token');
    const allowed = user?.role === 'admin' && (!Array.isArray(user.adminPermissions) || user.adminPermissions.some((p) => p === 'all' || p === 'website'));
    setAuth({ token: allowed ? token : '' });
  }, []);
  if (!auth) return <div className="ca-site-editor" />;
  if (!auth.token) return <div className="ca-site-editor"><p className="cse-note">Sign in with an admin account that has website access. <a className="button" href="/admin/">Sign in</a></p></div>;
  return <CmsPage token={auth.token} onAuthError={() => { localStorage.removeItem('ca_web_token'); localStorage.removeItem('ca_web_user'); setAuth({ token: '' }); }} />;
}
