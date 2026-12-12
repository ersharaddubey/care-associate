/**
 * Firebase Phone Authentication (server side)
 *
 * Client verifies the phone via Firebase Auth (SMS OTP).
 * Server verifies the Firebase ID token, then issues the app JWT.
 *
 * Required env (one of):
 * 1) FIREBASE_PROJECT_ID + FIREBASE_CLIENT_EMAIL + FIREBASE_PRIVATE_KEY
 * 2) GOOGLE_APPLICATION_CREDENTIALS pointing to a service-account JSON
 * 3) FIREBASE_SERVICE_ACCOUNT_JSON (full JSON string)
 */
const admin = require('firebase-admin');
const bcrypt = require('bcryptjs');
const crypto = require('crypto');
const { User, Referral } = require('./models');
const { sendError } = require('./errors');

let initTried = false;
let initError = null;

function clean(v, max = 200) {
  return String(v || '').trim().slice(0, max);
}

function digitsOnly(v) {
  return String(v || '').replace(/\D/g, '');
}

/** Normalize to Indian mobile storage form: last 10 digits preferred; keep leading + for E.164 match helpers. */
function normalizePhone(input) {
  const raw = clean(input, 20);
  const d = digitsOnly(raw);
  if (d.length === 12 && d.startsWith('91')) return d.slice(-10);
  if (d.length === 11 && d.startsWith('0')) return d.slice(-10);
  if (d.length >= 10) return d.slice(-10);
  return d;
}

function e164India(tenDigit) {
  const d = digitsOnly(tenDigit).slice(-10);
  return d.length === 10 ? ('+91' + d) : '';
}

function initFirebaseAdmin() {
  if (admin.apps.length) return admin.app();
  if (initTried && initError) throw initError;
  initTried = true;
  try {
    if (process.env.FIREBASE_SERVICE_ACCOUNT_JSON) {
      const json = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_JSON);
      return admin.initializeApp({ credential: admin.credential.cert(json) });
    }
    if (process.env.FIREBASE_PROJECT_ID && process.env.FIREBASE_CLIENT_EMAIL && process.env.FIREBASE_PRIVATE_KEY) {
      const privateKey = String(process.env.FIREBASE_PRIVATE_KEY).replace(/\\n/g, '\n');
      return admin.initializeApp({
        credential: admin.credential.cert({
          projectId: process.env.FIREBASE_PROJECT_ID,
          clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
          privateKey,
        }),
      });
    }
    if (process.env.GOOGLE_APPLICATION_CREDENTIALS) {
      return admin.initializeApp({ credential: admin.credential.applicationDefault() });
    }
    // Project id only (limited); still try applicationDefault for Cloud environments
    if (process.env.FIREBASE_PROJECT_ID) {
      return admin.initializeApp({
        credential: admin.credential.applicationDefault(),
        projectId: process.env.FIREBASE_PROJECT_ID,
      });
    }
    const err = new Error('Firebase Admin is not configured. Set FIREBASE_SERVICE_ACCOUNT_JSON or FIREBASE_PROJECT_ID + FIREBASE_CLIENT_EMAIL + FIREBASE_PRIVATE_KEY.');
    initError = err;
    throw err;
  } catch (e) {
    initError = e;
    throw e;
  }
}

async function verifyIdToken(idToken) {
  initFirebaseAdmin();
  const decoded = await admin.auth().verifyIdToken(String(idToken || ''), true);
  if (!decoded || !decoded.uid) throw new Error('Invalid Firebase token.');
  // Phone sign-in should carry a phone_number claim
  const phone = decoded.phone_number || '';
  if (!phone) throw new Error('Firebase token is not from phone authentication.');
  return decoded;
}

function mountPhoneAuthRoutes(app, { sign, pub, rateLimit, wrap }) {
  app.use('/api/auth/phone/firebase', rateLimit({
    scope: 'phone-firebase',
    limit: 20,
    windowMs: 15 * 60 * 1000,
    keyFrom: (r) => (r.body && (r.body.phone || r.body.idToken || '')).toString().slice(0, 40),
  }));

  /**
   * POST /api/auth/phone/firebase
   * body: {
   *   idToken: string (required) — Firebase ID token after SMS OTP success
   *   purpose: 'login' | 'register' (default login)
   *   // register fields:
   *   name, city, role, email?, password?, upiId?, referralCode?, hospitalCoverage?
   * }
   */
  app.post('/api/auth/phone/firebase', wrap(async (req, res) => {
    const idToken = clean(req.body.idToken, 4096);
    if (!idToken) return res.status(400).json({ error: 'Firebase ID token is required.' });

    let decoded;
    try {
      decoded = await verifyIdToken(idToken);
    } catch (e) {
      const msg = (e && e.message) || 'Firebase token verification failed.';
      return res.status(401).json({ error: msg.includes('not configured') ? msg : 'Phone verification failed. Request a new OTP and try again.' });
    }

    const firebasePhone = decoded.phone_number; // E.164 e.g. +9198...
    const phone = normalizePhone(firebasePhone);
    if (phone.length !== 10) return res.status(400).json({ error: 'Use a valid 10-digit Indian mobile number.' });

    const purpose = req.body.purpose === 'register' ? 'register' : 'login';
    const role = ['patient', 'helper'].includes(req.body.role) ? req.body.role : 'patient';

    let user = await User.findOne({ phone });
    // Also match users stored with +91 prefix historically
    if (!user) {
      user = await User.findOne({ phone: { $in: [firebasePhone, e164India(phone), '91' + phone, '0' + phone] } });
    }

    if (purpose === 'login') {
      if (!user) {
        return res.status(404).json({
          error: 'No account for this mobile number. Please register.',
          code: 'NOT_REGISTERED',
          phone,
        });
      }
      if (user.isSuspended) return res.status(403).json({ error: 'This account is suspended.' });
      if (user.role === 'admin') return res.status(403).json({ error: 'Admin accounts use the web dashboard.' });
      if (role && user.role !== role && user.role !== 'admin') {
        // Allow login without forcing role mismatch hard-fail if they picked wrong tab; still prefer matching role
        if (['patient', 'helper'].includes(role) && user.role !== role) {
          return res.status(403).json({
            error: role === 'helper'
              ? 'This mobile is not registered as a Care Associate account.'
              : 'This mobile is not registered as a Patient account.',
          });
        }
      }
      user.phoneVerified = true;
      user.firebaseUid = decoded.uid;
      await user.save();
      return res.json({ token: sign(user), user: pub(user), phoneVerified: true });
    }

    // register
    if (user) return res.status(409).json({ error: 'This mobile number is already registered. Please log in.' });

    const name = clean(req.body.name, 80);
    const city = clean(req.body.city, 80).toLowerCase();
    if (!name || !city) return res.status(400).json({ error: 'Name and city are required to register.' });

    let email = clean(req.body.email, 120).toLowerCase() || undefined;
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ error: 'Enter a valid email or leave it blank.' });
    if (email && await User.findOne({ email })) return res.status(409).json({ error: 'This email is already registered.' });

    const password = typeof req.body.password === 'string' ? req.body.password : '';
    let passwordHash;
    if (password) {
      if (password.length < 8 || password.length > 72) return res.status(400).json({ error: 'Password must be 8 to 72 characters.' });
      passwordHash = await bcrypt.hash(password, 12);
    }

    const upiId = clean(req.body.upiId, 80);
    const hospitalCoverage = Array.isArray(req.body.hospitalCoverage)
      ? req.body.hospitalCoverage
        .map((h) => ({ hospital: clean(h.hospital || h.name, 160), city: clean(h.city, 80).toLowerCase(), address: clean(h.address, 300) }))
        .filter((h) => h.hospital && h.city)
      : [];

    if (role === 'helper') {
      if (!upiId) return res.status(400).json({ error: 'UPI ID is required for Care Associate registration.' });
      if (!hospitalCoverage.length) return res.status(400).json({ error: 'Add at least one hospital coverage area.' });
    }

    const referralCode = clean(req.body.referralCode, 32).toUpperCase();
    let referrer = null;
    if (referralCode) {
      referrer = await User.findOne({
        referralCode,
        isSuspended: { $ne: true },
        $or: [{ role: 'patient' }, { role: 'helper', verified: true }],
      });
      if (!referrer) return res.status(400).json({ error: 'Referral code is invalid or the referring account is not eligible.' });
    }

    const ownReferralCode = 'CA' + crypto.randomBytes(5).toString('hex').toUpperCase();
    const ownCouponCode = 'SAVE' + crypto.randomBytes(4).toString('hex').toUpperCase();

    try {
      user = await User.create({
        name,
        phone,
        email,
        emailVerified: false,
        phoneVerified: true,
        firebaseUid: decoded.uid,
        city,
        role,
        password: passwordHash,
        upiId: role === 'helper' ? upiId : undefined,
        hospitalCoverage: role === 'helper' ? hospitalCoverage.map((h) => ({ name: h.hospital, city: h.city, address: h.address || '' })) : [],
        referralCode: ownReferralCode,
        permanentCouponCode: ownCouponCode,
      });
    } catch (e) {
      if (e && e.code === 11000) return res.status(409).json({ error: 'This mobile number or email is already registered.' });
      throw e;
    }

    if (referrer) {
      await Referral.create({
        referrer: referrer._id,
        referredUser: user._id,
        code: referralCode,
        status: 'pending',
        rewardAmount: 25,
        payoutStatus: 'not_eligible',
        note: '₹25 referral reward will be credited after the first completed booking',
      });
    }

    return res.json({ token: sign(user), user: pub(user), phoneVerified: true });
  }));

  /** Lightweight config probe for the app (does not expose secrets). */
  app.get('/api/auth/phone/status', (req, res) => {
    let configured = false;
    let reason = 'not_configured';
    try {
      initFirebaseAdmin();
      configured = true;
      reason = 'ok';
    } catch (e) {
      reason = (e && e.message) || 'not_configured';
    }
    res.json({
      configured,
      reason: configured ? 'ok' : 'Firebase Admin not configured on server',
      provider: 'firebase-phone',
      androidPackage: 'com.careassociate.app',
    });
  });
}

module.exports = { mountPhoneAuthRoutes, normalizePhone, verifyIdToken };
