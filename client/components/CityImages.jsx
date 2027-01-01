'use client';
import { useEffect } from 'react';

const PREFIX = 'Care Associate, ';
const API = 'https://en.wikipedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrlimit=1&prop=pageimages&piprop=thumbnail&pithumbsize=640&gsrsearch=';

// Adds the lead Wikipedia photo of each city to its job card, only when the card nears the screen.
export default function CityImages() {
  useEffect(() => {
    const added = [];
    const load = async (title) => {
      const city = title.textContent.trim().slice(PREFIX.length);
      try {
        const data = await (await fetch(API + encodeURIComponent(`${city} city India`))).json();
        const src = Object.values(data.query?.pages ?? {})[0]?.thumbnail?.source;
        if (!src) return;
        const img = Object.assign(document.createElement('img'), { src, alt: `${city} city`, className: 'city-photo', loading: 'lazy' });
        title.parentElement.prepend(img);
        added.push(img);
      } catch { /* the card stays as text */ }
    };
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { io.unobserve(e.target); load(e.target); }
    }), { rootMargin: '200px' });
    document.querySelectorAll('main h2, main h3, main h4').forEach((el) => {
      if (el.textContent.trim().startsWith(PREFIX)) io.observe(el);
    });
    return () => { io.disconnect(); added.forEach((img) => img.remove()); };
  }, []);
  return <p className="city-credit">City photos: <a href="https://commons.wikimedia.org/" rel="noopener">Wikipedia and Wikimedia Commons</a></p>;
}
