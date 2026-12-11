# Role-based login & register options (mobile)

## What changed in `App.js`

1. **Care Associate login shows associate UI only**
   - After successful login, the app opens the role home tab:
     - helper → `jobs`
     - patient → `new`
   - Clears any leftover patient service-page state so associates never see patient booking screens.

2. **Register screen extra options**
   - **Become a sponsor** → opens https://careassociate.in/company/
   - **Admin panel** → opens https://careassociate.in/admin
   - These are separate web panels (not in-app roles). Public app registration remains Patient + Care Associate only.

3. **Login hint**
   - Shows which feature set will open based on the selected account type chip.

## How to verify

1. Register/login as **Care Associate** (select that chip before sign-in).
2. You should land on **Jobs** and see associate tabs (Jobs, My jobs, Profile, …), not patient Book flow.
3. Open **Create account** → **Other options** → Sponsor / Admin links open the web panels.
