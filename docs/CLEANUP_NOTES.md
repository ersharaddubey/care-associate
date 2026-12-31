# Project cleanup status

Last reviewed: 31 December 2026.

This file records the current repository structure and remaining cleanup work. Older cleanup notes that referenced the former `client/` application have been replaced with the current `web/` architecture.

## Active project areas

- `web/`: Next.js 15 App Router website, public service pages, patient/associate dashboard and admin console.
- `server/`: Express API, MongoDB models, authentication, booking, payment, notification and admin route modules.
- `mobile-app/`: Expo / React Native mobile application.
- `.github/workflows/`: independent web, server, mobile and Android build workflows.
- `docs/`: current deployment/release guidance and clearly labelled historical records.

## Web migration and cleanup

- The old Vite/HTML-renderer website has been replaced by the Next.js App Router in `web/`.
- Public JSX page components remain in `web/src/site/pages/`; shared public shell components remain in `web/src/site/partials/`.
- `web/scripts/generate.mjs` generates Tailwind CSS, CMS defaults and the public assets consumed by Next.js.
- `web/tools/generate-cms-content.mjs` uses esbuild, React server rendering and node-html-parser to derive editable CMS defaults. These dependencies are active and must not be removed as unused.
- `web/src/dashboard.css` and `web/src/design-system.css` are the historical workspace style layers. They are being consolidated into `web/src/workspace.css`; remove the old files only after the consolidation PR is merged and verified.
- `web/lib/services.js` is the active service catalogue. Keep it.
- Keep the source assets under `web/assets/`, including slide art referenced by `web/tools/slides.defaults.json`.
- Do not expand sitemap/SEO as part of this cleanup pass.

## Server

- Active server modules include `tabs.js`, `adminRoles.js`, and `eligibility.js`; they are imported by `server/index.js`.
- `adminTools.js` is not present. The API currently treats that optional module as absent; do not create or delete a placeholder without implementing and testing its matching route contract.
- `server/tests/` contains the API regression suite and must be retained.
- `server/index.js` and `mobile-app/App.js` remain large files. Splitting them is a separate refactor that needs route/component boundaries and regression tests; it is not safe to do as blind file deletion.

## Mobile

- `mobile-app/App.js` is the active Expo application entry and imports `Phase3.js`, `theme.js`, and native modules.
- Keep `mobile-app/google-services.json` for the configured Android Firebase project. Restrict its API key in Firebase/Google Cloud console; do not remove it as an unused file.
- Keep app assets referenced by `mobile-app/app.json`.
- Expo Go does not support the native Cashfree payment module; use a native development build for payment testing.

## Generated and local-only files

Generated output such as `node_modules/`, `.next/`, `dist/`, `build/`, `coverage/`, `web/public/`, `web/tailwind.css`, and `web/content.default.json` should not be committed. Local `.env` files, logs and OS metadata should also remain untracked. Keep `.env.example` templates.

## Known work that is not cleanup

- Authenticated browser/device E2E checks for OTP, payment, KYC, admin and payout need configured test accounts, MongoDB and external service credentials.
- Live Vercel deployment depends on the hosting account and deployment limits.
- Refactoring the two large entry files requires dedicated, test-backed work.
- Feature roadmap items are tracked in `FEATURE_ROADMAP.md`, not treated as disposable cleanup.

## Verification boundary

The requested cleanup is not complete merely because a PR is opened. Merge only after repository checks pass. The user will run local builds on their Mac; no local build or deployment is run as part of this task.
