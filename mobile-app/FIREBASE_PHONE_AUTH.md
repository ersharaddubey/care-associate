# Firebase Phone Authentication (Android)

## What was implemented

1. **Client** (`phoneAuth.js` + Auth UI)
   - `signInWithPhoneNumber` via `@react-native-firebase/auth`
   - Login / Register chips: **Phone SMS** | Email code | Password
   - After SMS verify → Firebase ID token → `POST /api/auth/phone/firebase`

2. **Server** (`phoneAuth.js`)
   - Firebase Admin verifies ID token (`phone_number` claim required)
   - Login: find user by phone, issue app JWT
   - Register: create user (name + phone + city; email optional)
   - Status: `GET /api/auth/phone/status`

## Firebase Console checklist

1. Project `care-associate` → Authentication → Sign-in method → **Phone** → Enable
2. Project Settings → Your apps → Android `com.careassociate.app`
3. Add **SHA-1** and **SHA-256** (debug keystore + Play App Signing)
4. Download / keep `google-services.json` in `mobile-app/`
5. Create a **service account** (Firebase Admin SDK) and put credentials on the API server:
   - `FIREBASE_SERVICE_ACCOUNT_JSON=...` **or**
   - `FIREBASE_PROJECT_ID` + `FIREBASE_CLIENT_EMAIL` + `FIREBASE_PRIVATE_KEY`

## Build (Expo Go will NOT work)

```bash
cd mobile-app
npm install
npx expo prebuild
npx expo run:android
```

## Test numbers

Firebase Console → Authentication → Phone → Phone numbers for testing  
Add a test number + fixed code for CI / emulator without SMS cost.

## Security

- Never trust client-only “OTP ok” flags; always verify ID token on server.
- Rate limit is applied on `/api/auth/phone/firebase`.
