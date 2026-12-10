# Cleanup notes (repo hygiene)

## Removed (Dec 2026 cleanup)
- `mobile-app/`: `bookingCta.js` (never imported), `MERGE_THEME.sh`, `apply-soft-theme.py`, `APPLY_TEXT_FIX.md`, `APPLY_BOOKING_BUTTON_FIX.md`, `BOOKING_CTA_FIX.md`, `THEME_SOFT_GLASS.md` (one-off patch helpers; changes already applied).
- `mobile-app/App.js`: unused `API_PORT`, `devHost`, `FlatList`, `Keyboard`/`useKeyboard`, the `serverStatus` health-check request (result was never shown), 145 dead `className="ca-web-*"` props (React Native ignores them), and `stepColors`/`gradients` in `theme.js`.
- `mobile-app/App.js`: fixed `hospitalLocation` ReferenceError in the booking payload (variable did not exist; the server never read it).
- `web-client/src/shims/*` and the matching Vite aliases, `react-native-web` and `react-native-svg` dependencies: the website no longer bundles `mobile-app/App.js`, so they were dead.
- `web-client/global.css`: 291 unused rules (including the `ca-web-*` react-native-web leftovers).
- `server/index.js`: unreachable body of the disabled `POST /api/auth/register` route (the route still rejects with the same message).
- Unused imports/variables in `server/company.js`, `server/training.js`, `server/phase6.js`, two test files, `web-client/src/*.jsx`, `web-client/site.js`, `web-client/tools/render-pages.mjs`.

## Not unnecessary (keep)
- `mobile-app/Phase3.js` - imported by `App.js` (chat/ETA tools).
- `mobile-app/google-services.json` - required for FCM; restrict the API key by package name + SHA-1.
- `server/tests/*`.
- Generated pages (`web-client/pages/**`, `home.html`, legal `*.html`) - rebuilt by `render-pages.mjs`; committed on purpose.

## Legal pages
Canonical copies: `docs/privacy-policy.html`, `docs/terms.html`, `docs/refund-cancellation.html`. Copies under `web-client/` are generated from `web-client/templates/pages/`.

## Known debt
- `mobile-app/App.js` (~2400 lines) and `server/index.js` (~1300 lines) should be split.
- `server/tabs.js` is referenced by `server/index.js` and docs but is not in the repo (loaded via `optionalRequire`).
- `docs/UPDATE_NOTES.md` still lists items that point to files that do not exist (`server/tabs.js`, `associate-tools.jsx`).
- `.github/workflows/mobile-app-check.yml` and `mobile-check.yml` overlap; consider merging.
