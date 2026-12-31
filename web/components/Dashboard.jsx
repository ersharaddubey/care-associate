'use client';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import dynamic from 'next/dynamic';

// The app reads window/localStorage while loading, so it renders only in the browser.
const App = dynamic(() => import('../src/main.jsx'), { ssr: false });

export default function Dashboard() {
  const [root, setRoot] = useState(null);
  useEffect(() => {
    if (location.pathname.startsWith('/admin')) document.documentElement.classList.add('is-admin');
    setRoot(document.getElementById('root'));
  }, []);
  // #root sits inside the shared header/footer markup, so the app is portalled into it.
  return root ? createPortal(<App />, root) : null;
}
