/**
 * Firebase Phone Authentication (Android / Expo dev build)
 *
 * Requires a native development build (Expo Go is not supported):
 *   npx expo prebuild && npx expo run:android
 *
 * Firebase console setup:
 * 1. Enable Phone provider under Authentication
 * 2. Add SHA-1 / SHA-256 of your Android signing key (debug + Play App Signing)
 * 3. google-services.json already present for com.careassociate.app
 */
import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const PREF_KEY = 'ca_preferred_auth'; // 'phone' | 'email'

export function toE164India(input) {
  const d = String(input || '').replace(/\D/g, '');
  if (d.length === 12 && d.startsWith('91')) return '+' + d;
  if (d.length === 11 && d.startsWith('0')) return '+91' + d.slice(-10);
  if (d.length === 10) return '+91' + d;
  if (String(input || '').trim().startsWith('+') && d.length >= 10) return '+' + d;
  return '';
}

export function tenDigit(input) {
  const d = String(input || '').replace(/\D/g, '');
  return d.slice(-10);
}

let authModule = null;
let initError = null;

export function isNativePhoneAuthAvailable() {
  if (Platform.OS !== 'android') return false;
  try {
    // eslint-disable-next-line global-require, import/no-extraneous-dependencies
    require('@react-native-firebase/app');
    // eslint-disable-next-line global-require, import/no-extraneous-dependencies
    require('@react-native-firebase/auth');
    return true;
  } catch (e) {
    initError = e;
    return false;
  }
}

function getAuth() {
  if (authModule) return authModule;
  // eslint-disable-next-line global-require, import/no-extraneous-dependencies
  const auth = require('@react-native-firebase/auth').default;
  authModule = auth();
  return authModule;
}

/**
 * Start phone OTP. Returns confirmation object used by confirmPhoneOtp.
 * @param {string} phoneInput 10-digit or +91...
 */
export async function startPhoneOtp(phoneInput) {
  if (Platform.OS !== 'android') {
    throw new Error('Phone OTP is available on the Android app only.');
  }
  if (!isNativePhoneAuthAvailable()) {
    throw new Error(
      'Phone OTP needs a native Android build (not Expo Go). Run: npx expo prebuild && npx expo run:android. ' +
      (initError && initError.message ? '(' + initError.message + ')' : '')
    );
  }
  const e164 = toE164India(phoneInput);
  if (!e164 || e164.length < 12) {
    throw new Error('Enter a valid 10-digit Indian mobile number.');
  }
  const auth = getAuth();
  // Android auto-handles Play Integrity / SafetyNet / reCAPTCHA via native SDK
  const confirmation = await auth.signInWithPhoneNumber(e164);
  return { confirmation, e164, phone: tenDigit(e164) };
}

/**
 * Confirm SMS code and return Firebase ID token.
 */
export async function confirmPhoneOtp(confirmation, code) {
  if (!confirmation || typeof confirmation.confirm !== 'function') {
    throw new Error('Request an OTP first.');
  }
  const otp = String(code || '').trim();
  if (!/^\d{6}$/.test(otp)) {
    throw new Error('Enter the 6-digit SMS code.');
  }
  const cred = await confirmation.confirm(otp);
  const user = cred && (cred.user || getAuth().currentUser);
  if (!user) throw new Error('Phone verification failed.');
  const idToken = await user.getIdToken(true);
  return {
    idToken,
    uid: user.uid,
    phone: tenDigit(user.phoneNumber || ''),
    e164: user.phoneNumber || '',
  };
}

export async function signOutFirebase() {
  try {
    if (!isNativePhoneAuthAvailable()) return;
    await getAuth().signOut();
  } catch (e) { /* ignore */ }
}

export async function getPreferredAuth() {
  try {
    return (await AsyncStorage.getItem(PREF_KEY)) || 'phone';
  } catch (e) {
    return 'phone';
  }
}

export async function setPreferredAuth(mode) {
  try {
    await AsyncStorage.setItem(PREF_KEY, mode === 'email' ? 'email' : 'phone');
  } catch (e) { /* ignore */ }
}
