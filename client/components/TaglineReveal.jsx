'use client';
import { useEffect, useRef } from 'react';

const TEXT = 'Hospital and home tasks, coordinated for you. So your family can stay with the patient.';

export default function TaglineReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -30% 0px' });
    ref.current.querySelectorAll('span').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return (
    <section className="tagline" ref={ref}>
      <p>{TEXT.split(' ').map((word, i) => <span key={i}>{word} </span>)}</p>
    </section>
  );
}
