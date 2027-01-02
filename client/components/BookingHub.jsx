'use client';
import { SERVICE_GROUPS } from '../lib/service-cards.js';

export default function BookingHub({ onPick }) {
  return <div className="bh">
    <section className="bh-banner"><h1>Book assistance</h1><p>Choose a service to book. For a medical emergency, call 112.</p></section>
    {SERVICE_GROUPS.map((group) => <section key={group.title}>
      <h2>{group.title}</h2>
      <div className="bh-grid">{group.cards.map((card) => <button type="button" key={card.id} onClick={() => onPick(card.id)}>
        {card.img && <img src={card.img} alt="" loading="lazy" width="600" height="400" />}
        <b className={card.img ? '' : 'bh-noimg'}>{card.title}</b>
        <span>{card.text}</span>
      </button>)}</div>
    </section>)}
  </div>;
}
