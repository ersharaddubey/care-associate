'use client';

import { useRef } from 'react';
import { usePathname } from 'next/navigation';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP);

/* One quiet banner entrance per page. No scroll, hover or click motion. */
export default function MotionLayer({ children }) {
  const scope = useRef(null);
  const pathname = usePathname();

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const banner = scope.current?.querySelector('main > section:first-of-type > div');
      if (banner) gsap.fromTo(banner, { y: 12 }, { y: 0, duration: 0.4, ease: 'power2.out', clearProps: 'transform' });
    });
    return () => media.revert();
  }, { scope, dependencies: [pathname], revertOnUpdate: true });

  return <div className="ca-motion-root" ref={scope}>{children}</div>;
}
