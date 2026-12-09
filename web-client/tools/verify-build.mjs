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
  'admin/index.html',
  'robots.txt',
  'sitemap.xml',
  'og-image.png'
];
const fail = (message) => { console.error('Build audit failed:', message); process.exitCode = 1; };
for (const file of required) {
  if (!fs.existsSync(path.join(root, file))) fail('Missing output file: ' + file);
}
if (process.exitCode) process.exit();

const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const home = read('index.html');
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
  ['business structured data present', home.includes('"@type":"LocalBusiness"')],
  ['homepage promotional slider is present', home.includes('data-slider="home"') && home.includes('slider-dots')],
  ['public sliders use data-image without inline CSS', (() => { const pages = required.filter((p) => !p.startsWith('dashboard/') && !p.startsWith('admin/') && !p.endsWith('.html') || ['index.html','services/index.html','safety/index.html','faq/index.html','contact/index.html','donate/index.html','rewards/index.html','referrals/index.html','how-it-works/index.html','features/index.html'].includes(p)); const html = pages.filter((p) => fs.existsSync(path.join(root, p))).map(read).join('\\n'); return /class="slide[^\"]*" data-image="/.test(html) && !/class="slide[^\"]*" style=/.test(html); })()],
  ['homepage keeps the booking steps section', home.includes('id="after-book"') && home.includes('What happens after you book')],
  ['dashboard does not receive the public booking steps section', !read('dashboard/index.html').includes('id="after-book"') && !read('dashboard/index.html').includes('What happens after you book')],
  ['dashboard bundle has no repeated public feature showcase', (() => { const dir = path.join(root, 'dashboard/assets'); const js = fs.readdirSync(dir).filter(x => x.endsWith('.js')).map(x => fs.readFileSync(path.join(dir, x), 'utf8')).join('\\n'); return !js.includes('Explore every Care Associate feature') && !js.includes('Hospital visits are hard. Getting help should be simple.'); })()]
];
for (const [label, ok] of checks) {
  console.log((ok ? 'PASS ' : 'FAIL ') + label);
  if (!ok) process.exitCode = 1;
}

// ---- SEO checks: robots, sitemap, canonical, social image, structured data ----
const sitemap = read('sitemap.xml');
const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const ldOf = (html) => { const m = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/); try { return m ? JSON.parse(m[1]) : null; } catch { return null; } };
const publicPages = ['index.html', 'services/index.html', 'safety/index.html', 'faq/index.html', 'contact/index.html', 'donate/index.html', 'rewards/index.html', 'referrals/index.html', 'how-it-works/index.html', 'features/index.html', 'terms.html', 'privacy-policy.html', 'refund-cancellation.html'];
const seoChecks = [
  ['robots.txt points to the sitemap and blocks dashboard/admin', /Sitemap: https?:\/\/\S+\/sitemap\.xml/.test(read('robots.txt')) && /Disallow: \/admin\//.test(read('robots.txt')) && /Disallow: \/dashboard\//.test(read('robots.txt'))],
  ['sitemap lists the homepage and no dashboard/admin URLs', sitemapUrls.some((u) => /^https?:\/\/[^/]+\/$/.test(u)) && !sitemapUrls.some((u) => /\/(dashboard|admin)\//.test(u))],
  ['every sitemap URL exists in the build', sitemapUrls.every((u) => { const p = new URL(u).pathname; const f = p.endsWith('/') ? p + 'index.html' : p; return fs.existsSync(path.join(root, f.replace(/^\//, ''))); })],
  ['public pages have canonical, og:image and valid LocalBusiness data', publicPages.every((f) => { const h = read(f); const ld = ldOf(h); return /<link rel="canonical" href="https?:\/\/[^"]+">/.test(h) && /<meta property="og:image" content="https?:\/\/[^"]+">/.test(h) && ld && ld['@graph'].some((n) => n['@type'] === 'LocalBusiness'); })],
  ['homepage and services page carry Service data', ['index.html', 'services/index.html'].every((f) => ldOf(read(f))['@graph'].some((n) => n['@type'] === 'Service'))],
  ['no invented ratings in structured data', !publicPages.some((f) => /aggregateRating|"Review"/.test(read(f)))],
  ['dashboard is noindex and has no canonical', /name="robots" content="noindex/.test(read('dashboard/index.html')) && !/rel="canonical"/.test(read('dashboard/index.html'))],
  ['proof section ships hidden until real data loads', /id="proof"[^>]*hidden/.test(home)]
];
for (const [label, ok] of seoChecks) {
  console.log((ok ? 'PASS ' : 'FAIL ') + label);
  if (!ok) process.exitCode = 1;
}
const companyFilled = /class="footer-company"/.test(home);
console.log(companyFilled ? 'INFO footer shows company details' : 'WARN footer company name/address/registration are empty: fill web-client/site.config.json');
if (!process.exitCode) console.log('Build audit passed: shared pages, ambulance copy, navigation and homepage checks are consistent.');
