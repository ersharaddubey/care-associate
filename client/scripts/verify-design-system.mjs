import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const css = fs.readFileSync(path.join(root, 'global.css'), 'utf8');
const shell = fs.readFileSync(path.join(root, 'components/Shell.jsx'), 'utf8');
const motion = fs.readFileSync(path.join(root, 'components/MotionLayer.jsx'), 'utf8');
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
const mobileTheme = fs.readFileSync(path.resolve(root, '../mobile-app/theme.js'), 'utf8');
const home = fs.readFileSync(path.join(root, 'src/site/pages/home.jsx'), 'utf8');
const layout = fs.readFileSync(path.join(root, 'app/layout.jsx'), 'utf8');
const mobileConfig = JSON.parse(fs.readFileSync(path.resolve(root, '../mobile-app/app.json'), 'utf8'));
const publicPages = fs.readdirSync(path.join(root, 'src/site/pages'))
  .filter((name) => name.endsWith('.jsx'))
  .map((name) => fs.readFileSync(path.join(root, 'src/site/pages', name), 'utf8'))
  .join('\n');
const publicPartials = fs.readdirSync(path.join(root, 'src/site/partials'))
  .filter((name) => name.endsWith('.jsx'))
  .map((name) => fs.readFileSync(path.join(root, 'src/site/partials', name), 'utf8'))
  .join('\n');

assert.match(css, /--font-head:\s*var\(--font-plus-jakarta/, 'Web headings must use Plus Jakarta Sans');
assert.match(css, /--ca-font-family:\s*var\(--font-inter/, 'Web body text must use Inter');
assert.match(layout, /Plus_Jakarta_Sans/, 'Plus Jakarta Sans must load through next/font/google in the root layout');
assert.match(layout, /Inter\(/, 'Inter must load through next/font/google in the root layout');
assert.match(css, /--bg-main:\s*#FFFFFF/i, 'White main background token is required');
assert.match(css, /--bg-section-alt:\s*#F4F5F4/i, 'Alternate section background token is required');
assert.match(css, /--text-heading:\s*#222B27/i, 'Heading text token is required');
assert.match(css, /--text-body:\s*#5C6661/i, 'Body text token is required');
assert.match(css, /--color-primary:\s*#4C685C/i, 'Shared sage Care Associate brand accent is required');
assert.match(css, /--color-primary-dark:\s*#384F45/i, 'Shared dark sage hover token is required');
assert.match(css, /--color-accent-warm:\s*#C5B6A6/i, 'Warm accent token is required');
assert.match(css, /--motion-ui:/, 'Shared motion duration token must exist');
assert.match(css, /--ease-out:\s*cubic-bezier\(/, 'Shared motion easing must exist');
assert.match(css, /prefers-reduced-motion:\s*reduce/, 'Reduced-motion support is required');
assert.match(css, /\.ca-motion-root\s*\{\s*display:\s*contents;\s*\}/, 'Motion wrapper must not alter document layout');
assert.doesNotMatch(css, /\[data-motion-reveal\]\s*\{[^}]*visibility:\s*hidden/i, 'Scroll reveal targets must remain visible until their trigger starts');
assert.doesNotMatch(css, /@keyframes\b|\banimation(?:-name)?\s*:/i, 'Web motion must be owned by GSAP, not CSS keyframes');
assert.match(shell, /<MotionLayer>/, 'The shared shell must mount the motion layer');
assert.match(motion, /from ['"]@gsap\/react['"]/, 'GSAP React integration must use useGSAP');
assert.match(motion, /gsap\.matchMedia\(/, 'Animations must be responsive and respect reduced motion');
assert.doesNotMatch(motion, /autoAlpha|opacity\s*:\s*0(?:[.,\s}]|$)/, 'GSAP reveals must never fade headings or cards below full opacity');
assert.match(motion, /usePathname/, 'Motion must reinitialize on client-side route changes');
assert.match(motion, /revertOnUpdate:\s*true/, 'GSAP contexts must revert on route updates');
assert.match(mobileTheme, /p:\s*'#0F766E'/, 'Mobile primary action must use the shared teal brand accent');
assert.match(mobileTheme, /bg:\s*'#FAF9F6'/, 'Mobile canvas must use warm alabaster');
assert.match(mobileTheme, /text:\s*'#18181B'/, 'Mobile text must use deep charcoal');
assert.doesNotMatch(mobileTheme, /#6F4FD6|#28224E|#8B6FE8|#BBA6F5|#EFE9FF|#DDD4FB/i, 'Legacy lavender palette must be removed');
assert.equal(mobileConfig.expo.plugins.find((entry) => Array.isArray(entry) && entry[0] === 'expo-notifications')[1].color, '#0F766E', 'Notification accent must use shared teal brand accent');

const androidBuildProperties = mobileConfig.expo.plugins.find((entry) => Array.isArray(entry) && entry[0] === 'expo-build-properties')?.[1]?.android || {};
assert.notEqual(androidBuildProperties.usesCleartextTraffic, true, 'Android must not permit cleartext network traffic');
assert.match(mobileConfig.expo.extra.apiUrl, /^https:\/\//, 'Mobile API must use HTTPS');

assert.equal(pkg.dependencies.gsap, '^3.15.1', 'GSAP runtime dependency is required');
assert.equal(pkg.dependencies['@gsap/react'], '^2.1.2', 'GSAP React integration dependency is required');

assert.match(css, /font-family:\s*var\(--font-head\)/, 'Homepage headings must use the shared Plus Jakarta Sans font variable');
assert.match(css, /color:\s*#222B27/i, 'Homepage hero headline must use the requested dark ink');
assert.match(css, /html body\[data-public-shell="true"\] main :is\(h1, h2, h3\)\s*\{\s*color:\s*#222B27/i, 'Every public-page heading must use the brand heading color');
assert.match(css, /html body\[data-public-shell="true"\] main :is\(p, li\)\s*\{/, 'Public body copy uses semantic paragraph and list selectors');
assert.doesNotMatch(css, /main :is\(p, li, span\)\s*\{/, 'Generic span rules must not recolor button labels or inline icons');
assert.match(css, /--ca-content-max:\s*1200px/, 'Public pages share a 1200px content width');
assert.match(css, /\*,\s*\*::before,\s*\*::after\s*\{\s*box-sizing:\s*border-box/s, 'All elements use border-box sizing');
assert.match(css, /min-height:\s*var\(--ca-button-height\)[\s\S]*?padding:\s*12px 24px/, 'Shared buttons use fixed accessible dimensions');
assert.match(css, /\.btn-primary[\s\S]*?background:\s*var\(--ca-primary\)/, 'Primary buttons use the primary design token');
assert.match(css, /\.btn-secondary[\s\S]*?background:\s*var\(--ca-secondary-bg\)/, 'Secondary buttons use the secondary design token');
assert.match(css, /repeat\(auto-fit, minmax\(min\(100%, 280px\), 1fr\)\)/, 'Shared card grids use equal responsive columns');
assert.match(css, /main :is\(\.tile, \.detail-panel[\s\S]*?display: flex;\s*flex-direction: column;/, 'Content cards use equal-height flex columns');
assert.match(home, /className="btn btn-primary"/, 'Homepage calls to action use the shared button classes');
assert.match(publicPartials, /className="btn btn-primary"/, 'Public header calls to action use the shared button classes');
assert.doesNotMatch(publicPages + publicPartials, /className="button(?:\\s|\")/, 'Public pages must not retain legacy button class markup');
assert.match(publicPages, /className="btn btn-secondary"/, 'Public pages must use the shared secondary button modifier');
assert.match(home, /className="btn btn-secondary city-chip"/, 'Hospital city filters use the secondary button modifier');

assert.match(css, /grid-template-columns:\s*repeat\(12,\s*minmax\(0,\s*1fr\)\)/, 'Public service heroes must use a 12-column split');
assert.match(css, /\.svc-card > \.svc-card-media\s*\{\s*padding:\s*0 !important/, 'Service card images must remain full-bleed');
assert.doesNotMatch(css, /opacity:\s*0(?:\s*[;}])/, 'Public content must not default to zero opacity');
assert.doesNotMatch(css, /\.thumbnail\b/, 'Bootstrap thumbnail boxes must not be used');
assert.doesNotMatch(publicPages, /photo-1584515933487-779824d29309|photo-1576765608535-5f04d1e3f289|blood pressure being checked|stethoscope/i, 'Clinical blood-pressure imagery must be removed from public pages');
const publicPhotoUrls = [...(publicPages + publicPartials).matchAll(/https:\/\/images\.unsplash\.com\/[^"'\s)]+/g)].map(([url]) => url);
assert.equal(new Set(publicPhotoUrls).size, publicPhotoUrls.length, 'Public pages must not repeat image URLs');
assert.match(home, /className="[^"]*\beditorial-hero\b[^"]*"/, 'Homepage must use the current editorial hero');
assert.match(home, /className="editorial-hero-inner"/, 'Editorial hero must use a centered content container');
assert.match(home, /className="editorial-hero-copy"/, 'Editorial hero must contain its headline and supporting copy');
assert.match(home, /className="editorial-hero-backdrop"/, 'Editorial hero must include its full-bleed photographic backdrop');
assert.match(home, /className="editorial-hero-cards"/, 'Editorial hero must surface the key service actions');
assert.match(css, /main \.editorial-hero-inner\s*\{[^}]*width:\s*min\(100%\s*-\s*48px,\s*1240px\)/s, 'Editorial hero content must use a centered max-width container');
assert.match(css, /main \.editorial-hero-cards\s*\{[^}]*grid-template-columns:\s*repeat\(3,\s*minmax\(0,\s*1fr\)\)/s, 'Editorial hero actions must use a balanced three-column desktop grid');
assert.match(home, /photo-1608979827489-2b855e79debe/, 'Home recovery card must use home-preparation photography');
assert.match(home, /photo-1765896387387-0538bc9f997e/, 'Family support card must use companion photography');
assert.doesNotMatch(home + css, /photo-1584515933487-779824d29309|photo-1576765608535-5f04d1e3f289/, 'Legacy blood-pressure imagery must be removed');
assert.equal((home.match(/className="home-service-card"/g) || []).length, 15, 'Homepage service directory must render all 15 icon cards');
assert.equal((home.match(/className="home-service-points"/g) || []).length, 15, 'Each icon service card must include a readable bullet point');
assert.match(css, /\.home-service-grid\s*\{[^}]*grid-template-columns:\s*repeat\(3,\s*minmax\(0,\s*1fr\)\)/s, 'Homepage service directory must use three columns on desktop');
assert.equal((home.match(/className="home-media-card"/g) || []).length, 2, 'Homepage has two full-bleed media cards');
assert.equal((home.match(/className="home-story-card"/g) || []).length, 4, 'Story section uses four icon cards');
assert.equal((home.match(/images\.unsplash\.com/g) || []).length, 3, 'Homepage uses exactly three photos');
const photoIds = [...home.matchAll(/images\.unsplash\.com\/(photo-[^?"]+)/g)].map((match) => match[1]);
assert.equal(new Set(photoIds).size, photoIds.length, 'Homepage photography must not repeat an image');

assert.match(motion, /clearProps: 'transform'/, 'Banner entrance must clear its transform');
assert.doesNotMatch(motion, /ScrollTrigger|addEventListener/, 'No scroll, hover or click motion');
console.log('Design-system source contract passed (cross-platform palette, typography, GSAP motion and reduced-motion support).');
