'use client';
import { useEffect, useState } from 'react';

export default function NavToggle() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const header = document.querySelector('.sitehead--redesigned');
    header?.classList.toggle('nav-open', open);
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);
  return (
    <button type="button" className="nav-toggle" aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
      <span /><span /><span />
    </button>
  );
}
