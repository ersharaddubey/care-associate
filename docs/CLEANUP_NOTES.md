# Cleanup notes (repo hygiene)

## Removed
- `docs/archive/mobile-patches/` — old one-off patches deleted (were dead code).

## Developer notes (keep)
- `mobile-app/AGENTS.md`, `EXPO_GO_TESTING.md` — developer notes, keep.

## Legal pages
Canonical: `docs/privacy-policy.html`, `docs/terms.html`, `docs/refund-cancellation.html`.
Copies under `web-client/` and `web-client/templates/pages/` are now synced from `docs/`.
Edit `docs/` first, then copy (see `LEGAL_SOURCE_OF_TRUTH.md`). A one-line sync can be: `cp docs/{privacy-policy,terms,refund-cancellation}.html web-client/ && cp docs/{privacy-policy,terms,refund-cancellation}.html web-client/templates/pages/`.

## Not unnecessary
- `mobile-app/components/Phase3.js` — still imported by `App.js` (chat/ETA tools).
- `mobile-app/google-services.json` — required for FCM; restrict API key in Google Cloud by package name + SHA-1.
- `server/tests/*` — keep all; `tab-visibility.test.js` uses real `tabs.js`.

## Known large-file debt
- `mobile-app/App.js` (~3000 lines) — plan: split into `patient/`, `helper/`, `admin/`, `components/` (FEATURE_ROADMAP Phase G).
- `server/index.js` (~1250 lines) — consider splitting route groups further.

## Recent fixes (Dec 2026)
- Generated `og-image.png` via `tools/make-og-image.py`.
- Added `package-lock.json` for web-client, server, mobile-app.
- Synced legal pages from docs/ to web-client/.
- Admin staff: unmapped admin routes now deny by default (was defaulting to `dashboard`).
- Cashfree webhook: reject timestamps older than 10 minutes.
- Rate limits for auth endpoints now key on phone/email + IP where available.
