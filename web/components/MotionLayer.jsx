'use client';

import { useRef } from 'react';
import { usePathname } from 'next/navigation';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function MotionLayer({ children }) {
  const scope = useRef(null);
  const pathname = usePathname();

  useGSAP(() => {
    const media = gsap.matchMedia();

    media.add(
      {
        desktop: '(min-width: 761px)',
        mobile: '(max-width: 760px)',
        reduceMotion: '(prefers-reduced-motion: reduce)'
      },
      ({ conditions }) => {
        if (conditions.reduceMotion) return;

        const root = scope.current;
        if (!root) return;

        const heroCopy = root.querySelector('.hero-copy');
        const heroVisual = root.querySelector('.visit-card, .ca-auto-hero-visual');

        if (heroCopy) {
          gsap.fromTo(
            heroCopy,
            { autoAlpha: 0, y: conditions.mobile ? 12 : 18 },
            { autoAlpha: 1, y: 0, duration: 0.58, ease: 'power3.out', clearProps: 'transform,opacity,visibility' }
          );
        }

        if (heroVisual) {
          gsap.fromTo(
            heroVisual,
            conditions.desktop ? { autoAlpha: 0, x: 18 } : { autoAlpha: 0, y: 12 },
            {
              autoAlpha: 1,
              x: 0,
              y: 0,
              duration: 0.62,
              delay: 0.08,
              ease: 'power3.out',
              clearProps: 'transform,opacity,visibility'
            }
          );
        }

        const sections = root.querySelectorAll('main > section, .ca-workspace');
        sections.forEach((section) => {
          const heading = section.querySelector('.section-head, [data-motion-heading]');
          const items = section.querySelectorAll(
            '.detail-panel, .svc-card, .feature-card, .step-card, .trust-item, .faq-item, .hospital-finder, .ca-card, .ca-panel, .ca-section-card'
          );

          if (heading) {
            gsap.fromTo(
              heading,
              { autoAlpha: 0, y: 14 },
              {
                autoAlpha: 1,
                y: 0,
                duration: 0.48,
                ease: 'power3.out',
                scrollTrigger: { trigger: heading, start: 'top 88%', once: true },
                clearProps: 'transform,opacity,visibility'
              }
            );
          }

          if (items.length) {
            gsap.fromTo(
              items,
              { autoAlpha: 0, y: 16 },
              {
                autoAlpha: 1,
                y: 0,
                duration: 0.46,
                stagger: 0.055,
                ease: 'power3.out',
                scrollTrigger: { trigger: items[0], start: 'top 86%', once: true },
                clearProps: 'transform,opacity,visibility'
              }
            );
          }
        });

        const words = root.querySelectorAll('[data-word-reveal] [data-reveal-word]');
        if (words.length) {
          gsap.fromTo(
            words,
            { autoAlpha: 0, y: 10 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.36,
              stagger: 0.045,
              ease: 'power2.out',
              scrollTrigger: { trigger: '[data-word-reveal]', start: 'top 78%', once: true },
              clearProps: 'transform,opacity,visibility'
            }
          );
        }
      }
    );

    return () => media.revert();
  }, { scope, dependencies: [pathname], revertOnUpdate: true });

  return <div className="ca-motion-root" ref={scope}>{children}</div>;
}
