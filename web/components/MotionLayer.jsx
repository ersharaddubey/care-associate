'use client';

import { useRef } from 'react';
import { usePathname } from 'next/navigation';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const CARD_SELECTOR = [
  '.detail-panel', '.svc-card', '.service-card', '.home-service-card', '.feature-card', '.feature-group',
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
          gsap.fromTo(nodes, { autoAlpha: 0, ...from }, tween);
        };

        const hero = root.querySelector('main .hero');
        const heroCopy = root.querySelector('.hero-copy') || hero?.querySelector('.wrap > :first-child');
        const heroVisual = root.querySelector('.home-hero-media, .visit-card, .ca-auto-hero-visual') || hero?.querySelector('.wrap > img, .wrap > :last-child img');
        if (heroCopy) reveal(heroCopy, { y: conditions.mobile ? 12 : 18 }, {
          autoAlpha: 1, y: 0, duration: 0.58, ease: 'power3.out', clearProps: 'transform,opacity,visibility'
        });
        if (heroVisual) reveal(heroVisual, conditions.desktop ? { x: 18 } : { y: 12 }, {
          autoAlpha: 1, x: 0, y: 0, duration: 0.62, delay: 0.08, ease: 'power3.out',
          clearProps: 'transform,opacity,visibility'
        });

        const sections = new Set(root.querySelectorAll('main > section, main section, main .section, .ca-workspace'));
        sections.forEach((section) => {
          const heading = section.querySelector('.section-head, [data-motion-heading]');
          if (heading) reveal(heading, { y: 14 }, {
            autoAlpha: 1, y: 0, duration: 0.48, ease: 'power3.out', clearProps: 'transform,opacity,visibility'
          }, { trigger: heading, start: 'top 88%', once: true });
          const items = Array.from(section.querySelectorAll(CARD_SELECTOR)).filter((node) => !node.closest('[hidden], [aria-hidden="true"]'));
          for (let index = 0; index < items.length; index += 4) {
            const group = items.slice(index, index + 4);
            reveal(group, { y: 16 }, {
              autoAlpha: 1, y: 0, duration: 0.44, stagger: 0.055, ease: 'power3.out',
              clearProps: 'transform,opacity,visibility'
            }, { trigger: group[0], start: 'top 86%', once: true });
          }
        });

        const words = root.querySelectorAll('[data-word-reveal] [data-reveal-word]');
        if (words.length) reveal(words, { y: 10 }, {
          autoAlpha: 1, y: 0, duration: 0.36, stagger: 0.045, ease: 'power2.out',
          clearProps: 'transform,opacity,visibility'
        }, { trigger: '[data-word-reveal]', start: 'top 78%', once: true });

        const controlSelector = 'a.btn, a.navcta, a.head-cta, button, [role="button"], .mobile-quickbar a';
        const cardSelector = '.svc-card, .service-card, .detail-panel, .feature-card, .tile, .step-card, .trust-item, .contact-card, .price-card';
        const find = (event, selector) => event.target?.closest?.(selector);
        const press = (event) => {
          const control = find(event, controlSelector);
          if (control && !control.matches(':disabled, [aria-disabled="true"]')) {
            gsap.to(control, { scale: 0.97, duration: 0.12, ease: 'power2.out', overwrite: true });
          }
        };
        const release = (event) => {
          const control = find(event, controlSelector);
          if (control) gsap.to(control, { scale: 1, duration: 0.18, ease: 'power3.out', overwrite: true });
        };
        const keyPress = (event) => {
          if (event.key === 'Enter' || event.key === ' ') press(event);
        };
        const keyRelease = (event) => {
          if (event.key === 'Enter' || event.key === ' ') release(event);
        };
        const lift = (event) => {
          if (event.pointerType === 'touch') return;
          const card = find(event, cardSelector);
          if (card && !card.contains(event.relatedTarget)) gsap.to(card, { y: -2, duration: 0.18, ease: 'power3.out', overwrite: true });
        };
        const settle = (event) => {
          const control = find(event, controlSelector);
          if (control && !control.contains(event.relatedTarget)) release(event);
          const card = find(event, cardSelector);
          if (card && !card.contains(event.relatedTarget)) gsap.to(card, { y: 0, duration: 0.2, ease: 'power3.out', overwrite: true });
        };
        root.addEventListener('pointerdown', press);
        root.addEventListener('pointerup', release);
        root.addEventListener('pointercancel', release);
        root.addEventListener('keydown', keyPress);
        root.addEventListener('keyup', keyRelease);
        root.addEventListener('pointerover', lift);
        root.addEventListener('pointerout', settle);

        const refresh = () => ScrollTrigger.refresh();
        root.querySelectorAll('img').forEach((img) => {
          if (!img.complete) { img.addEventListener('load', refresh); imageListeners.push(img); }
        });

        return () => {
          root.removeEventListener('pointerdown', press);
          root.removeEventListener('pointerup', release);
          root.removeEventListener('pointercancel', release);
          root.removeEventListener('keydown', keyPress);
          root.removeEventListener('keyup', keyRelease);
          root.removeEventListener('pointerover', lift);
          root.removeEventListener('pointerout', settle);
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
