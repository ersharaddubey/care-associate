'use client';

import { useEffect } from 'react';

const PHOTO = {
  hospital: ['https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1000&q=80', 'Modern hospital care environment'],
  patient: ['https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=1000&q=80', 'Healthcare professional supporting a patient'],
  diagnostics: ['https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1000&q=80', 'Healthcare diagnostics and clinical team'],
  paperwork: ['https://images.unsplash.com/photo-1631815590058-860e4f83c1e8?auto=format&fit=crop&w=1000&q=80', 'Medical documentation and diagnostic coordination'],
  care: ['https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1000&q=80', 'Care professional discussing patient support'],
  home: ['https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&w=1000&q=80', 'Home and recovery care support'],
  pharmacy: ['https://images.unsplash.com/photo-1585435557343-3b092031a831?auto=format&fit=crop&w=1000&q=80', 'Pharmacy and medicine support'],
};

function photoFor(text = '') {
  const value = text.toLowerCase();
  if (/report|document|paperwork|insurance|billing|record|discharge|form/.test(value)) return PHOTO.paperwork;
  if (/diagnos|lab|blood|test|scan|sample|physio/.test(value)) return PHOTO.diagnostics;
  if (/pharmacy|medicine|prescription|drug/.test(value)) return PHOTO.pharmacy;
  if (/home|recovery|elder|bedside|attendant|companion|family/.test(value)) return PHOTO.home;
  if (/doctor|appointment|patient|care|helper|associate|support/.test(value)) return PHOTO.care;
  if (/queue|token|opd|hospital|admission|emergency|ambulance|transport/.test(value)) return PHOTO.hospital;
  return PHOTO.patient;
}

function addImage(parent, className, data) {
  const image = document.createElement('img');
  image.className = className;
  image.src = data[0];
  image.alt = data[1];
  image.loading = 'lazy';
  image.decoding = 'async';
  parent.insertBefore(image, parent.firstChild);
}

export default function HealthcareVisuals() {
  useEffect(() => {
    const enhance = () => {
      document.querySelectorAll('main .hero').forEach((hero) => {
        if (hero.querySelector('img, .ca-auto-hero-visual')) return;
        const content = hero.querySelector(':scope > .wrap') || hero;
        const heading = hero.querySelector('h1');
        if (!heading) return;
        const copy = document.createElement('div');
        copy.className = 'ca-auto-hero-copy';
        while (content.firstChild) copy.appendChild(content.firstChild);
        const visual = document.createElement('div');
        visual.className = 'ca-auto-hero-visual';
        const data = photoFor(heading.textContent + ' ' + (hero.textContent || '').slice(0, 260));
        const image = document.createElement('img');
        image.src = data[0];
        image.alt = data[1];
        image.loading = 'eager';
        image.decoding = 'async';
        visual.appendChild(image);
        content.append(copy, visual);
        hero.classList.add('ca-has-health-visual');
      });

      const selectors = [
        '.detail-panel', '.tile', '.step-card', '.feature-card', '.contact-card',
        '.action-tile', '.svc-card', '.ca-card', '.card', '.faq-item',
        '.hospital-result', '.trust-item', '.feature-panel', '.dashboard-card',
        '.stat-card', '.admin-card', '.booking-card', '.profile-card'
      ].join(',');
      document.querySelectorAll(selectors).forEach((card) => {
        if (!card.closest('main')) return;
        if (card.querySelector('img,form,input,select,textarea,table,button,video,canvas')) return;
        const heading = card.querySelector('h2,h3,h4,strong');
        const copy = (heading?.textContent || card.textContent || '').trim();
        if (copy.length < 8) return;
        addImage(card, 'ca-auto-card-image', photoFor(copy));
        card.classList.add('ca-has-auto-image');
      });
    };

    enhance();
    const observer = new MutationObserver(() => enhance());
    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);

  return null;
}
