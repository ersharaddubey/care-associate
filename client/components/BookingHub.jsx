'use client';
import { useState } from 'react';
import { LABELS, CALLBACK_ONLY } from '../lib/services.js';
import { SERVICE_DETAILS } from '../lib/service-details.js';

const FEATURES = [
  ['/dashboard/new-booking', 'Book assistance', 'Choose a service, time and place'],
  ['/dashboard/emergency', 'Emergency', 'Urgent help and ambulance request'],
  ['/dashboard/bookings', 'My bookings', 'Live status and booking history'],
  ['/dashboard/visit', 'Visit', 'Track the visit and handover'],
  ['/dashboard/notifications', 'Alerts', 'Updates about your requests'],
  ['/dashboard/family', 'Family', 'Family profiles and saved hospitals'],
  ['/dashboard/documents', 'Documents', 'Private document vault'],
  ['/dashboard/referrals', 'Refer & Earn', 'Share your code and earn rewards'],
  ['/dashboard/safety', 'Report', 'Report a safety issue'],
  ['/dashboard/support', 'Help', 'Support tickets and call support'],
  ['/dashboard/profile', 'Profile', 'Your details and preferences'],
];
const PAGES = {"bedside": "bedside-attendant", "home-shift": "hospital-to-home-transfer", "home-setup": "post-hospital-home-preparation", "relief": "family-attendant-relief", "tiffin": "patient-meal-tiffin", "laundry": "laundry-essentials-pickup", "equipment": "medical-equipment-rental", "home-diagnostics": "home-diagnostic-booking", "elder-companion": "elderly-companion-errands", "digitization": "medical-document-digitisation", "followup": "follow-up-reminder-coordination", "refill": "prescription-refill-coordination", "physio": "home-physiotherapy-booking", "travel": "outstation-patient-travel", "donor": "blood-bank-availability"};
const price = (id) => CALLBACK_ONLY.has(id) ? 'On callback' : id === 'token' ? '₹500 flat' : id === 'queue' ? '₹1,500 / 8 hrs' : 'From ₹500';

export default function BookingHub({ onPick }) {
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();
  const match = Object.entries(LABELS).filter(([, label]) => label.toLowerCase().includes(q));
  const groups = [['Book online', match.filter(([id]) => !CALLBACK_ONLY.has(id))], ['Request a callback', match.filter(([id]) => CALLBACK_ONLY.has(id))]];
  return <div className="bh">
    <section className="bh-banner"><h1>Book assistance</h1><p>Non-medical hospital and home support for patients and families. For a medical emergency, call 112.</p><a className="button" href="#bh-services">See all services</a></section>
    <nav className="bh-features" aria-label="App features">{FEATURES.map(([href, title, hint]) => <a key={href} href={href}><b>{title}</b><span>{hint}</span></a>)}</nav>
    <section id="bh-services">
      <input type="search" aria-label="Search services" placeholder="Search services…" value={query} onChange={(e) => setQuery(e.target.value)} />
      {!match.length && <p>No service matches your search.</p>}
      {groups.map(([title, list]) => list.length > 0 && <div key={title}><h2>{title} ({list.length})</h2><div className="bh-grid">{list.map(([id, label]) => {
        const d = SERVICE_DETAILS[id];
        return <article key={id}>
          <h3>{label}</h3>
          {d?.subtitle && <p>{d.subtitle}</p>}
          <strong>{price(id)}</strong>
          {d && <details><summary>What is included</summary>{d.when && <p>{d.when}</p>}<ul>{d.points?.map((x) => <li key={x}>{x}</li>)}</ul>{d.notIncluded?.length > 0 && <><b>Not included</b><ul>{d.notIncluded.map((x) => <li key={x}>{x}</li>)}</ul></>}</details>}
          {!d && PAGES[id] && <a href={'/' + PAGES[id] + '/'}>What is included</a>}
          {CALLBACK_ONLY.has(id)
            ? <a className="button" href={'https://wa.me/918922096699?text=' + encodeURIComponent('Please call me back about ' + label)} target="_blank" rel="noreferrer">Request on WhatsApp</a>
            : <button type="button" className="button" onClick={() => onPick(id)}>Book this service</button>}
        </article>;
      })}</div></div>)}
    </section>
  </div>;
}
