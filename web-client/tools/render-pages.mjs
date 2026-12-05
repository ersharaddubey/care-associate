#!/usr/bin/env node
/**
 * Renders the public pages from templates so header, footer, <head>, icons and the slider
 * live in ONE place, and builds the editable-content map used by the Website Content panel.
 *
 *   templates/layout.html          page shell
 *   templates/partials/*.html      head, header, footer, icons, features, after-book
 *   templates/pages/<slug>.html    page body; first lines carry <!--title:--> / <!--description:-->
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

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');
const partial = (name) => read(`templates/partials/${name}.html`).trim();

const layout = read('templates/layout.html');
const slideDefaults = JSON.parse(read('tools/slides.defaults.json'));
// API server that stores the editable content (same server the dashboard talks to)
const API_URL = (process.env.VITE_API_URL || 'https://server-beryl-three-35.vercel.app').replace(/\/$/, '');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const include = (str) => str.replace(/\{\{>\s*([\w-]+)\s*\}\}/g, (_, n) => include(partial(n)));

const PAGE_NAMES = { 'privacy-policy': 'Privacy Policy', terms: 'Terms of Use', home: 'Home', services: 'Services', 'how-it-works': 'How it works', 'for-associates': 'For associates', foundation: 'Community initiatives', 'community-support': 'Community benefits', donate: 'Donate', rewards: 'Rewards', referrals: 'Referrals', safety: 'Safety', about: 'About', contact: 'Contact', faq: 'FAQ', features: 'Features', 'refund-cancellation': 'Refund & Cancellation' };
const content = { version: 1, pages: [{ id: 'global', name: 'Header, footer & steps (all pages)' }], fields: {}, sliders: {} };

/* ---- slider ---- */
const defaultSlides = (slug) => [slideDefaults.first[slug] || slideDefaults.first.home, ...slideDefaults.common, slideDefaults.last];
const slideHtml = (s, i) => `<div class="slide${i === 0 ? ' is-active' : ''}" style="background-image:url('${esc(s.image)}')"><div class="wrap"><div class="slide-text"><p class="slide-title">${esc(s.title)}</p><p class="slide-caption">${esc(s.caption)}</p></div></div></div>`;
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
        const key = `${scope}.${n}`;
        child.setAttribute('data-cms', key);
        const text = textNodes[0].text.trim();
        content.fields[key] = { page: pageId, tag: tag.toLowerCase(), text };
      } else if (kids.length) visit(child);
    }
  };
  visit(el);
}

const pagesDir = path.join(root, 'templates/pages');
const counters = {};
let globalDone = false;
for (const file of fs.readdirSync(pagesDir).filter((f) => f.endsWith('.html')).sort()) {
  const slug = file.replace(/\.html$/, '');
  let body = include(fs.readFileSync(path.join(pagesDir, file), 'utf8'));
  const meta = (k) => (body.match(new RegExp(`<!--\\s*${k}:\\s*([\\s\\S]*?)\\s*-->`)) || [, ''])[1].trim();
  const title = meta('title');
  const description = meta('description');
  if (!title || !description) throw new Error(`${file}: missing <!--title:--> or <!--description:-->`);
  body = body.replace(/<!--\s*(title|description):[\s\S]*?-->\s*/g, '').trim();

  const isDashboard = slug === 'dashboard';
  const after = isDashboard || body.includes('id="after-book"') ? '' : partial('after-book');
  const isLegalPage = slug === 'privacy-policy' || slug === 'terms' || slug === 'refund-cancellation';
  let html = include(layout)
    .replace(/\{\{slider\}\}/g, () => (isDashboard || isLegalPage || slug === 'home' ? '' : sliderHtml(slug)))
    .replace(/\{\{body\}\}/g, () => body)
    .replace(/\{\{after\}\}/g, () => after);
  html = html.replace(/\{\{api\}\}/g, () => API_URL.replace(/"/g, ''));
  html = html.replace(/\{\{title\}\}/g, esc(title)).replace(/\{\{description\}\}/g, esc(description));
  // The homepage-only glass layer must be injected after rendering; render-pages regenerates home.html.
  if (slug === 'home') html = html.replace('</head>', '  <link rel="stylesheet" href="/homepage-glass.css">\\n</head>');

  // tag editable text (the dashboard shell only gets header/footer tags; its body is React)
  const dom = parse(html, { comment: true, blockTextElements: { script: true, style: true, pre: true } });
  const pageId = isDashboard ? null : slug;
  const doc = dom.querySelector('body');
  const regions = [['global.top', '.topbar'], ['global.head', '.sitehead'], ['global.foot', '.sitefoot']];
  for (const [scope, sel] of regions) {
    const el = dom.querySelector(sel);
    if (el) tagRegion(el, scope, 'global', globalDone ? {} : counters);
  }
  // reset: header/footer counters only matter on the first page; later pages repeat identical keys
  const main = dom.querySelector('main');
  const after1 = main && main.querySelector('#after-book');
  if (main && !isDashboard) {
    if (after1) tagRegion(after1.parentNode === main ? { childNodes: [after1] } : after1.parentNode, 'global.after', 'global', globalDone ? {} : counters);
    // page body = main minus the shared "after-book" block
    const pc = {};
    const visitMain = (node) => {
      for (const child of node.childNodes) {
        if (child.nodeType !== 1) continue;
        if (child.getAttribute('id') === 'after-book') continue;
        tagRegion({ childNodes: [child] }, slug, slug, pc);
      }
    };
    visitMain(main);
    content.pages.push({ id: slug, name: PAGE_NAMES[slug] || slug });
  }
  if (!isDashboard) globalDone = true;
  html = dom.toString();

  const out = slug === 'home' ? 'home.html' : isDashboard ? 'index.html' : ['privacy-policy', 'terms', 'refund-cancellation'].includes(slug) ? `${slug}.html` : `pages/${slug}/index.html`;
  fs.mkdirSync(path.dirname(path.join(root, out)), { recursive: true });
  fs.writeFileSync(path.join(root, out), html + '\n');
  console.log('rendered', out);
}
// keep page order: global, home, then the rest A-Z
content.pages.sort((a, b) => (a.id === 'global' ? -1 : b.id === 'global' ? 1 : a.id === 'home' ? -1 : b.id === 'home' ? 1 : a.name.localeCompare(b.name)));
fs.writeFileSync(path.join(root, 'content.default.json'), JSON.stringify(content, null, 1));
console.log('content fields:', Object.keys(content.fields).length);
