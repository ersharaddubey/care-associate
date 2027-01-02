import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const css = fs.readFileSync(path.join(root, 'global.css'), 'utf8');
const workspace = fs.readFileSync(path.join(root, 'components/Workspace.jsx'), 'utf8');
const shell = fs.readFileSync(path.join(root, 'components/Shell.jsx'), 'utf8');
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
assert.match(layout, /from ['"]next\/font\/local['"]/, 'The root layout must load a bundled local font without a network dependency');
assert.match(layout, /roboto-flex\.woff2/, 'The root layout must use the bundled Roboto Flex variable font');
assert.match(css, /--font-inter:\s*var\(--font-roboto-flex/, 'Body typography must resolve to the bundled local font');
assert.match(css, /--font-plus-jakarta:\s*var\(--font-roboto-flex/, 'Heading typography must resolve to the bundled local font');
assert.match(css, /--bg-main:\s*#FFFFFF/i, 'White main background token is required');
assert.match(css, /--bg-section-alt:\s*#F3F8FC/i, 'Alternate section background token is required');
assert.match(css, /--text-heading:\s*#0F2438/i, 'Heading text token is required');
assert.match(css, /--text-body:\s*#475A6B/i, 'Body text token is required');
assert.match(css, /--color-primary:\s*#0B6394/i, 'Shared sage Care Associate brand accent is required');
assert.match(css, /--color-primary-dark:\s*#084A70/i, 'Shared dark sage hover token is required');
assert.match(css, /--color-accent-warm:\s*#B8D4E8/i, 'Warm accent token is required');
assert.doesNotMatch(css, /#(?:6366F1|3B3F9E|38BDF8|0F172A|0B1426)/i, 'Public website must not reintroduce the off-brand violet/cyan palette');
assert.match(css, /html body \.sitefoot \.ft-cta \{[^}]*background:\s*#0B6394/i, 'Footer CTA must use a solid Care Associate brand background');
assert.match(css, /--motion-ui:/, 'Shared motion duration token must exist');
assert.match(css, /--ease-out:\s*cubic-bezier\(/, 'Shared motion easing must exist');
assert.match(css, /prefers-reduced-motion:\s*reduce/, 'Reduced-motion support is required');
assert.doesNotMatch(css, /\[data-motion-reveal\]\s*\{[^}]*visibility:\s*hidden/i, 'Scroll reveal targets must remain visible until their trigger starts');
assert.doesNotMatch(css, /@keyframes\b|\banimation(?:-name)?\s*:/i, 'Global CSS keyframe animations must remain disabled');
assert.doesNotMatch(shell, /MotionLayer|ParallaxStars|RevealEffects/, 'Global route and continuous background animations must not wrap public, user, or admin navigation');
assert.match(mobileTheme, /p:\s*'#0F766E'/, 'Mobile primary action must use the shared teal brand accent');
assert.match(mobileTheme, /bg:\s*'#FAF9F6'/, 'Mobile canvas must use warm alabaster');
assert.match(mobileTheme, /text:\s*'#18181B'/, 'Mobile text must use deep charcoal');
assert.doesNotMatch(mobileTheme, /#6F4FD6|#28224E|#8B6FE8|#BBA6F5|#EFE9FF|#DDD4FB/i, 'Legacy lavender palette must be removed');
assert.equal(mobileConfig.expo.plugins.find((entry) => Array.isArray(entry) && entry[0] === 'expo-notifications')[1].color, '#0F766E', 'Notification accent must use shared teal brand accent');

const androidBuildProperties = mobileConfig.expo.plugins.find((entry) => Array.isArray(entry) && entry[0] === 'expo-build-properties')?.[1]?.android || {};
assert.notEqual(androidBuildProperties.usesCleartextTraffic, true, 'Android must not permit cleartext network traffic');
assert.match(mobileConfig.expo.extra.apiUrl, /^https:\/\//, 'Mobile API must use HTTPS');


assert.match(css, /font-family:\s*var\(--font-head\)/, 'Homepage headings must use the shared Plus Jakarta Sans font variable');
assert.match(css, /color:\s*#0F2438/i, 'Homepage hero headline must use the requested dark ink');
assert.match(css, /html \.ca-public-shell main :is\(h1, h2, h3\)\s*\{\s*color:\s*#0F2438/i, 'Every public-page heading must use the brand heading color');
assert.match(css, /html \.ca-public-shell main :is\(p, li, span\)\s*\{\s*color:\s*#475A6B !important;[\s\S]*?font-size:\s*16px !important/i, 'Public-page body text must use the shared body color and be at least 16px');
assert.match(css, /grid-template-columns:\s*repeat\(12,\s*minmax\(0,\s*1fr\)\)/, 'Public service heroes must use a 12-column split');
assert.match(css, /\.svc-card > \.svc-card-media\s*\{\s*padding:\s*0 !important/, 'Service card images must remain full-bleed');
assert.match(css, /\.editorial-hero-card:not\(\.editorial-hero-card-primary\) :is\(strong,small,\.editorial-card-symbol,\.editorial-card-arrow\) \{ color:#0F2438 !important; \}/, "Light hero service cards must override the hero white-text rule with readable dark text");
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


assert.match(css, /Final text contrast contract: undo legacy global colour forcing/, 'A final text contrast contract must neutralize legacy global colour overrides');
assert.match(css, /html body \.ca-public-shell main :is\(p,li,label,small,dd,dt,figcaption,blockquote,\.muted,\.eyebrow,\.form-hint,\.help-text,\.section-head p\)\s*\{\s*color:#475A6B !important;/, 'Public page body text must use readable slate contrast');
assert.match(css, /html body main\.ca-workspace :is\(p,li,label,small,dd,dt,figcaption,blockquote,\.muted,\.ca-eyebrow,\.ca-nav-label,\.ca-user small\)\s*\{\s*color:#596168 !important;/, 'Workspace body text must use readable neutral contrast');
assert.match(css, /\.ca-sidebar nav button\[aria-current="page"\]\s*\{\s*color:#FFFFFF !important;/, 'Active workspace navigation text must remain white on dark background');

console.log('Design-system source contract passed (cross-platform palette, typography, stable navigation and reduced-motion support).');


assert.match(css, /Unified Care Associate card surface/, 'A single shared card surface must be defined for public pages and workspace');
const sharedCardRule = css.slice(css.indexOf('/* Unified Care Associate card surface'));
for (const selector of ['.home-media-card', '.home-service-card', '.home-story-card', '.svc-card', '.detail-panel', '.feature-card', '.contact-card', '.faq-item', '.price-card', '.trust-item', '.hospital-result', '.finder-panel', '.legal-aside', '.legal-content', '.proof-item', '.ca-card', '.ca-admin-shortcuts', '.ca-admin-shortcut', '.ca-admin-welcome', '.legal-aside', '.legal-content', '.proof-item', '.callback-form', '.ca-auth-card']) {
  assert.ok(sharedCardRule.includes(selector), 'Shared card surface is missing selector: ' + selector);
}
assert.ok(sharedCardRule.includes('background: rgba(255,255,255,.94) !important'), 'All shared cards must use the same white surface');
assert.ok(sharedCardRule.includes('border-radius: 18px !important'), 'All shared cards must use the same radius');
assert.ok(sharedCardRule.includes('box-shadow: 0 12px 30px rgba(15,36,56,.07) !important'), 'All shared cards must use the same shadow');

assert.match(workspace, /function getRoleNavigation\(user,bookings=\[\],jobs=\[\]\)/, 'Workspace navigation must be derived from role and activated work');
assert.match(workspace, /if\(bookings\.length\)\{add\('family','Family & hospitals'\);add\('visit','Visit workflow'\);\}/, 'Patient-only service areas must appear after a booking exists');
assert.match(workspace, /if\(bookings\.length\|\|jobs\.length\)\{add\('visit','Visit workflow'\);add\('earnings','Earnings'\);add\('performance','Performance'\);\}/, 'Associate operational tools must appear when work is assigned');
assert.match(css, /Workspace refresh: restrained operations shell/, 'Workspace must use the refreshed operations shell');
assert.match(css, /\.ca-workspace \.ca-sidebar[\s\S]*?background:#F8F8F7/, 'Workspace sidebar must use the neutral reference layout');
assert.match(css, /\.ca-workspace \.ca-sidebar nav button\[aria-current="page"\][\s\S]*?background:#202124/, 'Active workspace navigation must use a high-contrast dark pill');
assert.match(css, /\.ca-workspace \.ca-admin-stats \{ grid-template-columns:repeat\(auto-fit,minmax\(190px,1fr\)\)/, 'Admin metrics must use a responsive card grid');
