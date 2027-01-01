'use client';
import { useEffect } from 'react';

export default function SiteBehaviour() {
  useEffect(() => {
    window.CA_API = process.env.NEXT_PUBLIC_API_URL;
    import('../lib/site-behaviour.js');
  }, []);
  return null;
}
