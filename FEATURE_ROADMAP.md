# Care Associate Product Roadmap

This roadmap separates implemented workflows from planned work. A UI screen is not considered complete until its API, authorization, error/loading states, and end-to-end tests are also in place.

**Color / background / theme combination remains unchanged** — all UI work must preserve the existing soft-glass theme, palette and visual language.

**Auth (Dec 2026):** **Firebase Phone Authentication (SMS OTP)** is available on Android native builds as a primary login/register path. **Email OTP** remains supported. Password remains optional. Server verifies Firebase ID tokens via Firebase Admin.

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
- Email OTP login / register / password reset (mobile number is never used for OTP)

---

## Priority UX Acceleration (build order)

These items are ordered for maximum drop-off reduction and speed. Implement in sequence A → D.

### Phase UX-A — Auth + Guest path (biggest drop-off)

- [x] **Email OTP** login as clear primary option (password remains available)
- [x] Register uses **email OTP** + name + phone + city (phone for contact/payments only — not OTP)
- [x] Guest emergency request without account (already live)
- [x] Guest status lookup by phone + request id
- [x] Guest emergency requests auto-link when user later logs in with matching phone
- [x] Stronger “Continue with this number” after guest emergency success (pre-fills phone on register)
- [x] Forgot password path stays short and clear (Email OTP based)
- [x] Never block Help / 112 / support call behind login (already visible on emergency + help)
- [x] Firebase Phone OTP (Android) — client `@react-native-firebase/auth` + server `POST /api/auth/phone/firebase`
- [ ] WhatsApp OTP — not planned
- [x] Email OTP still supported as alternate channel

### Phase UX-B — Book flow + Active visit

- [x] 3 steps max — Service → Place & time → Pay (structure in place)
- [x] Service cards with 1-line “when to use”
- [x] Smart defaults — last hospital, last city, next morning 09:00 (persisted via `ca_last_booking_place`)
- [x] Time slots chips; Today / Tomorrow quick buttons
- [x] Availability check early (“Associates free in this city?”) — surface earlier in the form
- [x] Price always visible while changing hours/time (partial; keep sticky while editing)
- [x] Coupon field collapsed by default (“Have a code?”)
- [x] Pay failure → Retry same order without re-entering form
- [x] “Payment already started” clear message on idempotent pay
- [x] UPI / preferred payment method remember across sessions (UPI/Card/NetBanking device preference)
- [x] Booking summary card before pay (hospital, time, amount, what’s included)
- [x] Post-pay success — one screen: status, Call support (ETA when assigned)
- [x] Single “Active visit” card on top of My bookings — status, associate name, call button
- [x] Timeline UI — Paid → Assigned → On the way → Ongoing → Done
- [x] Chat only when assigned
- [x] Reschedule quick chips + fee/rules one line
- [x] Cancel reason chips + refund status text for unpaid cancels

### Phase UX-C — Emergency + Admin speed + Email notices

- [ ] One-tap from lock-screen widget / app shortcut (Android)
- [ ] Pre-fill phone from device if permission given
- [x] Optional GPS pin for pickup (when location permission exists)
- [x] “Someone else is patient” — toggle + labeled patient name ≠ contact phone
- [x] Duplicate-request guard — “You already sent one 2 min ago — call support or wait”
- [x] ETA language — “Typical admin callback: 5–15 min”
- [x] Email status notices on change (pending / called / confirmed / rejected) — **email, not SMS**
- [x] Missed-call style fallback — “called” email includes support number
- [x] Guest ambulance queue sorted by newest, with Click-to-call
- [x] Status in one tap — Called / Confirmed / Rejected
- [x] Auto-email when admin status changes
- [x] Duplicate phone highlight if same number spam-requests
- [ ] City filter default to high-volume cities (admin)
- [x] Same guest emergency on website header/home
- [ ] Phone OTP on web dashboard login — **not applicable** (Email OTP only)

### Phase UX-D — Onboarding + Trust + Consistency

- [x] 3-screen onboarding — What we do / What we don’t / How to get help in under a minute
- [x] Home choice first — Book hospital help | Ambulance / urgent
- [x] Skip account messaging on first screen — urgent help without signing up
- [x] City reuse — last city from booking/emergency + profile city prefilled
- [x] Saved “I need help for someone else” toggle on emergency form
- [x] Family share link — read-only status page for relative (no app install)
- [x] Local reminder 30m before (default ON) — 24h/2h already scheduled
- [x] Deep links — careassociate.in/emergency, /book, /booking/:id
- [ ] PWA “Add to Home Screen” prompt for repeat patients
- [x] Footer line on book + emergency — “Not a hospital. Not 112. Non-medical help.”
- [x] What’s included / not included on each service
- [x] Price disputes — “Final charge after visit” rules in plain English
- [x] Document vault only after first successful booking
- [ ] Fewer tabs for new patients — Book, Emergency, My bookings, Help, Account; rest under “More”
- [x] Skeleton loaders instead of empty flash on slow network (My bookings)
- [x] Queue API errors with “Retry” not only a toast (My bookings)
- [x] Idempotent pay — “Payment already started” clearly
- [x] Server health soft banner if API down (“You can still call support / 112”)

### Associate (helper) workflow polish

- [x] Job card = accept in one tap with hospital map link
- [x] Navigate + Call patient always on active job
- [ ] Check-in / check-out big buttons only on visit day
- [x] Earnings today on home, not buried
- [x] Training lock explained with “complete X to unlock jobs”
- [x] Offline-friendly job list cache if network drops at hospital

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
- [x] On-device appointment reminders at 24 hours and 2 hours before paid upcoming bookings; [x] 30-minute follow-up reminder
- [x] Visit checklist and digital handover with helper-only updates and patient read access
- [ ] Invoice/receipt history and downloadable receipts
- [x] Support ticket lifecycle and complaint tracking
- [ ] Accessibility preferences and senior-friendly mode

## Phase C — Helper experience

- [x] Availability toggle and leave calendar
- [x] Job discovery, search and job details
- [x] Verified/available guards before accepting a job
- [x] Duty start/end and location tracking
- [x] ETA sharing and booking chat
- [x] Earnings view
- [x] Detailed helper payout history with pending/paid/failed status and transfer references
- [x] Downloadable payout statements
- [x] Helper document status centre
- [x] Five non-clinical training modules with server-graded quizzes
- [x] Admin work-hour and attendance reports
- [x] Helper rating/performance history
- [x] Verified-helper referral codes and incentive ledger
- [x] Helper safety check-in/check-out records; [ ] automated escalation workflow

## Phase D — Admin and business operations

- [x] User verification and Aadhaar review
- [x] Booking operations list and detail
- [x] Refund workflow integration
- [x] Payout reconciliation and payout status
- [x] Incident management and audit trail
- [x] Emergency request management
- [x] Overview metrics and searchable operational lists
- [x] Admin service catalogue editor; [ ] dynamic pricing editor
- [x] Manual helper assignment with conflict checks
- [x] Complaint/ticket management
- [x] City and hospital operations reports
- [x] Exportable operations CSV
- [x] Exportable finance reports
- [x] Admin role/permission matrix
- [ ] Refund and payout exception queue

## Phase E — Platform capabilities

- [x] Production API health check
- [x] Role-based API authorization foundation
- [x] Booking chat and location APIs
- [x] In-app notification centre
- [x] Persist booking and emergency-request alerts; Expo push delivery
- [x] Push notification preferences and delivery audit
- [ ] Multi-language completion across all screens
- [ ] Security/privacy review and data retention controls
- [x] Persistent Mongo-backed rate limits; [ ] broader suspicious activity monitoring
- [x] Support ticket and private document route/schema tests; [ ] Automated API integration tests for all critical flows
- [x] Authenticated render-crash reporting; [ ] native crash/Sentry integration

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
