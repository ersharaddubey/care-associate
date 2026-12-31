import pages from '../generated/pages.json';

export const getPage = (slug) => pages[slug];
export const siteSlugs = () => Object.keys(pages).filter((s) => s !== 'dashboard' && s !== '404');
export const metadataFor = (p) => ({
  title: p.title,
  description: p.description,
  ...(p.canonical && { alternates: { canonical: p.canonical } }),
  ...(p.noindex && { robots: { index: false, follow: false } }),
  ...(p.verification && { verification: { google: p.verification } }),
  openGraph: { type: 'website', siteName: 'Care Associate', title: p.title, description: p.description, locale: 'en_IN', ...(p.canonical && { url: p.canonical, images: ['https://' + new URL(p.canonical).host + '/og-image.png'] }) },
  icons: { icon: '/favicon.svg' },
});
