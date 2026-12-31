#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(process.cwd(), 'dist');
const required = [
  'index.html',
  'safety/index.html',
  'faq/index.html',
  'contact/index.html',
  'grievance/index.html',
  '404.html',
  'how-it-works/index.html',
  'terms.html',
  'privacy-policy.html',
  'refund-cancellation.html',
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
const safety = read('safety/index.html');
const faq = read('faq/index.html');
const contact = read('contact/index.html');
const terms = read('terms.html');
const checks = [
  ['deferred pages are not published', ['donate','rewards','referrals','foundation','community-support','features','company'].every((d) => !fs.existsSync(path.join(root, d, 'index.html')))],
  ['homepage has the sticky ambulance button and request dialog', home.includes('ambulance-fab') && home.includes('id="emergency"')],
  ['homepage has no hero slider', !home.includes('data-slider')],
  ['shared header and footer on homepage', home.includes('class="sitehead"') && home.includes('class="sitefoot"')],
  ['shared header and footer on refund policy', read('refund-cancellation.html').includes('class="sitehead"') && read('refund-cancellation.html').includes('class="sitefoot"')],
  ['no public Hindi language toggle', !/languageToggle|language-toggle/.test(home)],
  ['homepage hero has only Book and Call', (() => { const at = home.indexOf('<section class="hero home">'); const hero = home.slice(at, home.indexOf('</section>', at)); return (hero.match(/class="btn[^"]*"/g) || []).length === 2 && hero.includes('href="/dashboard/?next=book"'); })()],
  ['booking links do not force sign-in first', !/auth=login&(amp;)?next=book/.test(home)],
  ['homepage has quick FAQs', home.includes('id="home-faq"')],
  ['homepage describes ambulance service', /Ambulance service/.test(home) && home.includes('+91 89220 96699')],
  ['homepage explains ambulance availability', home.includes('confirm vehicle availability')],
  ['safety page explains ambulance availability', safety.includes('confirm availability')],
  ['FAQ includes ambulance guidance', faq.includes('Can I request an ambulance')],
  ['contact page offers ambulance phone support', contact.includes('Phone &amp; ambulance service')],
  ['terms explain ambulance arrangement', terms.includes('helps arrange ambulance service')],
  ['business structured data present', home.includes('"@type":"LocalBusiness"')],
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
const publicPages = ['index.html', 'safety/index.html', 'faq/index.html', 'contact/index.html', 'how-it-works/index.html', 'terms.html', 'privacy-policy.html', 'refund-cancellation.html'];
const seoChecks = [
  ['robots.txt points to the sitemap and blocks dashboard/admin', /Sitemap: https?:\/\/\S+\/sitemap\.xml/.test(read('robots.txt')) && /Disallow: \/admin\//.test(read('robots.txt')) && /Disallow: \/dashboard\//.test(read('robots.txt'))],
  ['sitemap lists the homepage and no dashboard/admin URLs', sitemapUrls.some((u) => /^https?:\/\/[^/]+\/$/.test(u)) && !sitemapUrls.some((u) => /\/(dashboard|admin)\//.test(u))],
  ['every sitemap URL exists in the build', sitemapUrls.every((u) => { const p = new URL(u).pathname; const f = p.endsWith('/') ? p + 'index.html' : p; return fs.existsSync(path.join(root, f.replace(/^\//, ''))); })],
  ['public pages have canonical, og:image and valid LocalBusiness data', publicPages.every((f) => { const h = read(f); const ld = ldOf(h); return /<link rel="canonical" href="https?:\/\/[^"]+">/.test(h) && /<meta property="og:image" content="https?:\/\/[^"]+">/.test(h) && ld && ld['@graph'].some((n) => n['@type'] === 'LocalBusiness'); })],
  ['homepage carries Service data', ['index.html'].every((f) => ldOf(read(f))['@graph'].some((n) => n['@type'] === 'Service'))],
  ['no invented ratings in structured data', !publicPages.some((f) => /aggregateRating|"Review"/.test(read(f)))],
  ['dashboard is noindex and has no canonical', /name="robots" content="noindex/.test(read('dashboard/index.html')) && !/rel="canonical"/.test(read('dashboard/index.html'))],
  ['proof section ships hidden until real data loads', /id="proof"[^>]*hidden/.test(home)]
];
for (const [label, ok] of seoChecks) {
  console.log((ok ? 'PASS ' : 'FAIL ') + label);
  if (!ok) process.exitCode = 1;
}
// ---- public route integrity: every generated page must be reachable and indexed ----
const routeDirs = fs.readdirSync(root, { withFileTypes: true })
  .filter((entry) => entry.isDirectory() && !['assets', 'dashboard', 'admin', '.well-known'].includes(entry.name))
  .filter((entry) => fs.existsSync(path.join(root, entry.name, 'index.html')))
  .map((entry) => entry.name);
const sitemapPaths = new Set(sitemapUrls.map((url) => new URL(url).pathname));
const routeChecks = [
  ['services directory is generated as a standalone public page', fs.existsSync(path.join(root, 'services/index.html'))],
  ['services directory is not redirected away by Vercel', !JSON.parse(fs.readFileSync(path.resolve(root, '../vercel.json'), 'utf8')).redirects.some((rule) => rule.source === '/services' || rule.source === '/services/:path*')],
  ['every generated public route appears in the sitemap', routeDirs.every((slug) => sitemapPaths.has('/' + slug + '/'))],
  ['services directory links only to existing local routes', (() => {
    const html = read('services/index.html');
    const links = [...html.matchAll(/href="(\/[^"#?]*)(?:[?#][^"]*)?"/g)].map((match) => match[1]);
    return links.every((href) => {
      const target = href === '/' ? 'index.html' : href.endsWith('/') ? href.slice(1) + 'index.html' : href.slice(1);
      return fs.existsSync(path.join(root, target));
    });
  })()],
  ['professional healthcare services remain callback-led', (() => {
    const html = read('services/index.html');
    const at = html.indexOf('id="professional-healthcare"');
    const section = at >= 0 ? html.slice(at, html.indexOf('</section>', at)) : '';
    return !!section && !/href="\/dashboard\/\?next=book/.test(section) && (section.match(/Request callback/g) || []).length >= 15;
  })()]
];
for (const [label, ok] of routeChecks) {
  console.log((ok ? 'PASS ' : 'FAIL ') + label);
  if (!ok) process.exitCode = 1;
}
const companyFilled = /class="footer-company"/.test(home);
console.log(companyFilled ? 'INFO footer shows company details' : 'WARN footer company name/address/registration are empty: fill client/site.config.json');
if (!process.exitCode) console.log('Build audit passed: shared pages, ambulance copy, navigation and homepage checks are consistent.');
