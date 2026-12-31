# Full Website Quality Audit — Care Associate

Audit started: 31 December 2026
Base: `main`
Scope: Next.js public website, Patient/Associate/Admin workspaces, website-facing Express APIs, website build and deployment. Mobile app and native Android/iOS are excluded.
Out of scope for this pass: sitemap and SEO expansion (not started by request).

## Status legend
- [x] Verified in repository metadata/source or previously recorded successful CI.
- [ ] Not yet verified or explicitly outstanding in FEATURE_ROADMAP.md.
- [!] Potential defect/risk requiring reproduction; not yet confirmed as a production failure.
- [~] Partially implemented; completion needs validation.

This is an audit plan and evidence register, not a claim that every item below is broken. A UI control counts as complete only when its API, authorization, persistence, loading/empty/error states and relevant end-to-end test work.

## Confirmed baseline
- [x] Website application is Next.js 15 App Router under `web/`; legacy Vite/HTML renderer was removed.
- [x] Public shell loads global, Tailwind, polish, glass and workspace CSS through Next.js imports in `web/components/Shell.jsx`.
- [x] Public pages use the catch-all App Router route in `web/app/(site)/[[...slug]]/page.jsx`.
- [x] Patient/Associate/Admin workspace is implemented in `web/components/Workspace.jsx`.
- [x] Backend is Express/MongoDB under `server/`; API tests are run with `node --test`.
- [x] A previous web build generated 52/52 static pages; a previous backend regression run passed 91/91 tests. These are historical results, not verification of the latest commit.
- [x] The product roadmap explicitly states that authenticated browser/device E2E checks require configured test accounts, MongoDB and external service credentials.

## Confirmed website findings
- [x] **Associate registration link selects the wrong role:** the public header links to `/dashboard/?auth=register&role=helper`, but the workspace registration initializer forced `role: 'patient'`. Fix and regression assertion are in PR #187; do not mark resolved until the updated CI run passes.
- [x] **Public internal-link regression guard:** static root-relative links in all public page JSX files and shared header/footer are checked against the registered public page slugs by the migration verifier. Added and merged in PR #186; GitHub Actions web build and backend regression tests passed.

## P0 — Release blockers / safety / money / access
- [ ] Verify Email OTP request, resend, expiry, attempt limits, verification and password reset end-to-end.
- [ ] Verify registration/login/logout, token expiry, refresh/session restoration and role switching.
- [ ] Verify patient cannot access another patient's booking, documents, family data or private links.
- [ ] Verify Associate cannot accept conflicting, ineligible or already assigned jobs.
- [ ] Verify Admin role/permission matrix on every privileged API (not just hidden UI controls).
- [ ] Verify booking quote and server-side amount calculation; client-submitted price must not be trusted.
- [ ] Verify Cashfree order creation, signature/webhook verification, idempotency, duplicate callbacks and payment retry.
- [ ] Verify refund authorization, duplicate refund protection, failed refunds and reconciliation.
- [ ] Verify private document upload/download/delete ownership, MIME/size validation and expiry handling.
- [ ] Verify guest emergency request, status lookup and later account linking without exposing another request.
- [ ] Verify emergency contact/112 wording and non-medical scope across the website.
- [ ] Run dependency/security review and data-retention/privacy review; do not apply force upgrades blindly.

## P1 — Public website
- [ ] Desktop header: logo, all nav links, More dropdown, focus/keyboard operation, active route and overflow.
- [ ] Mobile header: open/close menu, tap targets, scroll behaviour, no horizontal overflow, route navigation.
- [ ] Footer: every internal/external link, phone, WhatsApp, legal links and responsive layout.
- [ ] Homepage: all CTA targets, service cards, image loading/alt text and pricing consistency.
- [ ] Services directory: every card href resolves to a real page; categories and service names match active service catalogue.
- [ ] Individual service pages: inclusions/exclusions, eligibility, pricing, CTA service identifier and callback-only wording.
- [ ] Contact/help/FAQ/legal/safety pages: forms, mail/tel/WhatsApp links, content consistency and broken links.
- [ ] Check all public routes for 404/500, hydration warnings, console errors and missing images.
- [ ] Check responsive layouts at narrow phone, large phone, tablet, laptop and wide desktop widths.
- [ ] Check keyboard navigation, visible focus, labels, contrast, reduced motion and screen-reader landmarks.
- [ ] Confirm no stale references to deleted Vite/client renderer, missing static CSS files or obsolete assets.
- [ ] Confirm public page metadata/content generation works without starting SEO or sitemap expansion.

## P1 — Patient workspace
- [ ] Auth screens: validation, loading, OTP errors, resend cooldown, success and recovery states.
- [ ] Booking: service, place, date/time, duration, availability, quote and booking summary.
- [ ] Booking: prevent invalid dates, missing fields, duplicate submits and stale availability.
- [ ] Payment: pending/success/failure/retry/already-paid states and server-confirmed status.
- [ ] My bookings: empty/loading/error/retry, filters, details, repeat, cancel and reschedule.
- [ ] Active visit: assigned Associate, call, chat, ETA/location permissions and status timeline.
- [ ] Family profiles: consent, validation, update/delete and patient/contact distinction.
- [ ] Saved hospitals and favourites: persistence, empty state and unavailable Associate state.
- [ ] Documents: first-booking gate, private access, upload progress, expiry and deletion.
- [ ] Notifications: read/unread, preferences, delivery and failure handling.
- [ ] Support tickets: create, reply, status lifecycle and ownership.
- [ ] Emergency: guest and signed-in flows, duplicate guard, optional GPS and status lookup.
- [ ] Add invoice/receipt history and downloadable receipts (roadmap item).
- [ ] [ ] Add senior-friendly/accessibility preferences (roadmap item).

## P1 — Associate workspace
- [ ] KYC: upload, file validation, status, resubmission and admin review.
- [ ] Job discovery: eligibility, search, empty/error states and stale job handling.
- [ ] Job acceptance: concurrency/conflict guard and confirmation.
- [ ] Availability/leave calendar: timezone, date boundaries and persisted state.
- [ ] Visit workflow: check-in/out only at appropriate visit time; prevent invalid transitions.
- [ ] Location/ETA: permission denied, background restrictions, stale location and privacy.
- [ ] Chat: only permitted booking participants and allowed booking states.
- [ ] Earnings/payout: calculations, pending/paid/failed, transfer references and downloadable statements.
- [ ] Training: quiz scoring, completion persistence and job unlock rules.
- [ ] Safety incident/check-in: submit, status and automated escalation (roadmap item).

## P1 — Admin workspace
- [ ] Verify all admin routes reject non-admin API requests.
- [ ] User search, role filters, user detail and suspension/verification audit.
- [ ] Aadhaar/KYC review: private file access, decision reasons and audit record.
- [ ] Booking list/detail, manual assignment and conflict detection.
- [ ] Emergency queue: newest-first, duplicate phone indication, city filter and status emails.
- [ ] Refund/payout reconciliation: exception queue and retry safety.
- [ ] Finance/referral withdrawals: ledger correctness and permissions.
- [ ] CMS: edit, preview, save, publish and generated-content consistency.
- [ ] Staff access: least privilege, role changes and audit log.
- [ ] Reports/CSV: filters, timezone, totals and sensitive-data exposure.
- [ ] Notifications/push audit, incidents, callbacks and support tickets.
- [ ] Implement dynamic pricing editor (roadmap item), with server-side validation and audit.

## P1 — Backend/API
- [ ] Build an API inventory mapping each UI action to route, method, auth role and test.
- [ ] Verify schema validation, sanitization, consistent errors and safe logging.
- [ ] Verify MongoDB indexes, uniqueness, transaction/atomicity needs and race conditions.
- [ ] Verify rate limits across auth, booking, emergency, uploads and admin endpoints.
- [ ] Verify email delivery, retries, template correctness and no OTP leakage in logs.
- [ ] Verify payment webhook signature, replay protection and idempotency.
- [ ] Verify push/email notification retries and delivery audit.
- [ ] Add automated integration tests for all critical flows (roadmap item).
- [ ] Expand suspicious-activity monitoring (roadmap item).
- [ ] Review privacy, retention, export/delete and access logging (roadmap item).

## P1 — Build, CI and deployment
- [ ] Run current main web migration verifier and production build.
- [ ] Run current main server test suite.
- [ ] Confirm CI workflows cover website and website-facing server/API regressions.
- [ ] Confirm latest main commit has successful workflow runs (historical green runs are not enough).
- [ ] Verify environment variable templates and production secrets are configured outside Git.
- [ ] Verify CORS, API base URL, health checks, domains and TLS in deployed environment.
- [ ] Verify Vercel deployment logs and live smoke tests after deployment.
- [!] Earlier local build reported multiple lockfiles and selected `~/Desktop/package-lock.json`; inspect whether this file is accidental before deleting anything.
- [ ] Check generated output, local env files, logs and secrets are not committed.

## P2 — Product enhancements explicitly listed in roadmap
- [ ] PWA Add to Home Screen prompt.
- [ ] Reduce first-time patient navigation tabs.
- [ ] Android emergency shortcut and device phone prefill.
- [ ] Admin high-volume-city default filter.
- [ ] Invoice/receipt history.
- [ ] Senior-friendly/accessibility settings.
- [ ] Automated Associate safety escalation.
- [ ] Dynamic pricing editor.
- [ ] Refund/payout exception queue.
- [ ] Complete multi-language coverage.
- [ ] Hospital directory/verified partnerships and partner-backed queue/token/appointment integrations.
- [ ] Subscription/recurring bookings, coupon campaigns and multi-hospital planner.
- [ ] Demand, retention and service-quality analytics.

## Audit execution log
| Date | Area | Result | Evidence / follow-up |
|---|---|---|---|
| 2026-12-31 | Repository architecture and roadmap | Baseline captured; end-to-end audit in progress | `docs/FULL_WEBSITE_AUDIT.md` |
| 2026-12-31 | Public registration | Confirmed Associate CTA role override; fix and verifier assertion in PR #187 | `web/src/site/partials/header.jsx`, `web/components/Workspace.jsx` |
| 2026-12-31 | Public link verification | Added static internal route link guard; PR #186 merged, web build and server regression checks passed | `web/scripts/verify-next-migration.mjs` |
| 2026-12-31 | Public header/footer | All statically declared internal header/footer destinations match registered public routes; keyboard and real-browser interaction still pending | `web/src/site/partials/header.jsx`, `web/src/site/partials/footer.jsx`, `web/lib/pages.js` |
| 2026-12-31 | Public route registry | 50 JSX page components present; navigation/footer routes cross-checked against registry. Full route response/smoke test pending | `web/src/site/pages/`, `web/lib/pages.js` |
| 2026-12-31 | CI/build | Prior build/test green, latest-main verification pending | Previous PR #182 workflow; rerun on current main |


## Rules for closing an audit item
1. Record the exact route/API/file and reproducible test.
2. Fix in a focused branch; do not mix unrelated redesigns.
3. Add or update regression tests.
4. Run relevant CI and inspect its result.
5. Mark complete only after the test passes; mark environment-blocked items clearly.
6. Do not start sitemap/SEO expansion in this audit phase.
