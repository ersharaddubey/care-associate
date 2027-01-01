'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Image wipe reveal on scroll. Images stay visible until their trigger starts.
export default function RevealEffects() {
  const path = usePathname();
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray('.home-media-img').forEach((image) => {
        gsap.fromTo(image, { clipPath: 'inset(0 0 0 100%)' }, {
          clipPath: 'inset(0 0 0 0%)', duration: 0.9, ease: 'expo.out', immediateRender: false,
          scrollTrigger: { trigger: image, start: 'top 85%', once: true },
        });
      });
    });
    return () => media.revert();
  }, [path]);
  return null;
}
