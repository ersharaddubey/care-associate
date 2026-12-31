# Historical update notes

> This is an archived implementation log, not a current feature/status checklist. It contains references to the former `client/` app and files that no longer exist. For the current repository structure and verified cleanup status, see `docs/CLEANUP_NOTES.md`; for current product scope, see `README.md` and `FEATURE_ROADMAP.md`.

## Infra / security fixes (Dec 2026 audit)

- Generated missing `client/og-image.png`.
- Added `package-lock.json` for `client`, `server`, and `mobile-app` (CI `npm ci` now works).
- Synced legal pages from `docs/` → `client/` (and templates).
- Admin staff: unmapped `/api/admin/*` routes now **deny** by default (previously defaulted to `dashboard`).
- Cashfree webhook: reject timestamps older than 10 minutes (replay protection).
- Auth rate limits key on phone/email + IP when the body supplies them (less false blocking behind NAT).
- Payload-too-large (413) now returns a clear message about compressing photos before upload.
- `mobile-check.yml`: removed `contents: write` and lockfile auto-commit (lockfile is committed).
- Removed dead `docs/archive/mobile-patches/`.
- README: fixed outdated `API_PORT` instructions.

Still open from audit: company details in `site.config.json`, JWT invalidation on password reset, release signing for Play Store, App.js split, remaining UX pending points (16, 17, 19, 20, 31, 34–42).

---

Status of the 64 points from the review: **28 done, 8 partly done, 28 pending** (refreshed after CoachMark / Stepper / Rewards / Help links).
## What changed in this version

- `server/tabs.js`, `PUT /api/me/preferences`, new user fields `needs`, `uiMode`, `onboarded`; `GET /api/me` returns `visibleFeatures`.
- Website dashboard: Welcome picker, Simple/Full toggle, "Aur features" panel, filtered sidebar.
- Mobile app: same Welcome picker, filtered menu, Profile > "Aapka dashboard", Help FAQ, price and documents on service pages.
- `GET /api/pricing`: one source for rates (booking screen and Help no longer hardcode them).
- New accounts start in Simple mode; existing accounts stay on the full menu until they choose.

## Point status

| # | Point | Status | Note |
|---|---|---|---|
| 1 | Intent-based tabs (website + app) | ✅ Done | server/tabs.js, web main.jsx, App.js |
| 2 | Bottom bar me Help/Alerts | ✅ Done | Bottom bar ab 4 items: Home, My bookings, Help, Profile. Alerts header bell me |
| 3 | "Booking System" ka naam | ✅ Done | Ab "My bookings" |
| 4 | Safety tab ka naam "Report" tha | ✅ Done | Ab "Safety" |
| 5 | "Visit" tab ka naam/condition | ✅ Done | Naam "Hospital visit checklist"; sirf accepted / on_the_way / ongoing booking me dikhta hai |
| 6 | Tabs ke alag icons | ✅ Done | Har tab/service id ka apna icon (app me koi do icon same nahi) |
| 7 | Alerts ko bell icon | ✅ Done | Header me bell + unread count (60 sec me refresh) |
| 8 | Emergency floating button | ✅ Done | Lal floating button "Emergency / 112 call karo"; dabane par sheet khulti hai |
| 9 | Donate/Rewards ko "More" me | ✅ Done | Simple mode me "Aur features" ke neeche |
| 10 | Tabs ke groups | ✅ Done | App drawer: Main, Meri jankari, Madad, Aur (admin ke liye apne groups) |
| 11 | 3-step welcome flow | ✅ Done | Kaam chuno → city/hospital → ho gaya (app + website) |
| 12 | Role chips ki line | ✅ Done | "Mujhe madad chahiye" / "Main madad karna chahta hoon" (app + website) |
| 13 | Admin chip public login me | ✅ Done | Public form se hata diya. Website: sirf /admin/. App: logo ko 1.5 sec dabake rakhein |
| 14 | Bhasha register ke waqt | ✅ Done | Ab register form me hi (English / हिन्दी); welcome se hata di |
| 15 | Phone vs email ki line | ✅ Done | Register aur login dono par ek line |
| 16 | Associate registration steps | ⬜ Pending |  |
| 17 | Masked Aadhaar ka note | ⬜ Pending |  |
| 18 | Associate approval checklist | 🟡 Partly | Simple mode me unapproved ko Documents+Training dikhte hain; checklist card baaki |
| 19 | Referral field label | ⬜ Pending |  |
| 20 | Guest booking resume message | ⬜ Pending |  |
| 21 | Help tab FAQ (app) | ✅ Done | 8 sawal, live rates ke saath |
| 22 | Service page par price | ✅ Done | GET /api/pricing se |
| 23 | Service par zaroori documents | ✅ Done | 7 services ke liye |
| 24 | Kitna time lagta hai | 🟡 Partly | Honest note likha; asli time estimate data chahiye |
| 25 | Token vs hourly explanation | 🟡 Partly | Service page par; booking form me line baaki |
| 26 | Coach-marks | ✅ Done | CoachMark.js — Book, Bookings, Family, Rewards, Help, Jobs (first visit only) |
| 27 | Har tab ka subtitle | 🟡 Partly | "Aur features" me 1-line help; har page ka subtitle baaki |
| 28 | Booking status stepper | ✅ Done | BookingStepper.js on every BookingCard |
| 29 | Rewards explainer | ✅ Done | RewardsExplainer.js on booking + ReferralCentre |
| 30 | Coupon vs referral reward | ✅ Done | Separate hints + explainer on booking form |
| 31 | Hindi videos | ⬜ Pending | Content chahiye |
| 32 | Website screenshots Help me | 🟡 Partly | Help me how-it-works / FAQ / for-associates links add |
| 33 | Default BHU/Varanasi | 🟡 Partly | App theek; website ka city default baaki |
| 34 | Searchable hospital dropdown | ⬜ Pending |  |
| 35 | Booking summary card | ⬜ Pending |  |
| 36 | Refund policy summary | ⬜ Pending |  |
| 37 | Payment fail buttons | ⬜ Pending |  |
| 38 | After-booking screen (app) | ⬜ Pending |  |
| 39 | Home par Dobara book karein | ⬜ Pending |  |
| 40 | Associate rating booking se pehle | ⬜ Pending |  |
| 41 | Night rate warning | ⬜ Pending |  |
| 42 | Family consent ka kaaran | ⬜ Pending |  |
| 43 | Associate ka simple menu | ✅ Done | Unapproved: Documents+Training; approved: Calendar, Earnings, Visit |
| 44 | Training complete hone par hide | ✅ Done | Approved associate ke menu se Training hat jaata hai |
| 45 | Commission explainer | ⬜ Pending |  |
| 46 | Job accept checklist reason | ⬜ Pending |  |
| 47 | Calendar ko "Availability" | ✅ Done | App me |
| 48 | Payout explainer | ⬜ Pending |  |
| 49 | Admin tabs groups (app) | ⬜ Pending |  |
| 50 | Admin "Aaj kya karna hai" | ⬜ Pending |  |
| 51 | Admin "View as" preview | ⬜ Pending | Abhi sirf user khud Simple/Full badal sakta hai |
| 52 | Staff role templates | ⬜ Pending |  |
| 53 | Admin ko user ka needs dikhna | 🟡 Partly | Data save ho raha hai; admin UI baaki |
| 54 | Tab usage analytics | ⬜ Pending |  |
| 55 | README folder names | ✅ Done |  |
| 56 | Roadmap vs README (GPS) | ✅ Done | Decision closed: no device GPS; city+hospital matching only |
| 57 | App.js ko todna | ⬜ Pending | Bada refactor, alag step |
| 58 | Purane patch files | ✅ Done | docs/archive/mobile-patches/ me |
| 59 | google-services.json check | ⬜ Pending | Aap Firebase console me API key restriction dekhein |
| 60 | UI tests tab visibility ke | ✅ Done | tabs.test.js + tab-visibility.test.js against real server/tabs.js |
| 61 | Hindi translation poori | ⬜ Pending |  |
| 62 | Senior-friendly mode | 🟡 Partly | SeniorModeProvider + Profile toggle; full font scale pass pending |
| 63 | Receipt history | ⬜ Pending |  |
| 64 | Empty/error/retry states | 🟡 Partly | EmptyState on bookings, documents, support, jobs; rest pending |

## Is version me kya badla (navigation, 10 points)

- Mobile app (`mobile-app/App.js`): Patient 12 tabs se 10, Associate 14 se 13. Alerts aur Emergency ab tab nahi hain.
- Bottom bar: Home, My bookings, Help, Profile. Associate me "Help" = Support screen, Admin me "Support".
- Header: bell icon + unread count (`GET /api/notifications?limit=1` ka `unreadCount`).
- Emergency: har screen par lal button (guest, patient, associate). Sheet me "112 call karo"; patient ko ambulance request ka link, associate ko Safety / Complaint ka link.
- "Safety" ka naam ab "Safety / Complaint". Website nav me bhi.
- "Hospital visit checklist" sirf tab dikhta hai jab koi booking accepted / on_the_way / ongoing ho (`GET /api/bookings/mine` se).
- Rewards aur Donate drawer me "Aur" ke neeche (band rehta hai, tap karke khulta hai).
- Website (`client`): sirf naam badle (Safety / Complaint, Help, Hospital visit checklist). Bell, Emergency button aur groups website me abhi nahi daale.
- Server me koi badlaav nahi.

## Is version me kya badla (sign-up, 5 points)

- Welcome flow 3 step ka: kaam → city/hospital → ho gaya. City `user.city` me, hospital `savedHospitals` me save hota hai (`PUT /api/me/preferences` ab `city` aur `hospital` leta hai).
- Register: role cards me ek line ka matlab; language (English / हिन्दी) register form me, server `language` save karta hai.
- Admin: website par admin form sirf `/admin/` par. `?role=admin` / `?next=cms` se public page par ab nahi khulta. App me Admin chip aur "Admin login" button hata diye; admin ko logo 1.5 sec dabake rakhna hota hai.
- Phone/email: app login par "code email par aayega, mobile se login nahi hota"; website login par "email ya mobile, koi ek".
- **Bug fix:** app ke register form me password field nahi tha, jabki server register par password (8 se 72 characters) maangta hai. Field jod diya.
- Language abhi sirf save hoti hai. Poora Hindi translation baaki hai (point 61).
- 3 naye server tests (`cleanPlace`, `cleanLanguage`).

## Not tested

The mobile app and website were compile-checked and the server tests pass (72, including 5 new tab-rule tests), but nothing was run on a real device or in a browser. This navigation update was only syntax-checked (esbuild) and checked for duplicate icons, not run on a device either. Please test: new patient (token only), new patient (report + companion), existing patient (Skip), new associate before and after approval.


## Associate + Admin panel clean-up (points 43-54)

Web dashboard and API only (the mobile app still uses its own menu).

| # | Change | Where |
| --- | --- | --- |
| 43 | Associate day one = Jobs, My jobs, Profile, Support; Documents/Training/Earnings unlock later | `server/tabs.js` |
| 44 | Training hides when complete and moves into Performance | `server/tabs.js`, `client/src/main.jsx`, `associate-tools.jsx` |
| 45 | Earnings shows commission % and ₹ per booking (from `PLATFORM_COMMISSION_BPS`) | `server/phase4.js`, `associate-tools.jsx` |
| 46 | Accept checklist with reasons | `server/eligibility.js`, `GET /api/bookings/:id/eligibility` |
| 47 | "Availability" with a simple toggle | `associate-tools.jsx` |
| 48 | Payout explainer (manual UPI transfer) | `associate-tools.jsx`, `PAYOUT_SCHEDULE_NOTE` |
| 49 | Admin menu groups | `client/src/main.jsx` |
| 50 | "Aaj kya karna hai" card | `server/adminTools.js`, `admin-tools.jsx` |
| 51 | View as | `GET /api/admin/users/view-as`, `main.jsx` |
| 52 | Role templates (Support / Finance staff) | `server/adminRoles.js` |
| 53 | Needs filter ("Token / Queue: 120") | `GET /api/admin/users`, `needs-summary` |
| 54 | Tab usage analytics | `TabUsage` model, `/api/analytics/tab` |

Existing associates already on the full menu keep it until they switch to the simple view. New associates start in simple mode.
