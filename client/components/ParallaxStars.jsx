'use client';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';

// Site-wide parallax star background.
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
      {[1, 2, 3].map((layer) => (
        <div key={layer} className={`ca-stars-layer ca-stars-${layer}`}>
          <i />
          <i />
        </div>
      ))}
    </div>
  );
}
