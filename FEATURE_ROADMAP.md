# Care Associate Product Roadmap

This roadmap separates implemented workflows from planned work. A UI screen is not considered complete until its API, authorization, error/loading states, and end-to-end tests are also in place.

**Color / background / theme combination remains unchanged** — all UI work must preserve the existing soft-glass theme, palette and visual language.

## Current implemented foundation

- Patient/helper/admin role-based app navigation
- Patient service selection and booking flow
- Booking history, cancellation, repeat booking, ratings and favourites
- Helper availability, leave calendar, job list, job acceptance, duty start/end and earnings view
- Booking chat, ETA sharing, helper location updates and patient-side location refresh
- Patient family profiles, saved hospitals and favourite associates
- Emergency assistance requests and safety incident reports
- Admin user verification, Aadhaar review, helper suspension, bookings, refunds, payout reconciliation and audit log
- Production API health indicator and recoverable React error boundary
- Dedicated patient service pages, family/emergency subpages, helper job details and booking details
- Admin overview, searchable user list, user detail, searchable/filterable booking list and booking detail
- Guest emergency request (no account) + status lookup by phone + auto-link on later login with same phone

---

## Priority UX Acceleration (build order)

These items are ordered for maximum drop-off reduction and speed. Implement in sequence A → D.

### Phase UX-A — Auth + Guest path (biggest drop-off)

**Decision (Dec 2026):** Keep **Email OTP** as the primary verification method for now. Phone OTP / WhatsApp OTP deferred to a later phase (cost + setup).

- [x] Email OTP login as clear primary option (password remains available)
- [x] Register keeps name + email OTP + phone + city (phone still required for payments/Cashfree)
- [x] Guest emergency request without account (already live)
- [x] Guest status lookup by phone + request id
- [x] Guest emergency requests auto-link when user later logs in with matching phone
- [x] Stronger “Continue with this number” after guest emergency success (pre-fills phone on register)
- [x] Forgot password path stays short and clear (already Email OTP based)
- [x] Never block Help / 112 / support call behind login (already visible on emergency + help)

### Phase UX-B — Book flow + Active visit
- 3 steps max — Service → Place & time → Pay
- [x] Service cards with 1-line “when to use” (e.g. Queue = token counter only)
- Smart defaults — last hospital, last city, next morning 9:00
- [x] Time slots chips instead of free typing; Today / Tomorrow quick buttons
- Availability check early (“Associates free in this city?”)
- Price always visible while changing hours/time
- [x] Coupon field collapsed by default (“Have a code?”)
- [x] Pay failure → Retry same order without re-entering form
- [x] UPI / preferred method remember (device preference for UPI/Card/NetBanking)
- [x] Booking summary card before pay (hospital, time, amount, what’s included)
- [x] Post-pay success — one screen: status, Call support (ETA when assigned still follows assignment)
- [x] Single “Active visit” card on top of My bookings — status, associate name, call button
- [x] Timeline UI — Paid → Assigned → On the way → Ongoing → Done
- [x] Chat only when assigned — hide empty chat earlier (already gated on accepted+)
- [x] Reschedule quick chips + fee/rules one line
- [x] Cancel reason chips + refund status text for unpaid cancels

### Phase UX-C — Emergency + Admin speed + Email notices
- One-tap from lock-screen widget / app shortcut (Android)
- Pre-fill phone from device if permission given
- Optional GPS pin for pickup (when location permission exists)
- “Someone else is patient” — patient name ≠ contact phone, labeled clearly
- [x] Duplicate-request guard — “You already sent one 2 min ago — call support or wait”
- [x] ETA language — “Typical admin callback: 5–15 min” (honest range)
- [x] Email status notices on change (pending / called / confirmed / rejected) — no SMS
- [x] Missed-call style fallback — “called” email includes support number
- [x] Guest ambulance queue sorted by newest, with Click-to-call
- [x] Status in one tap — Called / Confirmed / Rejected (+ email notice feedback)
- [x] Auto-email when admin status changes (same templates as patient email)
- [x] Duplicate phone highlight if same number spam-requests
- City filter default to high-volume cities
- [x] Same guest emergency on website header/home (not only app)
- Same phone OTP story on web dashboard login (deferred with Phone OTP)

### Phase UX-D — Onboarding + Trust + Consistency
- [x] 3-screen onboarding — What we do / What we don’t (no clinical care) / How to get help in under a minute
- [x] Home choice first — two big actions only: Book hospital help | Ambulance / urgent
- [x] Skip account messaging on first screen — “You can request urgent help without signing up”
- City once — ask city early; reuse on every form
- Saved “I need help for someone else” toggle from day one
- Family share link — read-only status page for relative (no app install)
- Local reminder 2h and 30m before (default ON) — 24h/2h already scheduled on device
- Deep links — careassociate.in/emergency, /book, /booking/:id
- PWA “Add to Home Screen” prompt for repeat patients
- [x] Footer line on book + emergency — “Not a hospital. Not 112. Non-medical help.”
- What’s included / not included on each service (1 expand)
- Price disputes — “Final charge after visit” rules in plain English
- Document vault only after first successful booking (less early clutter)
- Fewer tabs for new patients — Book, Emergency, My bookings, Help, Account; rest under “More”
- [x] Skeleton loaders instead of empty flash on slow network (My bookings)
- [x] Queue API errors with “Retry” not only a toast (My bookings)
- Idempotent pay already partly there — show “Payment already started” clearly
- [x] Server health soft banner if API down (“You can still call support / 112”)

### Associate (helper) workflow polish
- Job card = accept in one tap with hospital map link
- Navigate + Call patient always on active job
- Check-in / check-out big buttons only on visit day
- Earnings today on home, not buried
- Training lock explained with “complete X to unlock jobs”
- Offline-friendly job list cache if network drops at hospital

---

## Phase A — Core experience and operational reliability

- [x] Patient booking detail page
- [x] Helper job detail and acceptance checklist
- [x] Admin overview dashboard
- [x] Admin user search and role filters
- [x] Admin user detail and verification actions
- [x] Admin booking search, status filters and detail page
- [ ] Device-level regression testing for patient/helper/admin roles
- [ ] Verify notification delivery on physical Android devices
- [ ] Add explicit empty/error/retry states to every data-driven screen

## Phase B — Patient experience

- [x] Family profiles
- [x] Saved hospitals
- [x] Favourite Care Associates
- [x] Booking history and repeat booking
- [x] Booking chat and location view where the booking state permits
- [x] Booking reschedule workflow with 24-hour cutoff, two-change limit and assigned-helper conflict checks
- [x] Family-member booking requires explicit consent confirmation and stores a consent timestamp
- [x] Patient document vault with authenticated private image upload/download/delete, owner-only access and optional expiry metadata/reminders
- [x] On-device appointment reminders at 24 hours and 2 hours before paid upcoming bookings (respects notification preferences); [ ] follow-up reminders
- [x] Visit checklist and digital handover with helper-only updates and patient read access
- [ ] Invoice/receipt history and downloadable receipts
- [x] Support ticket lifecycle and complaint tracking (patient/helper inbox, admin queue, replies and status transitions)
- [ ] Accessibility preferences and senior-friendly mode

## Phase C — Helper experience

- [x] Availability toggle and leave calendar
- [x] Job discovery, search and job details
- [x] Verified/available guards before accepting a job
- [x] Duty start/end and location tracking
- [x] ETA sharing and booking chat
- [x] Earnings view
- [x] Detailed helper payout history with pending/paid/failed status and transfer references
- [x] Downloadable payout statements (authenticated, helper-scoped CSV export)
- [x] Helper document status centre with private upload, owner-only access, admin approve/reject review and optional expiry reminders
- [x] Five non-clinical training modules with server-graded quizzes and persisted completion progress
- [x] Admin work-hour and attendance reports with date/city filtering and CSV export
- [x] Helper rating/performance history with review feed from completed bookings
- [x] Verified-helper referral codes, referral tracking, admin qualification and manual incentive payout ledger
- [x] Helper safety check-in/check-out records during active duties; [ ] automated escalation workflow

## Phase D — Admin and business operations

- [x] User verification and Aadhaar review
- [x] Booking operations list and detail
- [x] Refund workflow integration
- [x] Payout reconciliation and payout status
- [x] Incident management and audit trail
- [x] Emergency request management
- [x] Overview metrics and searchable operational lists
- [x] Admin service catalogue editor (service visibility, title and description); [ ] dynamic pricing editor
- [x] Manual helper assignment with city, verification, availability, leave and active-booking conflict checks
- [x] Complaint/ticket management (role-scoped tickets, admin replies, status filters and persistent alerts)
- [x] City and hospital operations reports with date-range and city filters
- [x] Exportable operations CSV report with spreadsheet formula-injection escaping
- [x] Exportable finance reports with date/city filtering and formula-safe CSV
- [x] Admin role/permission matrix with restricted staff accounts and server-side section permission enforcement
- [ ] Refund and payout exception queue

## Phase E — Platform capabilities

- [x] Production API health check
- [x] Role-based API authorization foundation
- [x] Booking chat and location APIs
- [x] In-app notification centre with recipient-scoped inbox, unread count, mark-read, mark-all-read and delete
- [x] Persist booking and emergency-request alerts for in-app delivery; retain Expo push delivery
- [x] Push notification preferences and delivery audit (provider outcomes, skipped and failed attempts)
- [ ] Multi-language completion across all screens
- [ ] Security/privacy review and data retention controls
- [x] Persistent Mongo-backed rate limits for login, registration, payment creation and booking chat; [ ] broader suspicious activity monitoring
- [x] Support ticket and private document route/schema tests; [ ] Automated API integration tests for all critical flows
- [x] Authenticated render-crash reporting with sensitive-string redaction, app version/platform metadata, admin review and 90-day retention; [ ] native crash/Sentry integration

## Phase F — Integrations and expansion

- [ ] Hospital directory and verified hospital partnerships
- [ ] Hospital queue/token integration (only with a partner data source)
- [ ] Hospital appointment integrations
- [ ] Subscription packages and recurring bookings
- [ ] Coupon campaigns (referral and incentive ledger is implemented separately)
- [ ] Multi-hospital visit planner
- [ ] Advanced demand, retention and service-quality analytics

## Completion rule

A planned item is complete only when:
1. The backend endpoint/model and access control exist where required.
2. The mobile UI handles loading, success, empty and failure states.
3. API tests cover authorization and validation.
4. The Android build and relevant end-to-end flow pass.
5. The feature is verified against the deployed API without using real patient data for test fixtures.
