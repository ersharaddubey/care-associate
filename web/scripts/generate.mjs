/** Prebuild: page metadata + shell fragments for the Next.js App Router and static assets. */
import fs from 'node:fs';
import { execSync } from 'node:child_process';
import { parse } from 'node-html-parser';

execSync('npx tailwindcss -i tailwind.src.css -o tailwind.css --minify', { stdio: 'inherit' });
await import('../tools/render-pages.mjs');

const files = { '': 'home.html', 404: '404.html', dashboard: 'index.html' };
for (const d of fs.readdirSync('pages')) files[d] = `pages/${d}/index.html`;
for (const s of ['privacy-policy', 'terms', 'refund-cancellation']) files[`${s}.html`] = `${s}.html`;

const decode = (s) => s?.replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&amp;/g, '&');
const pages = {};
for (const [slug, file] of Object.entries(files)) {
  const dom = parse(fs.readFileSync(file, 'utf8'), { comment: true, blockTextElements: { script: true, style: true } });
  const attr = (s, a = 'content') => decode(dom.querySelector(s)?.getAttribute(a)) ?? null;
  const body = dom.querySelector('body');
  const jsonLd = dom.querySelector('script[type="application/ld+json"]')?.text ?? null;
  // Emergency UI and scripts are provided by dedicated Next.js components.
  body.querySelectorAll('.ambulance-fab, #emergency').forEach((n) => n.remove());
  body.querySelectorAll('script').forEach((s) => s.remove());

  // All public pages (including service and legal pages) now render their main content
  // from src/site/pages/*.jsx through lib/native-main.jsx. Dashboard remains on its
  // existing SPA path until its route-by-route migration is complete.
  const native = slug !== 'dashboard';
  let parts = [body.innerHTML];
  if (native) {
    const main = body.querySelector('main');
    if (!main) throw new Error(`${file}: missing <main> element`);
    main.set_content('<!--CA:main-->');
    parts = body.innerHTML.split(/<main id="main">\s*<!--CA:main-->\s*<\/main>/);
    if (parts.length !== 2) throw new Error(`${file}: could not split around <main>`);
  }
  pages[slug] = {
    title: decode(dom.querySelector('title').text),
    description: attr('meta[name="description"]'),
    canonical: attr('link[rel="canonical"]', 'href'),
    noindex: attr('meta[name="robots"]') !== null,
    verification: attr('meta[name="google-site-verification"]'),
    jsonLd,
    native, parts,
  };
}
fs.mkdirSync('generated', { recursive: true });
fs.writeFileSync('generated/pages.json', JSON.stringify(pages));

fs.rmSync('public', { recursive: true, force: true });
fs.mkdirSync('public/.well-known', { recursive: true });
for (const f of ['icon.svg', 'favicon.svg', 'logo-icon.png', 'og-image.png', 'robots.txt', 'sitemap.xml', 'global.css', 'theme-polish.css', 'menu.css', 'service.css', 'polish.css', 'footer-design.css', 'site-design.css', 'tailwind.css']) fs.copyFileSync(f, `public/${f}`);
fs.cpSync('assets', 'public/assets', { recursive: true });
fs.copyFileSync('.well-known/assetlinks.json', 'public/.well-known/assetlinks.json');
fs.copyFileSync('content.default.json', 'public/content.json');
for (const f of ['pages', 'home.html', '404.html', 'index.html', 'privacy-policy.html', 'terms.html', 'refund-cancellation.html']) fs.rmSync(f, { recursive: true, force: true });
