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
assert.match(globalStyles, /\.sitehead--redesigned \.topnav\s*\{[^}]*display:flex/s, 'Desktop navigation must remain inline');
assert.match(globalStyles, /\.sitehead--redesigned \.topnav\s*\{[^}]*position:fixed/s, 'Mobile navigation must use a fixed drawer');
assert.match(globalStyles, /\.sitehead--redesigned \.topnav\.open/, 'Mobile drawer must expose an open state');
assert.match(globalStyles, /\.navtoggle\s*\{[^}]*display:none/s, 'Drawer toggle must be hidden on desktop');
assert.match(globalStyles, /body\[data-public-shell="true"\]\.nav-open/, 'Open drawer must lock page scrolling');
const publicHeader = fs.readFileSync(path.join(root, 'src/site/partials/header.jsx'), 'utf8');
assert.match(publicHeader, /className="navtoggle"[^>]*aria-controls="primary-nav"/, 'Drawer toggle must control the navigation panel');
assert.match(publicHeader, /id="primary-nav"/, 'Navigation panel must have a stable id');
assert.match(publicHeader, /className="sm-close"/, 'Navigation drawer must have a close control');
assert.doesNotMatch(globalStyles, /mobile-menu/, 'Dropdown navigation CSS must be removed');
assert.match(fs.readFileSync(path.join(root, 'app/(app)/layout.jsx'), 'utf8'), /import ['"]\.\.\/\.\.\/global\.css['"]/, 'Workspace layout must load the single global stylesheet');
assert.doesNotMatch(fs.readFileSync(path.join(root, 'components/Workspace.jsx'), 'utf8'), /\.css['"]/, 'Workspace components must not import separate stylesheets');
for (const selector of ['.ca-workspace', '.ca-sidebar', '.ca-main', '.ca-grid', '.ca-form', '.ca-auth-card', '.sitehead', '.sitefoot']) {
  assert.ok(globalStyles.includes(selector), 'Missing consolidated global CSS selector: ' + selector);
}
for (const file of ['tailwind.src.css','site-design.css','footer-design.css','polish.css','glass.css','clean.css','src/admin-sidebar-match.css','src/workspace.css','components/workspace.css','responsive-navigation.css','responsive-layout.css']) {
  assert.equal(fs.existsSync(path.join(root, file)), false, 'Stylesheet should be consolidated into global.css: ' + file);
}
assert.match(fs.readFileSync(path.join(root, 'components/Workspace.jsx'), 'utf8'), /params\.get\(['"]role['"]\)\s*===\s*['"]helper['"]/, 'Associate registration query parameter must select the helper role');

const header = fs.readFileSync(path.join(root, 'src/site/partials/header.jsx'), 'utf8');
assert.doesNotMatch(header, /<details|mobile-menu/, 'Public navigation must not use a dropdown menu');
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
const workspaceLayout = fs.readFileSync(path.join(root, 'app/(app)/layout.jsx'), 'utf8');
assert.match(workspaceLayout, /import ['"]\.\.\/\.\.\/global\.css['"]/, 'Workspace layout must use the one global CSS entrypoint');
assert.deepEqual(workspaceLayout.split('\n').filter((line) => /^import .*\.css['"]/.test(line)), ["import '../../global.css';"], 'Workspace layout must import only global.css');
assert.match(globalStyles, /@import\s+["']tailwindcss["']/, 'Single global stylesheet must include Tailwind CSS');
assert.match(globalStyles, /@import\s+["']tailwindcss["']\s+source\(["']\.["']\)/, 'Tailwind must scan the complete web project');

const consistentStyles = globalStyles; // Validate the complete stylesheet.
assert.ok(consistentStyles.includes('--ca-font-family:'), 'Global font family token must be defined');
assert.ok(consistentStyles.includes('body *::before') && consistentStyles.includes('font-family: var(--ca-font-family) !important;'), 'All website and workspace elements must inherit the same font family');
assert.ok(consistentStyles.includes('main :is(h1, h2, h3, h4, h5, h6, p, li, label)') && consistentStyles.includes('text-align: left;'), 'Main content typography must use left alignment');
assert.match(consistentStyles, /--ca-space-section:/, 'Global section spacing token must be defined');

const unifiedDesign = globalStyles; // Validate design tokens across the complete stylesheet.
assert.ok(unifiedDesign.includes('--ca-font-family: "Manrope"'), 'Website design system must use the approved single Manrope typeface');
assert.ok(unifiedDesign.includes('--ca-space-8: 48px') && unifiedDesign.includes('--ca-space-900') === false, 'Website design system must define the spacing scale');
assert.ok(unifiedDesign.includes('prefers-reduced-motion: reduce'), 'Website design system must respect reduced motion');
const homepage = fs.readFileSync(path.join(root, 'src/site/pages/home.jsx'), 'utf8');
assert.ok(homepage.includes('data-word-reveal') && homepage.includes('data-reveal-word'), 'Homepage must include the accessible tagline reveal section');
const siteBehaviour = fs.readFileSync(path.join(root, 'lib/site-behaviour.js'), 'utf8');
assert.ok(siteBehaviour.includes('IntersectionObserver') && siteBehaviour.includes('is-visible'), 'Tagline words must reveal with IntersectionObserver');

const nextConfig = fs.readFileSync(path.join(root, 'next.config.mjs'), 'utf8');
assert.doesNotMatch(nextConfig, /VITE_API_URL/, 'Next.js web config must not retain Vite environment compatibility');
const readme = fs.readFileSync(path.join(root, '..', 'README.md'), 'utf8');
assert.match(readme, /native Next\.js App Router pages/i);
assert.doesNotMatch(readme, /web\/tools\/render-pages\.mjs/);
console.log('Next.js migration structure and public page metadata checks passed (' + pages.length + ' JSX page files).');
