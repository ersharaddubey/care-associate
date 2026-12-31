# Cleanup notes (repo hygiene)

> Historical cleanup entries below may mention the former `client/` layout. The current website source and build live in `web/`; see **Current web architecture** at the end of this document.

## Removed (Dec 2026 cleanup)
- `mobile-app/`: `bookingCta.js` (never imported), `MERGE_THEME.sh`, `apply-soft-theme.py`, `APPLY_TEXT_FIX.md`, `APPLY_BOOKING_BUTTON_FIX.md`, `BOOKING_CTA_FIX.md`, `THEME_SOFT_GLASS.md` (one-off patch helpers; changes already applied).
- `mobile-app/App.js`: unused `API_PORT`, `devHost`, `FlatList`, `Keyboard`/`useKeyboard`, the `serverStatus` health-check request (result was never shown), 145 dead `className="ca-web-*"` props (React Native ignores them), and `stepColors`/`gradients` in `theme.js`.
- `mobile-app/App.js`: fixed `hospitalLocation` ReferenceError in the booking payload (variable did not exist; the server never read it).
- `client/src/shims/*` and the matching Vite aliases, `react-native-web` and `react-native-svg` dependencies: the website no longer bundles `mobile-app/App.js`, so they were dead.
- `client/global.css`: 291 unused rules (including the `ca-web-*` react-native-web leftovers).
- `server/index.js`: unreachable body of the disabled `POST /api/auth/register` route (the route still rejects with the same message).
- Unused imports/variables in `server/company.js`, `server/training.js`, `server/phase6.js`, two test files, `client/src/*.jsx`, `client/site.js`, `client/tools/render-pages.mjs`.

## Not unnecessary (keep)
- `mobile-app/Phase3.js` - imported by `App.js` (chat/ETA tools).
- `mobile-app/google-services.json` - required for FCM; restrict the API key by package name + SHA-1.
- `server/tests/*`.

## Generated files (not committed)
`client/home.html`, `client/index.html`, `client/content.default.json`, `client/pages/**` and the legal `client/*.html` are produced by `client/tools/render-pages.mjs` on every build (`bash client/build.sh`) and are git-ignored. Run `npm run render` in `client/` to produce them locally.

## Legal pages
Single source: `client/templates/pages/{privacy-policy,terms,refund-cancellation}.html`. The old standalone copies in `docs/` were older (30 Nov vs 4 Dec) and were removed. `docs/delete-account.html` is kept as-is.

## API URL
One value: `apiUrl` in `client/site.config.json` (override with `VITE_API_URL`). Mobile: `expo.extra.apiUrl` in `mobile-app/app.json`. The only other copy is the `connect-src` entry of the Content-Security-Policy in `vercel.json` (JSON cannot read config), so change it there too when the API moves.

## Deferred (Dec 2026)
Donate / rewards / referrals / foundation / community-support / features pages (`client/templates/_deferred/`), hero slider, company panel (`ENABLE_COMPANY_PANEL=1`), extra dashboard pages, Firebase phone OTP (removed).

## Known debt
- `client/global.css` is still one large layered file (~2400 lines, ~380 `!important`); consolidate page by page.
- `mobile-app/App.js` (~2700 lines) and `server/index.js` (~1300 lines) should be split.
- `server/eligibility.js` and `server/adminRoles.js` are implemented and loaded by `server/index.js`. `server/tabs.js` and `server/adminTools.js` remain optional modules with conservative fallbacks; implement only alongside matching dashboard/API contracts and tests.
- `docs/UPDATE_NOTES.md` still lists items that point to files that do not exist (`server/tabs.js`, `associate-tools.jsx`).
- Workflows: `mobile-app-check.yml` was merged into `mobile-check.yml`; server tests run only in `server-check.yml`.

> Dec 2026: the `_deferred` templates, `partials/features.html`, the sponsor popup and the dashboard Rewards/Referrals/Donate pages were deleted. Restore them from git history if those features return.

## Current web architecture (31 Dec 2026)

The website in `web/` is a Next.js App Router application. Public page content is authored in `web/src/site/pages/*.jsx`; the shared Header and Footer are native JSX components in `web/src/site/partials/`. Page metadata is read from each page component's `ca-comment` metadata declarations by `web/lib/pages.js`.

The old HTML page renderer (`web/tools/render-pages.mjs`), static JSX-to-template bridge (`web/tools/jsx-templates.mjs`), and `web/templates/` shell were removed. `web/scripts/generate.mjs` now generates Tailwind CSS, CMS defaults and public static assets only. CMS defaults are generated from JSX by `web/tools/generate-cms-content.mjs`; the dashboard CMS editor continues to fetch and save content through the existing API.

The duplicate `web/src/services.js` and unused `web/src/polish.css` were removed after the web imports were audited. A follow-up Next.js layout/build audit also removed `web/theme-polish.css`, `web/menu.css`, and `web/service.css`: none is imported by either App Router layout, and none is linked by the active shared shell. The generator no longer copies those stylesheets into `public/`, and the migration verifier prevents them from returning. Keep `web/lib/services.js`, which is the active shared service catalogue, and keep the CSS files still imported by the public/workspace layouts or Tailwind entrypoint.

SEO/sitemap expansion is not part of this migration task. The web build includes a structural migration check, and the web PR workflow also runs the existing server API test suite. These automated checks do not replace authenticated browser end-to-end tests of payment, OTP, KYC, admin or payout workflows; those still require configured accounts, MongoDB and external payment/email services.
