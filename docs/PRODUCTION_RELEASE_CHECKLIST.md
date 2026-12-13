# Care Associate — Production Release Checklist

This checklist separates repository/CI work from owner-controlled production setup and real-device verification.

## Verified in repository

- [x] Phase 4, Phase 5 and Phase 6 server modules are present on `main` (`server/phase4.js`, `server/phase5.js`, `server/phase6.js`).
- [x] Mobile dependency manifest and npm lockfile are synchronized for Expo SDK 58.1 and the Cashfree and Notifications dependencies.
- [x] GitHub Actions mobile workflow now targets the actual `mobile-app/` directory instead of the obsolete `care-associate/` path.
- [x] CI now includes backend regression tests, Expo compatibility/doctor checks, Android prebuild, debug APK build and release AAB compilation validation.
- [ ] Confirm the latest GitHub Actions server-test and Android-bundle jobs pass on the current `main` head. A CI-generated release AAB is a build-validation artifact and is not a Play Store-signed release.

## Owner / environment setup required

- [ ] Choose and configure a production API hosting provider and HTTPS domain.
- [ ] Provision production MongoDB, restrict network access, enable backups and verify restore procedure.
- [ ] Set production environment variables privately: `MONGO_URI`, a strong `JWT_SECRET`, `ADMIN_PHONE`, `ADMIN_PASSWORD` (12+ chars), `ADMIN_EMAIL` (admin OTP), `WEB_APP_URL` (your real domain) and `PORT`. Never commit secrets.
- [ ] Confirm admin bootstrap access, password rotation and account recovery procedure.
- [ ] Configure EAS project using `npx eas-cli@latest init`; add the generated project ID to `care-associate/app.json`.
- [ ] Set the Firebase service account on the server (`FIREBASE_SERVICE_ACCOUNT_JSON`, or the split `FIREBASE_*` variables) and redeploy.
- [ ] On a release build, sign in and use Alerts > **Send test notification**; confirm the banner arrives with the app closed, and that tapping it opens the right screen.
- [ ] Configure the real support phone number in `care-associate/app.json` only if the business will provide phone support.
- [ ] Approve the platform commission rate privately before enabling earnings/payout reconciliation; do not guess a rate.

## Required device and end-to-end validation

- [ ] Test patient registration, associate registration, admin verification and sign-in on physical Android devices.
- [ ] Test booking creation, associate acceptance, on-the-way, duty start and completion with separate patient and associate accounts.
- [ ] Test push notifications on physical devices with the app foregrounded, backgrounded and terminated.
- [ ] Test participant-only chat, call actions, ETA updates and unauthorized booking access.
- [ ] Test incident reporting, admin triage, associate suspension/re-verification and audit-log visibility.
- [ ] Test emergency assistance request delivery and admin acknowledgement; clearly communicate that the app is not emergency dispatch and users in India should call 112 for emergencies.
- [ ] Test on a representative range of Android versions and device vendors, including background execution restrictions.

## Privacy, safety and policy approvals

- [ ] Publish a privacy policy that accurately describes identity documents, notifications, chat and retention.
- [ ] Approve and implement an Aadhaar/identity-document retention, access, deletion and breach-response policy.
- [ ] Approve complaint handling, incident escalation, suspension appeal and emergency escalation procedures.
- [ ] Complete security review of authentication, admin authorization, upload access, rate limiting, logs and backups. (Production CORS is now allow-list based: set `CORS_ORIGINS` if you use extra domains.)
- [ ] Transactional email: set `MAIL_PROVIDER`, API key and `MAIL_FROM` on your own domain; add SPF, DKIM and DMARC DNS records; send a test OTP.
- [ ] Google Cloud Console > APIs & Services > Credentials: restrict the Android API key from `mobile-app/google-services.json` to package `com.careassociate.app` plus the release SHA-1 fingerprint, and limit it to the Firebase APIs in use.
- [ ] Confirm `MIN_PAYABLE_AMOUNT` (default INR 50) is the business-approved minimum payable.
- [ ] Complete business/legal review of patient and associate terms, consent language and service limitations.
- [ ] Translate remaining screens and user-facing errors into Hindi if Hindi is advertised as a fully supported language.

## Integration and release gates

- [ ] Integrate Phase 4, Phase 5 and Phase 6 into `main` through a reviewed pull request after CI is green.
- [ ] Resolve the current branch's one-commit divergence from `main` and verify mergeability before merging.
- [ ] Generate a signed Android release build from the integrated `main` branch.
- [ ] Install and smoke-test the release build, verify package ID/version, permissions, app links and crash-free startup.
- [ ] Complete Play Console store listing, privacy declarations, data safety form, content rating and release review.
- [ ] Roll out to internal/closed testing first; monitor crashes, API errors, notification delivery and incident reports before wider release.

## Important implementation limitations

- Associate distance is a straight-line estimate, not road distance or ETA.
- Payout records represent manually completed bank/UPI transfers; the app does not initiate transfers.
- Emergency assistance is an in-app request/notification workflow, not emergency dispatch or medical care.
- A successful CI build does not replace real-device testing, policy approval or production security review.

Do not mark owner-controlled or device-tested items complete until evidence is recorded.

- [ ] In Vercel (API project) confirm `REVIEWER_ACCESS_ENABLED` is `false` or unset, and `REVIEWER_ALLOW_IN_PRODUCTION` is not `true`.
- [ ] Confirm `WEB_APP_URL` is your real domain and a test payment returns to it.
