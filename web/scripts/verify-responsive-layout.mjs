import assert from 'node:assert/strict';
import fs from 'node:fs';

const css = fs.readFileSync('global.css', 'utf8');
const header = fs.readFileSync('src/site/partials/header.jsx', 'utf8');
const workspace = fs.readFileSync('components/Workspace.jsx', 'utf8');
const featurePages = fs.readFileSync('components/FeaturePages.jsx', 'utf8');

for (const selector of ['.ca-workspace', '.ca-sidebar', '.ca-main', '.ca-grid', '.ca-card', '.admin-table-wrap', '.admin-data-table']) {
  assert.ok(css.includes(selector), 'Missing responsive selector: ' + selector);
}
assert.match(css, /@media\s*\(max-width:\s*960px\)[\s\S]*?\.ca-workspace\s*\{\s*display:\s*block/s);
assert.match(css, /\.ca-sidebar nav\s*\{[^}]*flex-wrap:\s*wrap/s);
assert.match(css, /grid-template-columns:\s*repeat\(auto-fit,\s*minmax\(min\(100%,\s*220px\),\s*1fr\)\)/);
assert.match(css, /\.admin-data-table td::before\s*\{[^}]*content:\s*attr\(data-label\)/s);
assert.match(header, /<nav className="topnav" id="primary-nav" aria-label="Main navigation">/);
assert.match(header, /className="navtoggle"[^>]*aria-controls="primary-nav"/);
assert.match(header, /className="sm-close"/);
for (const href of ['/', '/services/', '/hospital-network/', '/how-it-works/', '/safety/', '/jobs/', '/refer-and-earn/', '/faq/', '/contact/', '/dashboard/?auth=login']) {
  assert.ok(header.includes('href="' + href + '"'), 'Missing visible navigation link: ' + href);
}
assert.doesNotMatch(header, /<details|mobile-menu|data-nav-toggle/, 'Public navigation must not use a details dropdown');
assert.match(workspace, /className="ca-workspace"/);
for (const label of ['Record', 'Status', 'Details', 'Location / Role', 'Actions']) {
  assert.ok(featurePages.includes('data-label="' + label + '"'), 'Admin table cell missing label: ' + label);
}
assert.match(css, /\.sitehead--redesigned \.topnav\.open/);
assert.match(css, /@media\s*\(max-width:\s*1023px\)/);
assert.match(css, /\.navtoggle\s*\{[^}]*display:none/s);
assert.match(css, /html:has\(body\[data-public-shell="true"\]\)\s*\{[^}]*overflow-x:\s*clip/s,
  'Public document must clip horizontal overflow without using hidden');
assert.match(css, /body\[data-public-shell="true"\]\s*\{[^}]*overflow-x:\s*clip/s,
  'Public shell body must clip horizontal overflow without using hidden');
assert.doesNotMatch(css, /(?:html|body)\s*\{[^}]*overflow-x:\s*hidden/s,
  'Do not use overflow-x:hidden on the document because it can break sticky positioning');
console.log('Responsive layout source checks passed (desktop nav, mobile drawer, workspace, cards and admin table labels).');
