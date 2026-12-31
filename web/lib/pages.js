import fs from 'node:fs';
import path from 'node:path';
import config from '../site.config.json';

const sourceDir = path.join(process.cwd(), 'src/site/pages');
const files = fs.readdirSync(sourceDir).filter((name) => name.endsWith('.jsx')).sort();
const records = files.map((file) => {
  const slug = file.slice(0, -4);
  const source = fs.readFileSync(path.join(sourceDir, file), 'utf8');
  const title = source.match(/data-v=\{"title:\s*([^"]+)"\}/);
  const description = source.match(/data-v=\{"description:\s*([^"]+)"\}/);
  if (!title || !description) throw new Error(`Missing title/description metadata in src/site/pages/${file}`);
  return { slug, title: title[1].trim(), description: description[1].trim() };
});
const bySlug = new Map(records.map((page) => [page.slug, page]));
const legal = new Set(['privacy-policy', 'terms', 'refund-cancellation']);

export const siteSlugs = () => records
  .map(({ slug }) => slug === 'home' ? '' : legal.has(slug) ? slug + '.html' : slug)
  .filter((slug) => slug && slug !== '404' && slug !== 'dashboard')
  .concat('');
export const getPage = (slug) => {
  const normalized = (slug || 'home').replace(/\.html$/, '');
  const record = bySlug.get(normalized);
  if (!record || normalized === '404' || normalized === 'dashboard') return null;
  const canonicalPath = legal.has(normalized) ? `/${normalized}.html` : normalized === 'home' ? '/' : `/${normalized}/`;
  return { ...record, canonical: new URL(canonicalPath, config.siteUrl).toString(), noindex: false, verification: config.googleSiteVerification || null };
};
export const metadataFor = (page) => ({
  title: page.title,
  description: page.description,
  alternates: { canonical: page.canonical },
  ...(page.verification ? { verification: { google: page.verification } } : {}),
  openGraph: { type: 'website', siteName: config.brandName, title: page.title, description: page.description, locale: 'en_IN', url: page.canonical, images: [new URL(config.ogImage, config.siteUrl).toString()] },
  icons: { icon: '/favicon.svg' },
});
