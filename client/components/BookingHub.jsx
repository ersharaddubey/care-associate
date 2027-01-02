'use client';
import { useEffect, useState } from 'react';
import { imageKey } from '../lib/image-key.js';
import { SERVICE_GROUPS } from '../lib/service-cards.js';

const API = (process.env.NEXT_PUBLIC_API_URL || '').replace(/\/$/, '');

export default function BookingHub({ onPick }) {
  const [saved, setSaved] = useState({});
  useEffect(() => { fetch(API + '/api/content').then((r) => r.json()).then((c) => setSaved(c.text || {})).catch(() => {}); }, []);
  const source = (url) => { const next = saved[imageKey(url)] || url; return next.startsWith('/api/') ? API + next : next; };
  return <div className="bh">
    <section className="bh-banner"><h1>Book assistance</h1><p>Choose a service to book. For a medical emergency, call 112.</p></section>
    {SERVICE_GROUPS.map((group) => <section key={group.title}>
      <h2>{group.title}</h2>
      <div className="bh-grid">{group.cards.map((card) => <button type="button" key={card.id} onClick={() => onPick(card.id)}>
        {card.img && <img src={source(card.img)} alt="" loading="lazy" width="600" height="400" />}
        <b className={card.img ? '' : 'bh-noimg'}>{card.title}</b>
        <span>{card.text}</span>
      </button>)}</div>
    </section>)}
  </div>;
}
