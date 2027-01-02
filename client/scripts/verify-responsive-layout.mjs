import assert from 'node:assert/strict';
import fs from 'node:fs';

const css = fs.readFileSync('global.css', 'utf8');
const header = fs.readFileSync('src/site/partials/header.jsx', 'utf8');
const footer = fs.readFileSync('src/site/partials/footer.jsx', 'utf8');
const workspace = fs.readFileSync('components/Workspace.jsx', 'utf8');
const featurePages = fs.readFileSync('components/FeaturePages.jsx', 'utf8');
const mobileApp = fs.readFileSync('../mobile-app/App.js', 'utf8');
const maintenance = fs.readFileSync('../server/adminMaintenance.js', 'utf8');
const models = fs.readFileSync('../server/models.js', 'utf8');

/* 0. Public pages use one restrained button, container and responsive-card contract. */
assert.match(css, /--ca-content-max:\\s*1200px/);
assert.match(css, /--ca-page-gutter:\\s*24px/);
assert.match(css, /html body\\[data-public-shell="true"\\] \\.btn,/);
assert.match(css, /grid-template-columns:repeat\\(auto-fit,minmax\\(min\\(100%,280px\\),1fr\\)\\)/);
assert.match(css, /html body\\[data-public-shell="true"\\] main \\.hospital-finder/);
assert.match(css, /--ca-button-height:\\s*44px/);

/* 1. Workspace + admin surfaces that must stay fluid. */
for (const selector of ['.ca-workspace', '.ca-sidebar', '.ca-main', '.ca-grid', '.ca-card', '.admin-table-wrap', '.admin-data-table']) {
  assert.ok(css.includes(selector), 'Missing responsive selector: ' + selector);
}
assert.match(css, /@media\s*\(max-width:\s*960px\)[\s\S]*?\.ca-workspace\s*\{\s*display:\s*block/s);
assert.match(css, /\.ca-sidebar nav\s*\{[^}]*flex-wrap:\s*wrap/s);
assert.match(css, /grid-template-columns:\s*repeat\(auto-fit,\s*minmax\(min\(100%,\s*220px\),\s*1fr\)\)/);
assert.match(css, /\.admin-data-table td::before\s*\{[^}]*content:\s*attr\(data-label\)/s);

/* 2. Public navigation stays inline on desktop and reflows without a dropdown on compact widths. */
assert.match(header, /<nav className="topnav" aria-label="Main navigation">/);
/* No hamburger/dropdown: compact navigation remains inline as requested. */
assert.doesNotMatch(header, /<details className="mobile-nav">/);
assert.doesNotMatch(header, /mobile-nav-panel/);
for (const href of ['/', '/services/', '/hospital-network/', '/how-it-works/', '/contact/', '/dashboard/?auth=login']) {
  assert.ok(header.includes('href="' + href + '"'), 'Missing navigation link: ' + href);
}
assert.match(
  css,
  /@media\s*\(max-width:\s*1180px\)[\s\S]*?\.sitehead--redesigned \.topnav \{[^}]*display:grid/s,
  'Compact navigation must reflow into an inline grid without a dropdown'
);
assert.match(
  css,
  /@media\s*\(max-width:\s*620px\)[\s\S]*?\.sitehead--redesigned \.topnav \{[^}]*grid-template-columns:repeat\(5,minmax\(0,1fr\)\)/s,
  'Phone navigation must remain visible in a five-column inline grid'
);

/* 3. The multi-row public header must not stay pinned on tablet/phone widths,
      otherwise it permanently covers the top of every page. */
assert.match(css, /html body\[data-public-shell="true"\]\s*>\s*\.sitehead--redesigned\s*\{[^}]*position:\s*sticky/s, 'Desktop public header should stay sticky');
assert.match(
  css,
  /@media\s*\(max-width:1180px\)\s*\{[\s\S]{0,700}?\.sitehead--redesigned\s*\{\s*position:\s*static/,
  'Public header must stop being sticky once the inline navigation wraps'
);
assert.match(
  css,
  /@media\s*\(max-width:1180px\)\s*\{[\s\S]{0,900}?html\s*\{\s*scroll-padding-top:\s*16px/,
  'Scroll offset must match a non-sticky header'
);

assert.doesNotMatch(css, /\.mobile-nav\s*\{/, 'No dropdown mobile navigation CSS: compact navigation stays inline as requested');
/* 4. Decorative layers must never extend the document scroll area.
      The footer glows are offset outside their box, so the footer clips them. */
assert.match(
  css,
  /html body\[data-public-shell="true"\]\s*>\s*\.sitefoot\s*\{[^}]*overflow:\s*clip/,
  'Public footer must clip its decorative glow pseudo-elements'
);
assert.doesNotMatch(
  css,
  /html body\[data-public-shell="true"\]\s*>\s*\.sitefoot\s*\{[^}]*overflow:\s*visible/,
  'Public footer must not let decorative glows escape the page box'
);
assert.match(footer, /className="sitefoot"/, 'Footer markup changed unexpectedly');
/* Do not hide layout bugs behind document level clipping. */
assert.doesNotMatch(css, /(html|body)[^{}]*\{[^}]*overflow-x:\s*hidden/, 'Fix overflow at the source instead of hiding it on html/body');

/* 4b. The public shell can never scroll sideways, and the legacy app-shell
      layer that used to fight the responsive rules stays deleted. */
assert.match(
  css,
  /html:has\(body\[data-public-shell="true"\]\)\s*\{[^}]*overflow-x:\s*clip/,
  'Public shell must clip horizontal overflow at the document level'
);
assert.match(
  css,
  /html body\[data-public-shell="true"\]\s*\{[^}]*overflow-x:\s*clip/,
  'Public body must clip horizontal overflow'
);
assert.doesNotMatch(css, /\.appshell\b/, 'Legacy .appshell layer must stay removed');
assert.ok(css.split('\n').length < 4500, 'global.css keeps growing back: prune dead layers instead of appending more overrides');

/* 5. Fixed mobile controls stay usable and never stack into a tall column. */
assert.match(css, /\.mobile-quickbar\s*\{[^}]*grid-template-columns:\s*repeat\(4,/, 'Mobile quick actions must stay a single row of four buttons');
assert.match(
  css,
  /html body\[data-public-shell="true"\]\s*>\s*\.sitefoot\s*\{\s*padding:[^}]*96px/,
  'Footer needs bottom padding so the quick action bar cannot cover content'
);

/* 6. Admin tables keep their column labels when they collapse to cards. */
assert.match(workspace, /className="ca-workspace"/);
for (const label of ['Record', 'Status', 'Details', 'Location / Role', 'Actions']) {
  assert.ok(featurePages.includes('data-label="' + label + '"'), 'Admin table cell missing label: ' + label);
}

/* 7. Mobile quick actions respect device safe areas and keep service icons specific. */
assert.match(css, /env\(safe-area-inset-bottom,\s*0px\)/, 'Mobile quick actions must respect the device bottom safe area');
assert.match(css, /min-height:\s*44px/, 'Mobile quick actions must retain accessible touch targets');
assert.ok((mobileApp.match(/icon: 'other'/g) || []).length <= 1, 'Only the generic Other service may use the fallback icon');
for (const icon of ['home', 'food', 'transport', 'health', 'doctor', 'blood', 'appointment']) {
  assert.ok(mobileApp.includes(icon + ": '"), 'Missing dedicated mobile service icon: ' + icon);
}


/* 8. Keyboard focus, form zoom prevention and workspace overflow handling. */
assert.match(css, /:where\(a,button,input,select,textarea,summary,\[role="button"\]\):focus-visible/);
assert.match(css, /outline:\s*3px solid #0B6394/);
assert.match(css, /\.ca-workspace :where\(button,input,select,textarea\)\s*\{[^}]*min-height:\s*44px/s);
assert.match(css, /\.ca-workspace \.admin-table-wrap\s*\{[^}]*overflow-x:\s*auto/s);

assert.match(css, /main \.svc-grid > \.svc-card\s*\{/);
assert.match(css, /main \.detail-panel\s*\{/);
assert.match(css, /\.ca-workspace \.ca-form\s*\{[^}]*grid-template-columns:\s*repeat\(2,minmax\(0,1fr\)\)/s);
assert.match(css, /\.ca-workspace \.admin-data-table\s*\{[^}]*min-width:\s*680px/s);
assert.match(css, /background:\s*var\(--bg-main\)/);

assert.match(css, /@media \(max-width: 620px\)\s*\{[^}]*\.ca-workspace :where\(input,select,textarea\)\s*\{[^}]*font-size:\s*16px/s);


/* 9. Admin navigation, spacing, overview and safe test-data cleanup are real features. */
assert.match(workspace, /ADMIN_NAV_GROUPS/);
assert.match(workspace, /className="ca-nav-group"/);
assert.match(workspace, /Operations overview/);
assert.match(workspace, /ca-admin-shortcut-grid/);
assert.match(workspace, /data-cleanup/);
assert.match(css, /\.ca-nav-group\s*\{/);
assert.match(css, /\.ca-admin-stats\s*\{/);
assert.match(css, /\.ca-workspace:has\(\.ca-nav-group\)/);
assert.doesNotMatch(css, /:has\(\.ca-admin-welcome\)/, 'Admin styling must remain active outside the overview screen');
assert.match(css, /\.ca-workspace \.admin-table-actions\s*\{[^}]*gap:\s*9px/s);
assert.match(maintenance, /Only the primary administrator can manage test data/);
assert.match(maintenance, /DELETE TEST DATA/);
assert.match(maintenance, /paymentStatus:\s*\{\s*\$nin:\s*\['paid',\s*'refunded'\]\s*\}/);
assert.match(models, /const supportTicketSchema = new mongoose\.Schema\(\{[\s\S]*?isTestData:\s*\{type:Boolean,default:false,index:true\}[\s\S]*?role:\{type:String,enum:\['patient','helper'\]/, 'SupportTicket must persist its test-data marker');
assert.match(featurePages, /function DataCleanup/);
assert.match(featurePages, /function AdminSecurity/);
assert.match(featurePages, /REVOKE ADMIN ACCESS/);
assert.match(workspace, /admin-security/);
assert.match(css, /ca-admin-security-record/);
assert.match(featurePages, /Mark as test/);
assert.match(featurePages, /page==='users'&&canManageTestData&&<button/);
assert.match(featurePages, /page==='emergency'&&user\?\.role==='admin'/);
assert.match(featurePages, /Mark user as test/);
assert.match(workspace, /Mark as test/);
assert.ok(workspace.includes("'/admin/test-data/notifications/'+n._id"));
assert.match(css, /\.ca-workspace:has\(\.ca-nav-group\) \.ca-record\s*\{[^}]*flex-wrap:\s*wrap/s);
assert.match(css, /@media\(max-width:760px\)\s*\{[^}]*\.ca-workspace:has\(\.ca-nav-group\) \.ca-sidebar nav\s*\{[^}]*display:grid/s);
assert.match(workspace, /adminNavGroups\.flatMap/);
assert.match(workspace, /canManageTestData=user\?\.role==='admin'&&user\?\.isPrimaryAdmin===true/);
assert.match(workspace, /ADMIN_SCREEN_PERMISSION/);
assert.match(workspace, /items\.filter\(\(\[id\]\)=>canAccessAdminScreen\(id\)\)/);
assert.match(featurePages, /'website'\]\.map/);
assert.match(featurePages, /Staff email \(OTP will be sent here\)/);
assert.match(featurePages, /Save OTP email/);
assert.match(workspace, /ADMIN_SCREEN_PERMISSION/);
assert.match(workspace, /if\(id==='data-cleanup'\|\|id==='staff'\|\|id==='admin-security'\)return canManageTestData/);
assert.match(featurePages, /function DataCleanup/);
assert.match(featurePages, /ca-cleanup-preview/);
assert.match(featurePages, /Keep this record/);
assert.match(featurePages, /admin-protected-note/);
assert.match(workspace, /className="ca-nav-label"/);
assert.match(featurePages, /canManageTestData=false/);
assert.match(css, /\.ca-workspace:has\(\.ca-nav-group\) \.admin-table-actions\s*\{[^}]*display:grid/s);
assert.match(css, /\.ca-workspace:has\(\.ca-nav-group\) \.ca-nav-group \.ca-nav-label\s*\{[^}]*color:var\(--color-accent-warm\)!important/s);
const adminStyleStart = css.indexOf('/* Admin console refinement:');
assert.ok(adminStyleStart >= 0, 'Admin workspace refinement block must exist');
assert.doesNotMatch(css.slice(adminStyleStart), /linear-gradient|radial-gradient/, 'Admin workspace must keep the existing solid brand backgrounds');
assert.match(css.slice(adminStyleStart), /background:var\(--ca-page\)/, 'Admin workspace must reuse the existing page background token');
assert.match(css, /--color-primary-dark:\s*#084A70/, 'Existing primary dark brand token must remain the sidebar colour');
assert.match(css.slice(adminStyleStart), /background:\s*var\(--color-primary-dark\)/, 'Admin sidebar must use the existing solid brand-blue token');

assert.match(css, /\.ca-workspace:has\(\.ca-nav-group\) \.ca-nav-group \{/);
assert.match(css, /\.ca-workspace:has\(\.ca-nav-group\) \.admin-table-actions\s*\{[^}]*gap:\s*12px/s);

console.log('Admin and responsive layout source checks passed (inline public navigation, non-sticky mobile header, clipped footer decoration, no sideways scroll, no legacy app-shell CSS, fluid workspace, admin table labels and quick action bar).');
