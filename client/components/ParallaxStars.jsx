'use client';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';

// Site-wide parallax star background. Seeded, so server and client markup match.
function stars(count, seed) {
  let n = seed;
  const next = () => (n = (n * 48271) % 2147483647) % 2000;
  return Array.from({ length: count }, () => `${next()}px ${next()}px currentColor`).join(',');
}

const layers = [stars(600, 11), stars(220, 23), stars(90, 47)];

export default function ParallaxStars() {
  const root = useRef(null);
  useEffect(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      [90, 140, 200].forEach((duration, i) => {
        gsap.to(root.current.children[i], { y: -2000, duration, ease: 'none', repeat: -1 });
      });
    });
    return () => media.revert();
  }, []);

  return (
    <div ref={root} className="ca-stars" aria-hidden="true">
      {layers.map((shadow, i) => (
        <div key={i} className={`ca-stars-layer ca-stars-${i + 1}`}>
          <i style={{ boxShadow: shadow }} />
          <i style={{ boxShadow: shadow }} />
        </div>
      ))}
    </div>
  );
}
