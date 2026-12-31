'use client';
import { useEffect, useState } from 'react';
import { Lottie } from 'lottie-react';

import tabAnim from '../assets/lottie/animate_tab_1.json';
import fabAnim from '../assets/lottie/ic_fab_animate.json';
import favAnim from '../assets/lottie/ic_fav.json';
import paginationAnim from '../assets/lottie/pagination_indicator.json';

/* Free Lottie animations (LottieFiles community set) used as tasteful,
   on-brand accents. Reduced-motion users get a static first frame instead. */
const REGISTRY = {
  tab: tabAnim,
  fab: fabAnim,
  fav: favAnim,
  pagination: paginationAnim,
};

const prefersReduced = () =>
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function LottieAnim({ name, className, style, loop = true, autoplay = true, ...rest }) {
  const [paused, setPaused] = useState(prefersReduced);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e) => setPaused(e.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  const data = REGISTRY[name];
  if (!data) return null;

  return (
    <Lottie
      src={data}
      loop={loop && !paused}
      autoplay={autoplay && !paused}
      className={`lottie-anim ${className || ''}`}
      style={style}
      {...rest}
    />
  );
}
