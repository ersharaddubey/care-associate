import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const required = [
  'app/(site)/layout.jsx',
  'app/(site)/[[...slug]]/page.jsx',
  'app/(app)/layout.jsx',
  'app/(app)/dashboard/[[...path]]/page.jsx',
  'app/(app)/admin/[[...path]]/page.jsx',
  'components/Page.jsx',
  'components/Workspace.jsx',
  'components/WorkspaceParity.jsx',
  'components/Dashboard.jsx',
  'components/Kyc.jsx',
  'components/Referrals.jsx',
  'components/FeaturePages.jsx',
  'components/CmsPage.jsx',
  'scripts/generate.mjs',
  'tools/generate-cms-content.mjs',
  'global.css',
];
for (const file of required) assert.ok(fs.existsSync(path.join(root, file)), 'Missing Next.js migration file: ' + file);

for (const file of [
  'tools/render-pages.mjs',
  'tools/jsx-templates.mjs',
  'templates/layout.html',
  'src/main.jsx',
  'src/services.js',
  'src/polish.css',
  'src/dashboard.css',
  'src/design-system.css',
  'theme-polish.css',
  'menu.css',
  'service.css',
]) {
  assert.equal(fs.existsSync(path.join(root, file)), false, 'Legacy or unused file remains: ' + file);
}

const generator = fs.readFileSync(path.join(root, 'scripts/generate.mjs'), 'utf8');
for (const file of ['theme-polish.css', 'menu.css', 'service.css']) {
  assert.doesNotMatch(generator, new RegExp(file.replace('.', '\\.')), 'Unused stylesheet must not be copied: ' + file);
}

const pageDir = path.join(root, 'src/site/pages');
const pages = fs.readdirSync(pageDir).filter((file) => file.endsWith('.jsx'));
assert.ok(pages.length >= 30, 'Expected all public JSX page components to remain available');
for (const file of pages) {
  const source = fs.readFileSync(path.join(pageDir, file), 'utf8');
  assert.match(source, /data-v=\{"title:\s*[^"]+"\}/, file + ' is missing its title metadata');
  assert.match(source, /data-v=\{"description:\s*[^"]+"\}/, file + ' is missing its description metadata');
}

// Guard static internal links in public JSX pages and shared navigation against route drift.
const publicSlugs = new Set(pages.map((file) => file.slice(0, -4)).filter((slug) => slug !== '404'));
const linkSources = [
  ...pages.map((file) => path.join(pageDir, file)),
  path.join(root, 'src/site/partials/header.jsx'),
  path.join(root, 'src/site/partials/footer.jsx'),
];
const ignoredRoutePrefixes = ['/dashboard', '/admin', '/api'];
const assetPath = /\.(?:avif|css|gif|ico|jpe?g|js|json|pdf|png|svg|webp|woff2?)$/i;
for (const sourcePath of linkSources) {
  const source = fs.readFileSync(sourcePath, 'utf8');
  const hrefPattern = /\bhref\s*=\s*(?:["'](\/[^"'?#]*)["']|\{["'](\/[^"'?#]*)["']\})/g;
  for (const match of source.matchAll(hrefPattern)) {
    const href = match[1] || match[2];
    if (href === '/' || assetPath.test(href) || ignoredRoutePrefixes.some((prefix) => href === prefix || href.startsWith(prefix + '/'))) continue;
    const slug = href.replace(/^\//, '').replace(/\/$/, '').replace(/\.html$/, '');
    assert.ok(publicSlugs.has(slug), 'Broken internal public link in ' + path.relative(root, sourcePath) + ': ' + href);
  }
}

const globalStyles = fs.readFileSync(path.join(root, 'global.css'), 'utf8');
const publicShell = fs.readFileSync(path.join(root, 'components/Shell.jsx'), 'utf8');
assert.match(publicShell, /<Header \/>/, 'Every public route must render the shared header');
assert.match(publicShell, /<Footer \/>/, 'Every public route must render the shared footer');
assert.match(publicShell, /data-public-shell="true"/, 'Public shell must identify its document for visibility guards');
assert.match(globalStyles, /data-public-shell="true".*sitehead--redesigned/s, 'Public header visibility guard must be present');
assert.match(globalStyles, /data-public-shell="true".*sitefoot/s, 'Public footer visibility guard must be present');
assert.match(globalStyles, /\.sitehead--redesigned \.topnav[\s\S]*display:flex/, 'Redesigned navigation must have one authoritative desktop layout rule');

assert.match(fs.readFileSync(path.join(root, 'components/Shell.jsx'), 'utf8'), /import ['"]\.\.\/global\.css['"]/, 'Public shell must load the single global stylesheet');
assert.match(globalStyles, /\.sitefoot > \.wrap/, 'Public footer must use a constrained responsive inner wrapper');
assert.match(globalStyles, /@media \(max-width:620px\)/, 'Footer must use a single-column phone layout');
assert.match(globalStyles, /grid-template-columns:repeat\(3,minmax\(0,1fr\)\)/, 'Footer must use minmax-safe desktop columns');
assert.match(globalStyles, /@media \(max-width:1180px\)/, 'Responsive navigation must define tablet layout rules');
assert.doesNotMatch(globalStyles, /navlinks|topnav-services|nav-more|\.menu\b/, 'Obsolete dropdown and legacy navigation selectors must be removed');
assert.match(globalStyles, /\.sitehead--redesigned \.topnav\s*\{[^}]*display:grid/s, 'Responsive navigation must keep all links visible in a grid');
assert.match(globalStyles, /grid-template-columns:repeat\(5,minmax\(0,1fr\)\)/, 'Tablet navigation must use a five-column grid');
assert.match(globalStyles, /grid-template-columns:repeat\(2,minmax\(0,1fr\)\)/, 'Mobile navigation must use a two-column grid');
assert.doesNotMatch(globalStyles, /mobile-menu/, 'Dropdown navigation CSS must be removed');
const rootLayout = fs.readFileSync(path.join(root, 'app/layout.jsx'), 'utf8');
assert.match(rootLayout, /from ['"]\.\.\/components\/Shell['"]/, 'Root layout must import the shared document shell');
assert.match(rootLayout, /<Shell\b[\s\S]*\{children\}[\s\S]*<\/Shell>/, 'Root layout must wrap all routes in the shared document shell');
assert.match(rootLayout, /export \{ viewport \}/, 'Root layout must preserve the shared viewport export');
assert.doesNotMatch(fs.readFileSync(path.join(root, 'app/(app)/layout.jsx'), 'utf8'), /\.css['"]/, 'Nested workspace layout must not load a duplicate global stylesheet');
assert.doesNotMatch(fs.readFileSync(path.join(root, 'components/Workspace.jsx'), 'utf8'), /\.css['"]/, 'Workspace components must not import separate stylesheets');
for (const selector of ['.ca-workspace', '.ca-sidebar', '.ca-main', '.ca-grid', '.ca-form', '.ca-auth-card', '.sitehead', '.sitefoot']) {
  assert.ok(globalStyles.includes(selector), 'Missing consolidated global CSS selector: ' + selector);
}
for (const file of ['tailwind.src.css','site-design.css','footer-design.css','polish.css','glass.css','clean.css','src/admin-sidebar-match.css','src/workspace.css','components/workspace.css','responsive-navigation.css','responsive-layout.css']) {
  assert.equal(fs.existsSync(path.join(root, file)), false, 'Stylesheet should be consolidated into global.css: ' + file);
}
assert.match(fs.readFileSync(path.join(root, 'components/Workspace.jsx'), 'utf8'), /params\.get\(['"]role['"]\)\s*===\s*['"]helper['"]/, 'Associate registration query parameter must select the helper role');

const header = fs.readFileSync(path.join(root, 'src/site/partials/header.jsx'), 'utf8');
assert.match(header, /<details className="mobile-nav">/, 'Compact navigation must use a native disclosure control');
assert.match(header, /<summary aria-label="Open main navigation">/, 'Mobile navigation disclosure needs an accessible name');
assert.match(header, /<nav className="mobile-nav-panel" aria-label="Mobile navigation">/, 'Mobile navigation needs a labelled navigation landmark');
assert.match(globalStyles, /\.mobile-nav-panel\s*\{[\s\S]*?position:\s*absolute/s, 'Mobile navigation panel must be positioned within the header');
for (const href of ['/', '/services/', '/hospital-network/', '/how-it-works/', '/safety/', '/jobs/', '/refer-and-earn/', '/faq/', '/contact/', '/dashboard/?auth=login']) {
  assert.ok(header.includes('href="' + href + '"'), 'Public navigation must retain link: ' + href);
}

const route = fs.readFileSync(path.join(root, 'app/(site)/[[...slug]]/page.jsx'), 'utf8');
assert.match(route, /main=\{await nativeMain\(slug\)\}/, 'Public routes must render native JSX');
assert.doesNotMatch(route, /page\.native/, 'Legacy generated-page bridge must not be required');
const pageRegistry = fs.readFileSync(path.join(root, 'lib/pages.js'), 'utf8');
assert.ok(pageRegistry.includes("slug + '.html'"), 'Legal .html URLs must remain statically generated');

const shell = fs.readFileSync(path.join(root, 'components/Shell.jsx'), 'utf8');
assert.match(shell, /import ['"]\.\.\/global\.css['"]/, 'Public shell must use the one global CSS entrypoint');
assert.deepEqual(shell.split('\n').filter((line) => /^import .*\.css['"]/.test(line)), ["import '../global.css';"], 'Public shell must load only global.css');
assert.doesNotMatch(shell, /href=\{\`\/\$\{n\}\.css\`\}/, 'Public shell must not reference missing static CSS files');
const rootLayout = fs.readFileSync(path.join(root, 'app/layout.jsx'), 'utf8');
assert.match(rootLayout, /export \{ default, viewport \} from ['"]\.\.\/components\/Shell['"]/, 'Root layout must use the shared Shell as the single global CSS entrypoint');
assert.match(globalStyles, /@import\s+["']tailwindcss["']/, 'Single global stylesheet must include Tailwind CSS');
assert.match(globalStyles, /@import\s+["']tailwindcss["']\s+source\(["']\.["']\)/, 'Tailwind must scan the complete web project');

const consistentStyles = globalStyles; // Validate the complete stylesheet.
assert.ok(consistentStyles.includes('--ca-font-family:'), 'Global font family token must be defined');
assert.ok(consistentStyles.includes('body *::before') && consistentStyles.includes('font-family: var(--ca-font-family) !important;'), 'All website and workspace elements must inherit the same font family');
assert.ok(consistentStyles.includes('main :is(h1, h2, h3, h4, h5, h6, p, li, label)') && consistentStyles.includes('text-align: left;'), 'Main content typography must use left alignment');
assert.match(consistentStyles, /--ca-space-section:/, 'Global section spacing token must be defined');

const unifiedDesign = globalStyles; // Validate design tokens across the complete stylesheet.
assert.ok(unifiedDesign.includes('--ca-font-family: "Inter"'), 'Website body typography must use Inter');
assert.ok(unifiedDesign.includes('--font-head: "Instrument Serif"'), 'Website headings must use Instrument Serif');
assert.ok(unifiedDesign.includes('--ca-space-8: 48px') && unifiedDesign.includes('--ca-space-900') === false, 'Website design system must define the spacing scale');
assert.ok(unifiedDesign.includes('prefers-reduced-motion: reduce'), 'Website design system must respect reduced motion');
const homepage = fs.readFileSync(path.join(root, 'src/site/pages/home.jsx'), 'utf8');
assert.ok(homepage.includes('data-word-reveal') && homepage.includes('data-reveal-word'), 'Homepage must include the accessible tagline reveal section');
const siteBehaviour = fs.readFileSync(path.join(root, 'lib/site-behaviour.js'), 'utf8');
const motionLayer = fs.readFileSync(path.join(root, 'components/MotionLayer.jsx'), 'utf8');
assert.ok(motionLayer.includes('useGSAP('), 'Public page reveals must use the shared GSAP hook');
assert.match(motionLayer, /ScrollTrigger/, 'Public page reveals must use GSAP ScrollTrigger');
assert.doesNotMatch(siteBehaviour, /IntersectionObserver/, 'Legacy observer-based page reveals must stay removed');

const nextConfig = fs.readFileSync(path.join(root, 'next.config.mjs'), 'utf8');
assert.doesNotMatch(nextConfig, /VITE_API_URL/, 'Next.js web config must not retain Vite environment compatibility');
const readme = fs.readFileSync(path.join(root, '..', 'README.md'), 'utf8');
assert.match(readme, /native Next\.js App Router pages/i);
assert.doesNotMatch(readme, /web\/tools\/render-pages\.mjs/);
console.log('Next.js migration structure and public page metadata checks passed (' + pages.length + ' JSX page files).');
