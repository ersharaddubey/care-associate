'use client';
import { useEffect, useRef } from 'react';

// Pressure-sensitive type. Roboto Flex (OFL) has wght, wdth and slnt (its italic/slant axis).
const FONT = "@font-face{font-family:'Roboto Flex Pressure';src:url('/assets/fonts/roboto-flex.woff2') format('woff2');font-weight:100 1000;font-stretch:25% 151%;font-display:swap}[data-pressure],[data-pressure] *{font-family:'Roboto Flex Pressure',sans-serif!important}";

export default function TextPressure({
  text,
  as: Tag = 'div',
  maxDistance = 180,
  minWeight = 100, maxWeight = 900,
  minWidth = 50, maxWidth = 100,
  maxSlant = -10,
  className = '',
}) {
  const root = useRef(null);
  const settings = (t) =>
    `'wght' ${minWeight + (maxWeight - minWeight) * t}, 'wdth' ${minWidth + (maxWidth - minWidth) * t}, 'slnt' ${maxSlant * t}`;

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const chars = [...root.current.querySelectorAll('[data-char]')];
    let frame = 0;
    let point = null;

    const paint = () => {
      frame = 0;
      // Read every box first, then write, to avoid layout thrashing.
      const values = chars.map((el) => {
        if (!point) return 0;
        const box = el.getBoundingClientRect();
        const d = Math.hypot(point.x - (box.left + box.width / 2), point.y - (box.top + box.height / 2));
        return Math.max(0, 1 - d / maxDistance);
      });
      chars.forEach((el, i) => { el.style.fontVariationSettings = settings(values[i]); });
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(paint); };
    const move = (e) => { point = { x: e.clientX, y: e.clientY }; schedule(); };
    const clear = () => { point = null; schedule(); };
    const release = (e) => { if (e.pointerType !== 'mouse') clear(); };

    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerdown', move, { passive: true });
    window.addEventListener('pointerup', release);
    window.addEventListener('pointercancel', release);
    window.addEventListener('scroll', schedule, { passive: true });
    document.documentElement.addEventListener('pointerleave', clear);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerdown', move);
      window.removeEventListener('pointerup', release);
      window.removeEventListener('pointercancel', release);
      window.removeEventListener('scroll', schedule);
      document.documentElement.removeEventListener('pointerleave', clear);
    };
  }, [text, maxDistance, minWeight, maxWeight, minWidth, maxWidth, maxSlant]);

  return (
    <Tag ref={root} data-pressure="" className={className} aria-label={text} style={{ fontFamily: "'Roboto Flex Pressure', sans-serif" }}>
      <style>{FONT}</style>
      {text.split(' ').map((word, w) => (
        <b key={w} aria-hidden="true" style={{ display: 'inline-block', whiteSpace: 'nowrap', marginRight: '.28em', fontWeight: 'inherit' }}>
          {[...word].map((char, c) => (
            <i key={c} data-char style={{ display: 'inline-block', fontStyle: 'normal', fontVariationSettings: settings(0) }}>{char}</i>
          ))}
        </b>
      ))}
    </Tag>
  );
}
