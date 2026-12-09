# Care Associate

Care Associate helps patients arrange practical assistance during hospital visits and lets verified Care Associates manage assigned work.

## Project structure

- `care-associate/` — Expo / React Native mobile app
- `care-associate-server/` — Express API, MongoDB models and pricing logic

## Run locally

### 1. Start the API

```bash
cd care-associate-server
npm install
cp .env.example .env
```

Edit `care-associate-server/.env` and set:

- `MONGO_URI` — your MongoDB connection string
- `JWT_SECRET` — a unique random secret with at least 32 characters
- `ADMIN_PHONE` — a phone number reserved for the administrator
- `ADMIN_PASSWORD` — a unique password with at least 12 characters (not digits only; the server refuses to start otherwise)
- `ADMIN_EMAIL` — private email that receives the admin sign-in code (2-step login; needs the `MAIL_*` email settings)
- `ADMIN_TOKEN_DAYS` — admin session length, 1 or 2 days (default 1)
- `WEB_APP_URL` — your real website domain (`https://...`); required, Cashfree returns customers here after payment
- `REVIEWER_ACCESS_ENABLED` — keep `false` in production (also ignored when `NODE_ENV=production` unless `REVIEWER_ALLOW_IN_PRODUCTION=true`)
- `PORT` — API port (default: 5001)
- `CASHFREE_CLIENT_ID` and `CASHFREE_CLIENT_SECRET` — Cashfree PG credentials from the merchant dashboard
- `CASHFREE_ENV` — `SANDBOX` for testing, then `PRODUCTION` after Cashfree activates your account
- `CASHFREE_API_VERSION` — Cashfree API version (default: `2023-08-01`)

Start MongoDB, then run:

```bash
npm run dev
```

On the first successful start, the API creates the administrator account if that phone number does not already exist. Later restarts do not reset the admin password. Keep the real `.env` file private and never commit it.

### 2. Start the mobile app

Open a second terminal:

```bash
cd care-associate
npm install
npx expo start -c
```

Cashfree uses a native React Native module, so Expo Go is not supported for payment testing. Build a native development app after installing dependencies:

```bash
npx expo prebuild
npx expo run:android
```

Use a physical Android device or emulator. The app uses port 5001 by default; if you change `PORT`, update `API_PORT` near the top of `care-associate/App.js`.

## Phase 1 safeguards

- Public registration only allows Patient and Care Associate roles; administrator accounts are bootstrapped from private server environment variables.
- API startup fails when database/JWT/admin secrets are missing or too weak.
- Booking requests validate service, hospital, city, date range and a maximum duration of 240 hours.
- Care Associates must be verified, available, in the booking city, not on leave, and free of overlapping work before accepting a job.
- Only Care Associate accounts can be verified by an administrator.
- Aadhaar images remain in the server's private uploads directory and are excluded from Git.

## Important security notes

- Use only masked Aadhaar images (only the last four digits visible). Limit access to uploaded identity documents to authorized administrators.
- Do not use sample credentials or commit `.env`, uploaded documents, database dumps, signing keys or access tokens.
- Configure HTTPS before exposing the API publicly.
- This app is an assistance service and is not an emergency medical service. For emergencies in India, contact 112 or the local emergency service.


## Cashfree payments

1. Create/activate a Cashfree Payment Gateway account and generate **Sandbox** App ID and Secret Key.
2. Put those values only in the server's private environment variables (local `.env` or your hosting provider). Never put the Secret Key in the mobile app, GitHub, or a screenshot.
3. Keep `CASHFREE_ENV=SANDBOX` while testing. Set the Cashfree webhook URL in the merchant dashboard to `https://YOUR_API_HOST/api/payments/cashfree/webhook` and subscribe to payment success/failure events.
4. The app creates a Cashfree order on the server. A booking remains unavailable to Care Associates until the server independently fetches the order from Cashfree and confirms `PAID`.
5. After successful sandbox tests, complete Cashfree's merchant/KYC activation and switch the server environment to `PRODUCTION` with production credentials.

The mobile checkout uses Cashfree's native React Native SDK. Expo Go cannot load this native module; use an Android development build. The webhook and payment verification endpoints must be reachable over HTTPS in production. Do not manually mark bookings paid.


## Phase 3: messaging, notifications and booking updates

- Booking push alerts use Expo Push Service. From `care-associate/`, run `npx eas-cli@latest init`, copy the generated project ID into `expo.extra.eas.projectId` in `app.json`, and configure Android FCM v1 credentials in the EAS project before testing remote push notifications.
- Chat is private to the Patient and assigned Care Associate for confirmed bookings. Messages are retained with the booking (latest 200) and the app refreshes the open chat periodically.
- Call actions use the device dialer and the phone number already shared with the assigned booking participant.
- The Care Associate can share an arrival ETA (1–600 minutes) before duty starts. This is a manually supplied estimate, not a route-calculated prediction.

### Phase 3 mobile build

After configuring the EAS project and credentials, install and generate a fresh native build (Expo Go does not support remote push delivery):

```bash
cd care-associate
npm install
npx expo prebuild
npx expo run:android
```

Test with two separate accounts/devices: Patient and verified Care Associate. Verify push alerts, chat access boundaries, call launch, ETA changes and booking status updates.


## Phase 4: refunds, earnings and invoices

- Set `PLATFORM_COMMISSION_BPS` privately on the server to an integer from `0` to `10000` (100 basis points = 1%). No commission rate is assumed; earnings and finance reports return a configuration error until the business owner chooses one. The approved rate is snapshotted when an associate duty is marked complete, so later rate changes do not rewrite completed-booking history. For older bookings without a snapshot, reports use the currently configured rate.
- Admins can request full or partial Cashfree refunds for paid bookings. Refunds are manual decisions, not automatic policy decisions. The server prevents non-failed refund requests from exceeding the captured booking amount.
- Refund requests begin as pending. Admins sync each refund against Cashfree to retrieve its latest status. The booking becomes fully refunded only when successful refunds cover the full booking amount. Platform commission is recalculated against the amount retained after successful refunds, proportionally reversing the fee for refunded amounts.
- Care Associates can view completed paid booking earnings at `GET /api/helper/earnings`. This is a calculation only; UPI/bank payouts are not automatically sent and must be separately executed and reconciled by the administrator.
- The patient, assigned Care Associate, or administrator can download a PDF payment record from `GET /api/bookings/:id/invoice`. It is not a GST tax invoice.
- Test refund creation and status sync in Cashfree Sandbox before enabling production credentials.


## Phase 5: patient experience

- Patients can save family profiles and select a saved family member when creating a booking. The selected details are stored as a booking snapshot.
- Patients can save multiple hospitals with their city and optional address; saved hospitals appear as quick selections in the booking form.
- Patients can favourite a verified Care Associate from booking history and view their favourite associates.
- A paid booking can be repeated from booking history; service, hospital, city and details are prefilled, while the patient must choose a new date/time and complete a new Cashfree payment.
- Emergency assistance requests are sent to administrator devices (when push notifications are configured) and can be acknowledged or closed in the admin panel. This is not an emergency dispatch service; call 112 in India for immediate danger or medical emergencies.
- Patients and Care Associates can switch the saved app language between English and Hindi. The main navigation labels are localized; full-screen Hindi translation remains a follow-up item.
- Configure the optional support phone in `care-associate/app.json` under `expo.extra.supportPhone` using an international-format number (for example `+91...`). Until a real number is configured, the app does not display a non-working call button.
- Booking history remains available in My bookings; the Phase 4 PDF payment record endpoint is available to authorized booking participants.

## Phase 6: smart operations, safety and trust

- Booking history records lifecycle events with timestamp and actor: request, payment confirmation, assignment, on-the-way, duty start, completion and review. Payment webhooks are signature-verified and reconciled server-to-server before marking a booking paid.
- Care Associate matching uses verified city and hospital coverage, availability, leave dates and booking-time conflicts; candidates are ordered by rating. The app does not collect GPS coordinates or use distance-based matching.
- Patients can submit one review per completed paid booking using `POST /api/bookings/:id/review` with a 1–5 `rating` and optional `comment`. Ratings are aggregated server-side.
- Patients and Care Associates can file safety, harassment, service, payment or privacy incidents at `POST /api/incidents`; admins can review/update them at `/api/admin/incidents`.
- Admins can suspend or unsuspend a Care Associate using `POST /api/admin/helpers/:id/suspension`. Suspended accounts are blocked from authenticated operations and must be re-verified before accepting work.
- Sensitive administrator mutations and Aadhaar document views are recorded in `AuditLog`; admins can inspect the trail at `GET /api/admin/audit-logs`. Request bodies, medical notes, identity images and tokens are deliberately excluded from audit metadata.
- Admin payout records are created at `POST /api/admin/helpers/:id/payouts`, then a pending payout can be confirmed or failed at `PATCH /api/admin/payouts/:id`. Marking a payout paid requires a real transfer reference. `GET /api/admin/reconciliation` reports earnings, refunds and payout totals.
- Payout records track manual bank/UPI settlement; they do not initiate bank transfers. The admin must transfer funds through the approved banking channel and enter the actual reference. Configure `PLATFORM_COMMISSION_BPS` before using earnings and payout reconciliation.

### Phase 6 API integration notes

The Phase 6 server endpoints and mobile/admin screens are available in the `phase-6-smart-operations` branch. The patient booking flow matches associates by selected city and hospital coverage, booking-time availability and associate ratings. Device GPS and live location are not used. Patient reviews, incident reports, admin incident handling, suspension, payout reconciliation and audit-log screens are wired into the app. Android build checks and real-device workflow testing are still required before production release.

## Website, dashboard and admin console (`web-client/`)

`bash web-client/build.sh` builds everything into `dist/` (this is what the website's Vercel project runs):

| URL | What it is |
| --- | --- |
| `/` and the public pages | Marketing website (rendered from `web-client/templates/`) |
| `/dashboard/` | Patient / Care Associate / Admin workspace (React). Old `/app/…` links redirect here |
| `/admin/` | **Admin console.** Admin-only sign-in, all admin tools (bookings, approvals, finance, …) and **Website content** (edit text, contact numbers and slider images of every public page) |

### Signing in to `/admin/`
Use the primary admin mobile number and password (`ADMIN_PHONE` / `ADMIN_PASSWORD` on the API project), then enter the 6-digit code emailed to `ADMIN_EMAIL`. There is no separate content password. Staff accounts need the **website** permission (or **all**) to edit website content.

### How website edits are stored
- The public pages ship with built-in text/slides and fetch `GET /api/content` from the API server (`window.CA_API`, set at build time from `VITE_API_URL`) to apply edits.
- Edits are saved in MongoDB (`SiteContent`), uploaded images in MongoDB (`SiteImage`, served from `/api/uploads/<name>`). Nothing is written to disk, so it works on Vercel. Images are limited to 3 MB (large photos are shrunk in the browser first).
- Content API: `GET /api/content` (public), `PUT /api/admin/cms/content` and `POST /api/admin/cms/upload` (admin). Code: `server/cms.js`.
- Public edits appear after the short edge cache (about 20 seconds).

### Editing page copy and design
- Page templates: `web-client/templates/`. After changing them run `node web-client/tools/render-pages.mjs` (or the full build) and commit the regenerated `web-client/home.html`, `web-client/pages/**` and `web-client/content.default.json`.
- Default slides: `web-client/tools/slides.defaults.json`, slide art: `web-client/assets/slides/`.
- If the API lives on another URL, set `VITE_API_URL` in the website's Vercel project.
