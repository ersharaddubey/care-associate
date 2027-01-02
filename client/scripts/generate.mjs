import fs from 'node:fs';

// Generate a static page registry before Next.js builds. Runtime directory scans
// and template-string imports are unreliable in Vercel serverless bundles.
const pageDir = 'src/site/pages';
const pageFiles = fs.readdirSync(pageDir)
  .filter((file) => file.endsWith('.jsx') && file.slice(0, -4) !== 'dashboard')
  .sort();
const imports = [];
const components = [];
const records = [];
for (const [index, file] of pageFiles.entries()) {
  const slug = file.slice(0, -4);
  const source = fs.readFileSync(pageDir + '/' + file, 'utf8');
  const title = source.match(/data-v=\{"title:\s*([^"]+)"\}/);
  const description = source.match(/data-v=\{"description:\s*([^"]+)"\}/);
  if (!title || !description) throw new Error('Missing title/description metadata in ' + pageDir + '/' + file);
  const symbol = 'SitePage' + index;
  imports.push("import " + symbol + " from '../src/site/pages/" + file + "';");
  components.push('  ' + JSON.stringify(slug) + ': ' + symbol);
  if (slug !== '404') records.push({ slug, title: title[1].trim(), description: description[1].trim() });
}
fs.mkdirSync('lib', { recursive: true });
fs.writeFileSync('lib/site-pages.generated.js', [
  ...imports,
  '',
  'export const pageComponents = {',
  components.join(',\n'),
  '};',
  'export const pageRecords = ' + JSON.stringify(records) + ';',
  '',
].join('\n'));

await import('../tools/generate-cms-content.mjs');

fs.rmSync('public', { recursive: true, force: true });
fs.mkdirSync('public/.well-known', { recursive: true });
for (const file of ['icon.svg', 'favicon.svg', 'logo-icon.png', 'og-image.png', 'robots.txt', 'sitemap.xml', 'global.css']) {
  fs.copyFileSync(file, 'public/' + file);
}
fs.cpSync('assets', 'public/assets', { recursive: true });
fs.copyFileSync('.well-known/assetlinks.json', 'public/.well-known/assetlinks.json');
fs.copyFileSync('content.default.json', 'public/content.json');
