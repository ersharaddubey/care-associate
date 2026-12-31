#!/usr/bin/env node
/**
 * Renders the public pages from templates so header, footer, <head>, icons and the slider
 * live in ONE place, and builds the editable-content map used by the Website Content panel.
 *
 *   templates/layout.html          page shell
 *   src/site/partials/*.jsx        (templates/partials/head.html) header, footer, icons, features, after-book
 *   src/site/pages/<slug>.jsx      page body (React); first lines carry <!--title:--> / <!--description:-->
 *   tools/slides.defaults.json     default slider slides
 *
 * Output:  home.html, pages/<slug>/index.html   (copied to dist by build.sh)
 *          index.html                           (the dashboard shell, built by Vite into dist/dashboard/)
 *          content.default.json                 (every editable text + default slides -> dist/content.json)
 * Run:     node tools/render-pages.mjs      (or: npm run render)
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'node-html-parser';
import { loadTemplates } from './jsx-templates.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');
const jsx = await loadTemplates(root);
const partial = (name) => (jsx.partials[name] ?? read(`templates/partials/${name}.html`)).trim();

const layout = read('templates/layout.html');
const slideDefaults = JSON.parse(read('tools/slides.defaults.json'));
// API server that stores the editable content (same server the dashboard talks to)
const API_URL = (process.env.NEXT_PUBLIC_API_URL || process.env.VITE_API_URL || JSON.parse(read('site.config.json')).apiUrl).replace(/\/$/, '');
// Site-wide SEO / company settings (edit client/site.config.json; SITE_URL env overrides the domain)
const cfg = JSON.parse(read('site.config.json'));
const SITE = (process.env.SITE_URL || cfg.siteUrl).replace(/\/$/, '');
const LEGAL = new Set(['privacy-policy', 'terms', 'refund-cancellation']);
const pagePath = (slug) => (slug === 'home' ? '/' : LEGAL.has(slug) ? `/${slug}.html` : `/${slug}/`);
const clean = (v) => String(v == null ? '' : v).trim();
const company = {
  legalName: clean(cfg.company?.legalName),
  merchantLegalName: clean(cfg.company?.merchantLegalName),
  address: Object.fromEntries(['line1', 'line2', 'city', 'state', 'pincode'].map((k) => [k, clean(cfg.company?.address?.[k])])),
  addresses: (cfg.company?.addresses || []).map((a) => ({
    label: clean(a.label),
    line1: clean(a.line1),
    line2: clean(a.line2),
    city: clean(a.city),
    state: clean(a.state),
    pincode: clean(a.pincode),
    country: clean(a.country),
  })).filter((a) => a.line1 || a.city),
  registrations: (cfg.company?.registrations || []).map((r) => ({ label: clean(r.label), value: clean(r.value) })).filter((r) => r.label && r.value),
};
const formatAddr = (a) => [a.line1, a.line2, a.city, a.state, a.pincode, a.country].filter(Boolean).join(', ');
const addressLine = company.addresses.length
  ? company.addresses.map(formatAddr).join(' · ')
  : [company.address.line1, company.address.line2, company.address.city, company.address.state, company.address.pincode].filter(Boolean).join(', ');
const hasAddress = company.addresses.length > 0 || !!(company.address.line1 && company.address.city && company.address.state && company.address.pincode);
const SERVICE_LIST = [
  ['Token booking', 'Flat ₹500 per booking for token collection only; no hourly duration.'],
  ['Queue assistance', 'Non-clinical queue and counter coordination, ₹1,500 for the first 8-hour shift, then ₹250 per additional hour.'],
  ['OPD registration', 'Registration forms, identity documents, counter navigation and token slips.'],
  ['Doctor appointment assistance', 'Appointment desk, doctor timing and consultation queue coordination.'],
  ['Reports collection', 'Collect ready lab reports, scans and authorized medical documents.'],
  ['Lab and diagnostic coordination', 'Find diagnostic counters, submit authorized requisitions and collect ready reports.'],
  ['Patient companion', 'Non-clinical accompaniment between hospital departments and counters.'],
  ['Medicine pickup', 'Prescription-based pharmacy pickup and handover only.'],
  ['Pharmacy and prescription collection', 'Pharmacy queues, bills and prescribed medicine handover.'],
  ['Admission support', 'Admission desk, forms, deposit counter and document coordination.'],
  ['Insurance and Ayushman paperwork', 'TPA, cashless and government-scheme desk paperwork coordination.'],
  ['Billing and payment desk assistance', 'Hospital estimate, billing counter, receipts and payment desk navigation.'],
  ['Medical records and file collection', 'Collect records and reports only with patient or authorized-relative permission.'],
  ['Attendant and family coordination', 'Visitor passes, approved errands and family updates.'],
  ['Meal and essentials coordination', 'Coordinate permitted meals, water and personal essentials.'],
  ['Hospital transport coordination', 'Coordinate pre-arranged pickup and drop; not emergency dispatch.'],
  ['Wheelchair and porter coordination', 'Coordinate hospital wheelchair or porter availability.'],
  ['Discharge and follow-up coordination', 'Discharge documents, final bill, pharmacy, reports and follow-up tasks.'],
  ['Other hospital task', 'Other permitted non-medical hospital errands and coordination.'],
  ['Bedside Non-Medical Attendant', 'Non-clinical bedside presence, meal and water assistance, belongings and family coordination. No nursing, medication administration or clinical care.'],
  ['Hospital-to-Home Transfer Assistance', 'Coordinate a planned ride, luggage and a non-clinical escort from hospital discharge to home.'],
  ['Post-Hospital Home Preparation', 'Basic room and bed setup, housekeeping and essential-grocery preparation before the patient returns home.'],
  ['Family Attendant Relief Shift', 'A verified non-clinical companion temporarily relieves a family member during an agreed shift.'],
  ['Patient Meal & Tiffin Subscription', 'Coordinate meal delivery that follows the patient\'s instructions from their treating clinician or dietitian.'],
  ['Laundry & Essentials Pickup', 'Pickup and return laundry, toiletries and other permitted personal essentials.'],
  ['Medical Equipment Rental Coordination', 'Coordinate rental and delivery of mobility or recovery equipment through an appropriate supplier.'],
  ['Home Diagnostic Booking', 'Book home sample collection with an authorised diagnostic laboratory; sample collection is performed by qualified lab staff.'],
  ['Elderly Daily Companion & Errands', 'Non-clinical companionship, walks where appropriate, groceries and routine errands.'],
  ['Medical Document Digitisation', 'Scan and organise patient-authorised reports, prescriptions and discharge documents securely.'],
  ['Follow-up Reminder & Coordination', 'Appointment and test reminders, report-ready follow-up and family coordination; no medical advice.'],
  ['Prescription Refill Coordination', 'Coordinate repeat orders with a licensed pharmacy against a valid prescription; no prescribing or substitution.'],
  ['Home Physiotherapy Booking', 'Arrange sessions with a registered/qualified physiotherapist according to the treating clinician\'s plan.'],
  ['Outstation Patient Travel Assistance', 'Coordinate planned station or airport pickup, local travel and accommodation logistics.'],
  ['Blood Bank Availability Coordination', 'Help families contact authorised blood banks and donation centres; no blood sale or donor medical screening.'],
];
const SERVICE_SLUGS = new Set(['home']);

function seoTags(slug, title, description) {
  const out = [];
  if (cfg.googleSiteVerification) out.push(`<meta name="google-site-verification" content="${esc(clean(cfg.googleSiteVerification))}">`);
  if (slug === 'dashboard' || slug === '404') { out.push('<meta name="robots" content="noindex,nofollow">'); return out.join('\n'); }
  const url = SITE + pagePath(slug);
  const img = SITE + cfg.ogImage;
  out.push(
    `<link rel="canonical" href="${esc(url)}">`,
    `<meta property="og:url" content="${esc(url)}">`,
    `<meta property="og:locale" content="en_IN">`,
    `<meta property="og:image" content="${esc(img)}">`,
    `<meta property="og:image:width" content="1200">`,
    `<meta property="og:image:height" content="630">`,
    `<meta property="og:image:alt" content="Care Associate: non-medical hospital assistance for patients and families">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${esc(title)}">`,
    `<meta name="twitter:description" content="${esc(description)}">`,
    `<meta name="twitter:image" content="${esc(img)}">`,
  );
  return out.join('\n');
}

function jsonLd(slug, title, description) {
  if (slug === 'dashboard') return '';
  const url = SITE + pagePath(slug);
  const business = {
    '@type': 'LocalBusiness',
    '@id': SITE + '/#business',
    name: cfg.brandName,
    url: SITE + '/',
    image: SITE + cfg.ogImage,
    description: 'Non-medical hospital assistance and ambulance service arrangements for patients and families in India.',
    telephone: '+91-89220-96699',
    areaServed: { '@type': 'Country', name: 'India' },
    contactPoint: [
      { '@type': 'ContactPoint', telephone: '+91-89220-96699', contactType: 'customer support', areaServed: 'IN' },
      { '@type': 'ContactPoint', telephone: '+1-917-909-4940', contactType: 'customer support', areaServed: 'US' },
    ],
  };
  if (company.merchantLegalName || company.legalName) business.legalName = company.merchantLegalName || company.legalName;
  if (hasAddress) {
    const primary = company.addresses.find((a) => /india/i.test(a.country || '')) || company.addresses[0] || {
      line1: company.address.line1, line2: company.address.line2, city: company.address.city,
      state: company.address.state, pincode: company.address.pincode, country: 'India'
    };
    let countryCode = 'IN';
    if (/united states|usa|us\b/i.test(primary.country || '')) countryCode = 'US';
    else if (/india/i.test(primary.country || '')) countryCode = 'IN';
    business.address = {
      '@type': 'PostalAddress',
      streetAddress: [primary.line1, primary.line2].filter(Boolean).join(', '),
      addressLocality: primary.city,
      addressRegion: primary.state,
      postalCode: primary.pincode,
      addressCountry: countryCode,
    };
  }
  const social = (cfg.social || []).map(clean).filter(Boolean);
  if (social.length) business.sameAs = social;
  // Deliberately no aggregateRating / review markup: only add it from real, consented review data.
  const graph = [business, { '@type': 'WebPage', '@id': url + '#webpage', url, name: title, description, isPartOf: { '@type': 'WebSite', name: cfg.brandName, url: SITE + '/' }, about: { '@id': SITE + '/#business' } }];
  if (slug !== 'home') graph.push({ '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE + '/' }, { '@type': 'ListItem', position: 2, name: PAGE_NAMES[slug] || slug, item: url }] });
  if (SERVICE_SLUGS.has(slug)) graph.push({ '@type': 'Service', '@id': SITE + '/#service', name: 'Hospital assistance', serviceType: 'Non-medical hospital assistance', provider: { '@id': SITE + '/#business' }, areaServed: { '@type': 'Country', name: 'India' }, description: 'Non-medical help for token booking, queues, OPD, appointments, reports, pharmacy, admission, insurance paperwork, billing, records, patient accompaniment, discharge and transport coordination.', hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Care Associate services', itemListElement: SERVICE_LIST.map(([name, d]) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name, description: d } })) } });
  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
  return `<script type="application/ld+json">${json}</script>`;
}

const escHtml = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// Footer company block: only fields that are actually filled in site.config.json are shown.
function companyBlock() {
  const rows = [];
  const block = (heading, text) => rows.push(`<p><b>${escHtml(heading)}</b>${escHtml(text)}</p>`);
  if (company.addresses.length) {
    for (const a of company.addresses) {
      const line = formatAddr(a);
      if (line) block(a.label || 'Office', line);
    }
  } else if (addressLine) {
    block('Office', addressLine);
  }
  if (company.merchantLegalName) block("Legal name", company.merchantLegalName);
  // Skip registrations that only repeat the legal name.
  const regs = company.registrations.filter((r) => r.value !== company.legalName);
  const operator = [company.legalName, ...regs.map((r) => `${r.label}: ${r.value}`)].filter(Boolean).join(' · ');
  rows.push(`<p><b>Operated by</b>${escHtml(operator || cfg.brandName)}<span class="ft-copy">© <span data-year></span> ${escHtml(cfg.brandName)}. All rights reserved.</span></p>`);
  return rows.length ? `<div class="footer-company" aria-label="Company details">${rows.join('')}</div>` : '';
}
const proofHtml = partial('proof');
const indexable = [];

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const include = (str) => str.replace(/\{\{>\s*([\w-]+)\s*\}\}/g, (_, n) => include(partial(n)));

const PAGE_NAMES = { 'queue-assistance': 'Hospital Queue Assistance', 'token-booking': 'Hospital Token Booking', 'opd-registration': 'OPD Registration Assistance', 'doctor-appointment-assistance': 'Doctor Appointment Assistance', 'patient-companion': 'Hospital Patient Companion', 'diagnostic-coordination': 'Hospital Lab & Diagnostic Coordination', 'reports-collection': 'Medical Reports Collection', 'admission-support': 'Hospital Admission Assistance', 'insurance-paperwork': 'Health Insurance & Ayushman Paperwork Assistance', 'billing-assistance': 'Hospital Billing & Payment Desk Assistance', 'pharmacy-collection': 'Pharmacy Queue & Prescription Collection', 'medicine-pickup': 'Prescription Medicine Pickup', 'medical-records-collection': 'Medical Records & Patient File Collection', 'attendant-family-coordination': 'Attendant & Family Coordination', 'meal-essentials-coordination': 'Hospital Meal & Essentials Coordination', 'wheelchair-porter-coordination': 'Wheelchair & Porter Coordination', 'hospital-transport-coordination': 'Hospital Transport Coordination', 'discharge-follow-up': 'Hospital Discharge & Follow-up Coordination', 'other-hospital-task': 'Other Hospital Administrative Task', 'bedside-attendant': 'Bedside Non-Medical Attendant', 'hospital-to-home-transfer': 'Hospital-to-Home Transfer Assistance', 'post-hospital-home-preparation': 'Post-Hospital Home Preparation', 'family-attendant-relief': 'Family Attendant Relief Shift', 'patient-meal-tiffin': 'Patient Meal & Tiffin Subscription', 'laundry-essentials-pickup': 'Laundry & Essentials Pickup', 'medical-equipment-rental': 'Medical Equipment Rental Coordination', 'home-diagnostic-booking': 'Home Diagnostic Booking', 'elderly-companion-errands': 'Elderly Daily Companion & Errands', 'medical-document-digitisation': 'Medical Document Digitisation', 'follow-up-reminder-coordination': 'Follow-up Reminder & Coordination', 'prescription-refill-coordination': 'Prescription Refill Coordination', 'home-physiotherapy-booking': 'Home Physiotherapy Booking', 'outstation-patient-travel': 'Outstation Patient Travel Assistance', 'blood-bank-availability': 'Blood Bank Availability Coordination', 'hospital-network': 'Hospital & Patient Support Network', services: 'All Services', 'privacy-policy': 'Privacy Policy', terms: 'Terms of Use', home: 'Home', 'how-it-works': 'How it works', 'for-associates': 'For associates', foundation: 'Community initiatives', 'community-support': 'Community benefits', donate: 'Donate', rewards: 'Rewards', referrals: 'Referrals', safety: 'Safety', about: 'About', contact: 'Contact', faq: 'FAQ', features: 'Features', 'refund-cancellation': 'Refund & Cancellation', grievance: 'Grievance & privacy', jobs: 'Jobs', 'refer-and-earn': 'Refer and earn', '404': 'Page not found' };
const content = { version: 1, pages: [{ id: 'global', name: 'Header, footer & steps (all pages)' }], fields: {}, sliders: {} };

/* ---- slider ---- */
const defaultSlides = (slug) => [slideDefaults.first[slug] || slideDefaults.first.home, ...slideDefaults.common, slideDefaults.last];
const slideHtml = (s, i) => `<div class="slide${i === 0 ? ' is-active' : ''}" data-image="${esc(s.image)}"><div class="wrap"><div class="slide-text"><p class="slide-title">${esc(s.title)}</p><p class="slide-caption">${esc(s.caption)}</p></div></div></div>`;
const sliderHtml = (slug) => {
  const slides = defaultSlides(slug);
  content.sliders[slug] = slides;
  return `<section class="slider" data-slider="${slug}" aria-roledescription="carousel" aria-label="Highlights"><div class="slides">${slides.map(slideHtml).join('')}</div><button class="slider-btn prev" type="button" aria-label="Previous slide">&#8249;</button><button class="slider-btn next" type="button" aria-label="Next slide">&#8250;</button><button class="slider-pause" type="button" aria-pressed="false" aria-label="Pause automatic slides">Pause</button><div class="slider-dots"></div></section>`;
};

/* ---- editable text: tag every leaf text element with data-cms="<scope>.<n>" ---- */
const TEXT_TAGS = new Set(['H1', 'H2', 'H3', 'H4', 'P', 'LI', 'SUMMARY', 'B', 'STRONG', 'SMALL', 'SPAN', 'DIV', 'A', 'TD', 'TH', 'LABEL']);
const SKIP_ANCESTORS = new Set(['SCRIPT', 'STYLE', 'SVG', 'BUTTON']);
function tagRegion(el, scope, pageId, counters) {
  const visit = (node) => {
    for (const child of node.childNodes) {
      if (child.nodeType !== 1) continue;
      const tag = child.tagName;
      if (SKIP_ANCESTORS.has(tag) || tag === 'NAV' && child.getAttribute('class') === 'crumbs') continue;
      const kids = child.childNodes.filter((c) => c.nodeType === 1);
      const textNodes = child.childNodes.filter((c) => c.nodeType === 3 && c.text.trim());
      const onlyIcons = kids.every((k) => k.tagName === 'SVG');
      if (TEXT_TAGS.has(tag) && textNodes.length === 1 && onlyIcons && !/^\d{1,3}$/.test(textNodes[0].text.trim())) {
        const n = (counters[scope] = (counters[scope] || 0) + 1);
        // data-cms-key pins a key so saved CMS edits survive an element being moved
        const key = `${scope}.${child.getAttribute('data-cms-key') || n}`;
        child.removeAttribute('data-cms-key');
        child.setAttribute('data-cms', key);
        const text = textNodes[0].text.trim();
        content.fields[key] = { page: pageId, tag: tag.toLowerCase(), text };
      } else if (kids.length) visit(child);
    }
  };
  visit(el);
}

const SERVICE_PAGE_SLUGS = new Set([
  'queue-assistance','token-booking','opd-registration','doctor-appointment-assistance','patient-companion',
  'diagnostic-coordination','reports-collection','admission-support','insurance-paperwork','billing-assistance',
  'pharmacy-collection','medicine-pickup','medical-records-collection','attendant-family-coordination',
  'meal-essentials-coordination','wheelchair-porter-coordination','hospital-transport-coordination',
  'discharge-follow-up','other-hospital-task','bedside-attendant','hospital-to-home-transfer',
  'post-hospital-home-preparation','family-attendant-relief','patient-meal-tiffin','laundry-essentials-pickup',
  'medical-equipment-rental','home-diagnostic-booking','elderly-companion-errands','medical-document-digitisation',
  'follow-up-reminder-coordination','prescription-refill-coordination','home-physiotherapy-booking',
  'outstation-patient-travel','blood-bank-availability'
]);
const compactText = (value) => String(value || '')
  .replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' ')
  .replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ')
  .replace(/&quot;/g, '"').replace(/&#39;|&#x27;|&apos;/g, "'").replace(/&ndash;/g, '–')
  .replace(/&mdash;/g, '—').replace(/\s+/g, ' ').trim();
const firstParagraph = (html) => compactText((html.match(/<p\b[^>]*>([\s\S]*?)<\/p>/i) || [,''])[1]);
function compactServiceBody(source, title, slug) {
  const sections = source.match(/<section\b[\s\S]*?<\/section>/gi) || [];
  const hero = sections.find((x) => /class=["'][^"']*\bhero\b/i.test(x)) || '';
  const heading = compactText((hero.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i) || [, ''])[1]) || title;
  const image = (hero.match(/<img\b[^>]*>/i) || [''])[0];
  const intro = firstParagraph(hero) || title;
  const audienceSection = sections.find((x) => /<h[23][^>]*>[^<]*(who|right for|need this|suitable|audience)/i.test(x)) || '';
  const audience = firstParagraph(audienceSection) || intro;
  const scopeSection = sections.find((x) => /service-detail-list/i.test(x)) || '';
  let tasks = [...scopeSection.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/gi)].map((m) => compactText(m[1])).filter(Boolean).slice(0, 5);
  if (!tasks.length) tasks = [intro];
  const stepMatches = [...source.matchAll(/<span class=["']detail-number["']>(\d+)<\/span>\s*<h[23][^>]*>([\s\S]*?)<\/h[23]>\s*<p[^>]*>([\s\S]*?)<\/p>/gi)].slice(0, 3);
  const steps = stepMatches.length ? stepMatches.map((m, i) => ({number:String(i+1).padStart(2,'0'),title:compactText(m[2]),body:compactText(m[3])})) : [
    {number:'01',title:'Share your requirement',body:'Tell us the service, location and preferred date.'},
    {number:'02',title:'Confirm details',body:'We check coverage, availability and charges before you proceed.'},
    {number:'03',title:'Get coordinated support',body:'We arrange the agreed task and share a status update.'}
  ];
  const safetySection = sections.find((x) => /<h[23][^>]*>[^<]*(does not|not include|safety|boundaries)/i.test(x)) || '';
  const safety = firstParagraph(safetySection) || 'This is a coordination and non-clinical support service. Medical decisions and clinical procedures remain with qualified professionals.';
  const category = /^(bedside|hospital-to-home|post-hospital|family-attendant|patient-meal|laundry|medical-equipment|home-diagnostic|elderly|medical-document|follow-up-reminder|prescription-refill|home-physiotherapy|outstation|blood-bank)/.test(slug) ? 'Home & recovery support' : 'Hospital assistance';
  const escHtml = (v) => String(v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  const taskHtml = tasks.map((t) => '<li>' + escHtml(t) + '</li>').join('');
  const stepHtml = steps.map((step) => '<article class="service-compact-step"><span class="detail-number">' + step.number + '</span><h3>' + escHtml(step.title) + '</h3><p>' + escHtml(step.body) + '</p></article>').join('');
  // keep the page's own booking link: service ids differ from page slugs (e.g. bedside-attendant -> bedside)
  const bookUrl = (hero.match(/href="(\/dashboard\/\?next=book[^"]*)"/) || [, '/dashboard/?next=book'])[1];
  return '<section class="hero home service-compact-hero"><div class="wrap ' + (image ? 'grid grid-cols-1 min-[761px]:grid-cols-[1.1fr_1fr] gap-10 items-center' : 'hero-solo') + '"><div><span class="eyebrow">' + category + '</span><h1>' + escHtml(heading) + '</h1><p>' + escHtml(intro) + '</p><div class="actions"><a class="btn" href="' + bookUrl + '">Book this service</a><a class="btn secondary" href="/services/">All services</a></div><p class="hero-assurance">Availability, service scope and charges are confirmed before booking.</p></div>' + image + '</div></section>' +
    '<section class="section white service-compact"><div class="wrap"><div class="service-compact-grid"><article class="service-compact-card"><span class="eyebrow">Who it is for</span><h2>Is this for you?</h2><p>' + escHtml(audience) + '</p></article><article class="service-compact-card"><span class="eyebrow">Included support</span><h2>What we help with</h2><ul>' + taskHtml + '</ul></article></div></div></section>' +
    '<section class="section service-compact-process"><div class="wrap"><div class="section-head"><span class="eyebrow">Simple process</span><h2>How it works</h2></div><div class="service-compact-steps">' + stepHtml + '</div></div></section>' +
    '<section class="section white service-compact-safety"><div class="wrap"><div class="service-compact-bottom"><div><span class="eyebrow">Please note</span><h2>Service boundaries</h2><p>' + escHtml(safety) + '</p></div><div class="actions"><a class="btn" href="' + bookUrl + '">Request this service</a><a class="btn secondary" href="/services/">Explore all services</a></div></div></div></section>';
}

// Bump a page's key prefix when its layout is restructured, so text saved for the old layout is not applied to new elements.
const KEY_SCOPE = { home: 'home2', about: 'about2', contact: 'contact2' };
const counters = {};
let globalDone = false;
let afterDone = false;
for (const file of Object.keys(jsx.pages).map((s) => `${s}.html`)) {
  const slug = file.replace(/\.html$/, '');
  let body = include(jsx.pages[file.slice(0, -5)]);
  const meta = (k) => (body.match(new RegExp(`<!--\\s*${k}:\\s*([\\s\\S]*?)\\s*-->`)) || [, ''])[1].trim();
  const title = meta('title');
  const description = meta('description');
  if (!title || !description) throw new Error(`${file}: missing <!--title:--> or <!--description:-->`);
  body = body.replace(/<!--\s*(title|description):[\s\S]*?-->\s*/g, '').trim();
  if (SERVICE_PAGE_SLUGS.has(slug)) body = compactServiceBody(body, title, slug);

  const isDashboard = slug === 'dashboard';
  const isLegalPage = slug === 'privacy-policy' || slug === 'terms' || slug === 'refund-cancellation';
  let html = include(layout)
    .replace(/\{\{slider\}\}/g, () => '')
    .replace(/\{\{body\}\}/g, () => body);
  html = html.replace(/\{\{api\}\}/g, () => API_URL.replace(/"/g, ''));
  html = html.replace(/\{\{title\}\}/g, esc(title)).replace(/\{\{description\}\}/g, esc(description));
  html = html.replace(/\{\{seo\}\}/g, () => seoTags(slug, title, description)).replace(/\{\{jsonld\}\}/g, () => jsonLd(slug, title, description));
  if (!isDashboard && slug !== '404') indexable.push(slug);

  // tag editable text (the dashboard shell only gets header/footer tags; its body is React)
  const dom = parse(html, { comment: true, blockTextElements: { script: true, style: true, pre: true } });
  const regions = [['global.top', '.topbar'], ['global.head', '.sitehead'], ['global.ftr', '.sitefoot']];
  for (const [scope, sel] of regions) {
    const el = dom.querySelector(sel);
    if (el) tagRegion(el, scope, 'global', globalDone ? {} : counters);
  }
  // reset: header/footer counters only matter on the first page; later pages repeat identical keys
  const main = dom.querySelector('main');
  const after1 = main && main.querySelector('#after-book');
  if (main && !isDashboard) {
    if (after1) { tagRegion({ childNodes: [after1] }, 'global.after3', 'global', afterDone ? {} : counters); afterDone = true; }
    // page body = main minus the shared "after-book" block
    const pc = {};
    const visitMain = (node) => {
      for (const child of node.childNodes) {
        if (child.nodeType !== 1) continue;
        if (child.getAttribute('id') === 'after-book') continue;
        tagRegion({ childNodes: [child] }, KEY_SCOPE[slug] || (SERVICE_PAGE_SLUGS.has(slug) ? slug + '-compact' : slug), slug, pc);
      }
    };
    visitMain(main);
    content.pages.push({ id: slug, name: PAGE_NAMES[slug] || slug });
  }
  if (!isDashboard) globalDone = true;
  html = dom.toString();
  html = html.replace('<!--CA:company-->', () => companyBlock()).replace('<!--CA:proof-->', () => (slug === 'home' ? proofHtml : ''));

  const out = slug === 'home' ? 'home.html' : slug === '404' ? '404.html' : isDashboard ? 'index.html' : ['privacy-policy', 'terms', 'refund-cancellation'].includes(slug) ? `${slug}.html` : `pages/${slug}/index.html`;
  fs.mkdirSync(path.dirname(path.join(root, out)), { recursive: true });
  fs.writeFileSync(path.join(root, out), html + '\n');
  console.log('rendered', out);
}
// keep page order: global, home, then the rest A-Z
content.pages.sort((a, b) => (a.id === 'global' ? -1 : b.id === 'global' ? 1 : a.id === 'home' ? -1 : b.id === 'home' ? 1 : a.name.localeCompare(b.name)));
fs.writeFileSync(path.join(root, 'content.default.json'), JSON.stringify(content, null, 1));
console.log('content fields:', Object.keys(content.fields).length);

// ---- sitemap.xml + robots.txt (generated from the same page list, so they never drift) ----
const sitemapSlugs = indexable.slice().sort((a, b) => (a === 'home' ? -1 : b === 'home' ? 1 : a.localeCompare(b)));
fs.writeFileSync(path.join(root, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapSlugs.map((slug) => `  <url><loc>${SITE}${pagePath(slug)}</loc></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(root, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /admin/\nDisallow: /dashboard/\n\nSitemap: ${SITE}/sitemap.xml\n`);
console.log('sitemap urls:', sitemapSlugs.length);
