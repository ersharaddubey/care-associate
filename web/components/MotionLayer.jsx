'use client';

import { useRef } from 'react';
import { usePathname } from 'next/navigation';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const CARD_SELECTOR = [
  '.detail-panel', '.svc-card', '.feature-card', '.step-card', '.trust-item',
  '.faq-item', '.hospital-finder', '.tile', '.ca-card', '.ca-panel',
  '.ca-section-card', '.ca-auth-card', '.ca-stat-card'
].join(', ');

export default function MotionLayer({ children }) {
  const scope = useRef(null);
  const pathname = usePathname();

  useGSAP(() => {
    const root = scope.current;
    if (!root) return;
    const media = gsap.matchMedia();

    media.add(
      {
        desktop: '(min-width: 761px)',
        mobile: '(max-width: 760px)',
        reduceMotion: '(prefers-reduced-motion: reduce)'
      },
      ({ conditions }) => {
        if (conditions.reduceMotion) return;
        root.setAttribute('data-motion-active', 'true');
        const pending = new Set();

        const reveal = (target, from, to, scrollTrigger) => {
          const nodes = gsap.utils.toArray(target).filter((node) => (
            node instanceof Element && !node.closest('[hidden], [aria-hidden="true"]')
          ));
          if (!nodes.length) return;
          nodes.forEach((node) => {
            node.setAttribute('data-motion-reveal', 'true');
            pending.add(node);
          });
          gsap.fromTo(nodes, { autoAlpha: 0, ...from }, {
            ...to,
            scrollTrigger,
            onComplete: () => nodes.forEach((node) => {
              node.removeAttribute('data-motion-reveal');
              pending.delete(node);
            })
          });
        };

        const heroCopy = root.querySelector('.hero-copy');
        const heroVisual = root.querySelector('.visit-card, .ca-auto-hero-visual');
        if (heroCopy) reveal(heroCopy, { y: conditions.mobile ? 12 : 18 }, {
          autoAlpha: 1, y: 0, duration: 0.58, ease: 'power3.out',
          clearProps: 'transform,opacity,visibility'
        });
        if (heroVisual) reveal(heroVisual, conditions.desktop ? { x: 18 } : { y: 12 }, {
          autoAlpha: 1, x: 0, y: 0, duration: 0.62, delay: 0.08,
          ease: 'power3.out', clearProps: 'transform,opacity,visibility'
        });

        root.querySelectorAll('main > section, .ca-workspace').forEach((section) => {
          const heading = section.querySelector('.section-head, [data-motion-heading]');
          const items = section.querySelectorAll(CARD_SELECTOR);
          if (heading) reveal(heading, { y: 14 }, {
            autoAlpha: 1, y: 0, duration: 0.48, ease: 'power3.out',
            clearProps: 'transform,opacity,visibility'
          }, { trigger: heading, start: 'top 88%', once: true });
          if (items.length) reveal(items, { y: 16 }, {
            autoAlpha: 1, y: 0, duration: 0.46, stagger: 0.055, ease: 'power3.out',
            clearProps: 'transform,opacity,visibility'
          }, { trigger: items[0], start: 'top 86%', once: true });
        });

        const words = root.querySelectorAll('[data-word-reveal] [data-reveal-word]');
        if (words.length) reveal(words, { y: 10 }, {
          autoAlpha: 1, y: 0, duration: 0.36, stagger: 0.045, ease: 'power2.out',
          clearProps: 'transform,opacity,visibility'
        }, { trigger: '[data-word-reveal]', start: 'top 78%', once: true });

        const controlSelector = 'a.btn, a.navcta, a.head-cta, button, [role="button"], .mobile-quickbar a';
        const cardSelector = '.svc-card, .detail-panel, .feature-card, .tile, .step-card, .trust-item';
        const find = (event, selector) => event.target?.closest?.(selector);
        const press = (event) => {
          const control = find(event, controlSelector);
          if (!control || control.matches(':disabled, [aria-disabled="true"]')) return;
          gsap.to(control, { scale: 0.97, duration: 0.12, ease: 'power2.out', overwrite: true });
        };
        const release = (event) => {
          const control = find(event, controlSelector);
          if (control) gsap.to(control, { scale: 1, duration: 0.18, ease: 'power3.out', overwrite: true });
        };
        const lift = (event) => {
          if (event.pointerType === 'touch') return;
          const card = find(event, cardSelector);
          if (card && !card.contains(event.relatedTarget)) {
            gsap.to(card, { y: -2, duration: 0.18, ease: 'power3.out', overwrite: true });
          }
        };
        const settle = (event) => {
          const card = find(event, cardSelector);
          if (card && !card.contains(event.relatedTarget)) {
            gsap.to(card, { y: 0, duration: 0.2, ease: 'power3.out', overwrite: true });
          }
        };

        root.addEventListener('pointerdown', press);
        root.addEventListener('pointerup', release);
        root.addEventListener('pointercancel', release);
        root.addEventListener('pointerover', lift);
        root.addEventListener('pointerout', settle);

        return () => {
          root.removeEventListener('pointerdown', press);
          root.removeEventListener('pointerup', release);
          root.removeEventListener('pointercancel', release);
          root.removeEventListener('pointerover', lift);
          root.removeEventListener('pointerout', settle);
          pending.forEach((node) => node.removeAttribute('data-motion-reveal'));
          root.removeAttribute('data-motion-active');
        };
      }
    );

    return () => media.revert();
  }, { scope, dependencies: [pathname], revertOnUpdate: true });

  return <div className="ca-motion-root" ref={scope}>{children}</div>;
}
