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
const publicPages = ['index.html','about/index.html','community-support/index.html','contact/index.html','faq/index.html','for-associates/index.html','foundation/index.html','how-it-works/index.html','safety/index.html','services/index.html','donate/index.html','rewards/index.html','referrals/index.html','terms.html','privacy-policy.html','refund-cancellation.html'].map(read).join('\n');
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
  ['every generated public page has the shared public-site theme scope', ['index.html','about/index.html','community-support/index.html','contact/index.html','faq/index.html','for-associates/index.html','foundation/index.html','how-it-works/index.html','safety/index.html','services/index.html','donate/index.html','rewards/index.html','referrals/index.html','terms.html','privacy-policy.html','refund-cancellation.html'].every((p) => /<body\\b[^>]*\\bclass=[\"'][^\"']*\\bpublic-site\\b/.test(read(p)))],
  ['dashboard and admin stay outside the public-site theme scope', !/<body\\b[^>]*\\bclass=[\"'][^\"']*\\bpublic-site\\b/.test(read('dashboard/index.html')) && !/<body\\b[^>]*\\bclass=[\"'][^\"']*\\bpublic-site\\b/.test(read('admin/index.html'))],
  ['canonical public theme variables are declared', ['--clay-bg','--clay-surface','--clay-ink','--clay-muted','--clay-blue','--clay-teal'].every((v) => new RegExp(v.replace(/[.*+?^${}()|[\\]\\\\]/g, '\\\\  ['all public pages use the shared stylesheet only', (home.match(/rel="stylesheet"/g) || []).length === 1 && home.includes('href="/global.css"')],
') + '\\\\s*:').test(css))],
  ['no deleted homepage stylesheet is referenced', !home.includes('homepage-glass.css')],
  ['homepage slider uses full viewport width', css.includes('body.public-site .slider{') && css.includes('width:100vw;') && css.includes('margin-left:calc(50% - 50vw)')],
  ['homepage slider dots remain circular', css.includes('body.public-site .slider-dots button') && css.includes('border-radius:50%') && css.includes('width:10px')],
  ['dashboard and admin share the canonical Clay color system', css.includes('SINGLE CANONICAL CLAYMORPHISM THEME') && css.includes('--clay-ink:#17324a') && css.includes('body :is(.sidebar,.app-sidebar,.portal-sidebar,.workspace-sidebar)') && css.includes('body table{')],
  ['all public pages contain no legacy section variants', !/(class="section (?:tint|white)|class="band"|community-hero|contact-hero|legal-hero|legal-section|contact-hub|bandrow)/.test(publicPages)],
  ['canonical CSS contains no obsolete theme selectors', !/(\.section \+ \.section:not\(\.white\):not\(\.tint\)|\.band\b|contact-hero|legal-hero|legal-section|contact-hub|homepage-glass|Y2K|Medical Glass|glass-theme)/i.test(css)],
  ['all public pages load the one canonical stylesheet without inline styles', (publicPages.match(/rel="stylesheet"/g)||[]).length === 16 && !/\sstyle\s*=/.test(publicPages)],
  ['canonical stylesheet contains no old theme references', !/(homepage-glass|Y2K|Medical Glass|glass-theme)/i.test(css)],
  ['homepage keeps the booking steps section', home.includes('id="after-book"') && home.includes('What happens after you book')],
  ['dashboard does not receive the public booking steps section', !read('dashboard/index.html').includes('id="after-book"') && !read('dashboard/index.html').includes('What happens after you book')],
  ['dashboard bundle has no repeated public feature showcase', (() => { const dir = path.join(root, 'dashboard/assets'); const js = fs.readdirSync(dir).filter(x => x.endsWith('.js')).map(x => fs.readFileSync(path.join(dir, x), 'utf8')).join('\\n'); return !js.includes('Explore every Care Associate feature') && !js.includes('Hospital visits are hard. Getting help should be simple.'); })()]
];
for (const [label, ok] of checks) {
  console.log((ok ? 'PASS ' : 'FAIL ') + label);
  if (!ok) process.exitCode = 1;
}
if (!process.exitCode) console.log('Build audit passed: shared pages, ambulance copy, navigation and homepage checks are consistent.');
