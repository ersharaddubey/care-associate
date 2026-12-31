'use client';
import { useEffect } from 'react';

// src/main.jsx mounts itself into #root; load it only in the browser.
export default function Dashboard() {
  useEffect(() => {
    if (location.pathname.startsWith('/admin')) document.documentElement.classList.add('is-admin');
    import('../src/main.jsx');
  }, []);
  return null;
}
