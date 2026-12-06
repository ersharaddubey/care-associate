#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(process.cwd(), '..', 'dist');
const required = [
  'index.html',
  'services/index.html',
  'safety/index.html',
  'faq/index.html',
  'contact/index.html',
  'donate/index.html',
  'rewards/index.html',
  'referrals/index.html',
  'how-it-works/index.html',
  'terms.html',
  'privacy-policy.html',
  'refund-cancellation.html',
  'features/index.html',
  'dashboard/index.html',
  'admin/index.html'
];
const fail = (message) => { console.error('Build audit failed:', message); process.exitCode = 1; };
for (const file of required) {
  if (!fs.existsSync(path.join(root, file))) fail('Missing output file: ' + file);
}
if (process.exitCode) process.exit();

const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const home = read('index.html');
const css = read('global.css');
const services = read('services/index.html');
const safety = read('safety/index.html');
const faq = read('faq/index.html');
const contact = read('contact/index.html');
const terms = read('terms.html');
const features = read('features/index.html');
const checks = [
  ['shared header and footer on homepage', home.includes('class="sitehead"') && home.includes('class="sitefoot"')],
  ['shared header and footer on refund policy', read('refund-cancellation.html').includes('class="sitehead"') && read('refund-cancellation.html').includes('class="sitefoot"')],
  ['no public Hindi language toggle', !/languageToggle|language-toggle/.test(home)],
  ['homepage hero has one primary booking CTA', (() => { const hero = home.slice(home.indexOf('<section class="hero home">'), home.indexOf('<div class="truststrip">')); return (hero.match(/class="btn" href="\/dashboard\/\?auth=login&amp;next=book"/g) || []).length === 1; })()],
  ['homepage has quick FAQs', home.includes('id="home-faq"')],
  ['homepage describes ambulance service', /Ambulance service/.test(home) && home.includes('+91 89220 96699')],
  ['services page explains ambulance availability', services.includes('confirm vehicle availability')],
  ['safety page explains ambulance availability', safety.includes('confirm availability')],
  ['FAQ includes ambulance guidance', faq.includes('Can I request an ambulance?')],
  ['contact page offers ambulance phone support', contact.includes('Phone &amp; ambulance service')],
  ['separate Donate, Rewards and Referrals pages exist', ['donate/index.html','rewards/index.html','referrals/index.html'].every((p)=>fs.existsSync(path.join(root,p)))],
  ['terms explain ambulance arrangement', terms.includes('helps arrange ambulance service')],
  ['public feature directory hides internal Admin wording', !/\bAdmin\b/.test(features)],
  ['organization structured data present', home.includes('"@type":"Organization"')],
  ['homepage promotional slider is present', home.includes('data-slider="home"') && home.includes('slider-dots')],
  ['no inline CSS on generated homepage or service slider', !home.includes(' style=') && !services.includes(' style=')],
  ['all public pages use the shared stylesheet only', (home.match(/rel="stylesheet"/g) || []).length === 1 && home.includes('href="/global.css"')],
  ['no deleted homepage stylesheet is referenced', !home.includes('homepage-glass.css')],
  ['homepage slider uses full viewport width', css.includes('#main > section[data-slider="home"]') && css.includes('width:100vw!important')],
  ['homepage slider dots remain circular', css.includes('slider-dots button[aria-current="true"]') && css.includes('border-radius:50%!important') && css.includes('width:10px!important')],
  ['dashboard and admin have isolated readable color system', css.includes('DASHBOARD + ADMIN COLOR ISOLATION') && css.includes(':where(.appshell,.adminshell)') && css.includes('.appshell.admin-workspace .page-head') && css.includes('.appshell.admin-workspace .page-head h1') && css.includes('background:#fff!important')],
  ['homepage keeps the booking steps section', home.includes('id="after-book"') && home.includes('What happens after you book')],
  ['dashboard does not receive the public booking steps section', !read('dashboard/index.html').includes('id="after-book"') && !read('dashboard/index.html').includes('What happens after you book')],
  ['dashboard bundle has no repeated public feature showcase', (() => { const dir = path.join(root, 'dashboard/assets'); const js = fs.readdirSync(dir).filter(x => x.endsWith('.js')).map(x => fs.readFileSync(path.join(dir, x), 'utf8')).join('\\n'); return !js.includes('Explore every Care Associate feature') && !js.includes('Hospital visits are hard. Getting help should be simple.'); })()]
];
for (const [label, ok] of checks) {
  console.log((ok ? 'PASS ' : 'FAIL ') + label);
  if (!ok) process.exitCode = 1;
}
if (!process.exitCode) console.log('Build audit passed: shared pages, ambulance copy, navigation and homepage checks are consistent.');
