'use client';

import { useRef } from 'react';
import { usePathname } from 'next/navigation';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const CARD_SELECTOR = [
  '.detail-panel', '.svc-card', '.service-card', '.home-service-card', '.home-media-card', '.home-story-card', '.feature-card', '.feature-group',
  '.contact-card', '.price-card', '.step-card', '.process-step', '.trust-item',
  '.faq-item', '.hospital-finder', '.tile', '.ca-card', '.ca-panel',
  '.ca-section-card', '.ca-auth-card', '.ca-stat-card', '.ca-dashboard-card', '.info-card'
].join(', ');

export default function MotionLayer({ children }) {
  const scope = useRef(null);
  const pathname = usePathname();

  useGSAP(() => {
    const root = scope.current;
    if (!root) return;
    const media = gsap.matchMedia();

    media.add(
      { desktop: '(min-width: 761px)', mobile: '(max-width: 760px)', reduceMotion: '(prefers-reduced-motion: reduce)' },
      ({ conditions }) => {
        if (conditions.reduceMotion) return;
        root.setAttribute('data-motion-active', 'true');
        const pending = new Set();
        const imageListeners = [];

        const reveal = (target, from, to, scrollTrigger) => {
          const nodes = gsap.utils.toArray(target).filter((node) => (
            node instanceof Element && !pending.has(node) && !node.closest('[hidden], [aria-hidden="true"]')
          ));
          if (!nodes.length) return;
          nodes.forEach((node) => { node.setAttribute('data-motion-reveal', 'true'); pending.add(node); });
          const finish = () => nodes.forEach((node) => {
            gsap.set(node, { clearProps: 'all' });
            node.removeAttribute('data-motion-reveal');
            pending.delete(node);
          });
          const tween = { ...to, clearProps: 'all', onComplete: finish, onInterrupt: finish };
          if (scrollTrigger) {
            tween.scrollTrigger = scrollTrigger;
            tween.immediateRender = false;
          }
          gsap.fromTo(nodes, { ...from }, tween);
        };

        const hero = root.querySelector('main .hero');
        const heroCopy = root.querySelector('.home-hero-copy, .hero-copy') || hero?.querySelector('.wrap > :first-child');
        const heroVisual = root.querySelector('.home-hero-media, .visit-card, .ca-auto-hero-visual') || hero?.querySelector('.wrap > img, .wrap > :last-child img');
        if (heroCopy) reveal(heroCopy, { y: conditions.mobile ? 12 : 18 }, {
          y: 0, duration: 0.58, ease: 'power3.out'
        });
        if (heroVisual) reveal(heroVisual, conditions.desktop ? { x: 18 } : { y: 12 }, {
          x: 0, y: 0, duration: 0.62, delay: 0.08, ease: 'power3.out'
        });

        const sections = new Set(root.querySelectorAll('main > section, main section, main .section, .ca-workspace'));
        sections.forEach((section) => {
          const heading = section.querySelector('.section-head, [data-motion-heading]');
          if (heading) reveal(heading, { y: 14 }, {
            y: 0, duration: 0.48, ease: 'power3.out'
          }, { trigger: heading, start: 'top 90%', once: true });
          const items = Array.from(section.querySelectorAll(CARD_SELECTOR)).filter((node) => !node.closest('[hidden], [aria-hidden="true"]'));
          for (let index = 0; index < items.length; index += 4) {
            const group = items.slice(index, index + 4);
            reveal(group, { y: 16 }, {
              y: 0, duration: 0.44, stagger: 0.055, ease: 'power3.out'
            }, { trigger: group[0], start: 'top 90%', once: true });
          }
        });

        const words = root.querySelectorAll('[data-word-reveal] [data-reveal-word]');
        if (words.length) reveal(words, { y: 10 }, {
          y: 0, duration: 0.36, stagger: 0.045, ease: 'power2.out'
        }, { trigger: '[data-word-reveal]', start: 'top 90%', once: true });

        const refresh = () => ScrollTrigger.refresh();
        root.querySelectorAll('img').forEach((img) => {
          if (!img.complete) { img.addEventListener('load', refresh); imageListeners.push(img); }
        });

        return () => {
          imageListeners.forEach((img) => img.removeEventListener('load', refresh));
          pending.forEach((node) => node.removeAttribute('data-motion-reveal'));
          root.removeAttribute('data-motion-active');
        };
      }
    );
    return () => media.revert();
  }, { scope, dependencies: [pathname], revertOnUpdate: true });

  return <div className="ca-motion-root" ref={scope}>{children}</div>;
}
