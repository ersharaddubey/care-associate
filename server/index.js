process.env.TZ = 'Asia/Kolkata'; // for day/night rates and calendar dates
const { alertAdmin } = require('./alerts');
require('dotenv').config();
process.env.TZ = 'Asia/Kolkata';
const express = require('express');
const { corsMiddleware } = require('./cors');
const { sendError } = require('./errors');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const { User, Booking, PrivateDocument, Referral, Notification, CallbackRequest, Review, ReferralWithdrawal, AuditLog } = require('./models');
const { creditReferralReward, mountReferralRoutes } = require('./referrals');
const { buildPublicStats, limits: publicStatsLimits } = require('./publicStats');
const { mountEmailAuthRoutes, validEmail } = require('./emailAuth');
// The tabs, adminRoles and eligibility modules are active source files. adminTools is an optional
// extension and is not currently present; keep its route group disabled until its implementation and tests exist.
// The fallback loader prevents an optional extension from taking down the API, while required modules stay explicit.
function optionalRequire(name, fallback) {
  try { return require(name); } catch (e) {
    if (e && e.code === 'MODULE_NOT_FOUND' && String(e.message).includes(`'${name}'`)) {
      console.warn(`Optional module ${name} not found; using fallback`);
      return fallback;
    }
    throw e;
  }
}
const unavailable = (what) => () => { throw new Error(`${what} is not available right now`); };
const { visibleFeatures, featureLocks, helperState, NEEDS: NEED_KEYS, cleanNeeds, cleanPlace, cleanLanguage } = optionalRequire('./tabs', {
  visibleFeatures: () => null,
  featureLocks: () => ({}),
  helperState: () => ({ trainingComplete: false }),
  NEEDS: { includes: () => true },
  cleanNeeds: (v) => (Array.isArray(v) ? v : []).map((x) => String(x).trim().slice(0, 40)).filter(Boolean).slice(0, 10),
  cleanPlace: (b) => ({ city: String((b && b.city) || '').trim().slice(0, 60), hospital: String((b && b.hospital) || '').trim().slice(0, 120) }),
  cleanLanguage: (v) => (['en', 'hi'].includes(String(v)) ? String(v) : 'en'),
});
const { ADMIN_PERMISSIONS, templateList, resolvePermissions } = optionalRequire('./adminRoles', {
  ADMIN_PERMISSIONS: [],
  templateList: () => [],
  resolvePermissions: unavailable('Admin staff roles'),
});
const { acceptChecks } = optionalRequire('./eligibility', { acceptChecks: unavailable('The eligibility checklist') });
const { adminPasswordIsStrong, adminOtpEmail, startAdminOtp, verifyAdminOtp } = require('./adminAuth');
const { calculatePrice, calculateTokenPrice, calculateBookingPrice, minPayable, CONFIG: PRICING } = require('./pricing');
const { createCashfreeOrder, fetchCashfreeOrder, verifyWebhookSignature } = require('./cashfree');
const { notifyBooking, notifyUser, sendPushToUser, registerPushToken, removePushToken, firebaseConfigured, isFcmToken, isExpoToken } = require('./notifications');
const { uploadAadhaar, uploadPrivateDocument, deleteAadhaar, deletePrivateDocument, downloadAadhaar } = require('./cloudinary');

const app = express();
app.set('trust proxy', 1); // Vercel forwards the originating client IP
app.use(corsMiddleware());
app.use(express.json({ limit: '10mb', verify: (req, res, buf) => { req.rawBody = buf.toString('utf8'); } })); // retain raw body for Cashfree webhook signature verification

// Keep MongoDB connection initialization independent from admin bootstrap so
// the health endpoint can verify the database on a fresh serverless instance.
let mongoConnectionPromise;
async function ensureMongoConnected() {
  if (mongoose.connection.readyState === 1) return;
  if (!process.env.MONGO_URI) throw new Error('MONGO_URI is required');
  if (!mongoConnectionPromise) {
    mongoConnectionPromise = mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 10000,
    }).catch((error) => {
      mongoConnectionPromise = null;
      throw error;
    });
  }
  await mongoConnectionPromise;
}

// Health checks now establish (or verify) a real MongoDB connection instead
// of only reading readyState, which is disconnected on Vercel cold starts.
app.get('/api/health', async (req, res) => {
  try {
    await ensureMongoConnected();
    return res.status(200).json({
      ok: true,
      service: 'care-associate-api',
      database: 'connected',
    });
  } catch (error) {
    console.error('Health check MongoDB connection failed:', error.message);
    return res.status(503).json({
      ok: false,
      service: 'care-associate-api',
      database: 'disconnected',
    });
  }
});

// Vercel may reuse this function instance across requests. Cache initialization
// per warm instance, while allowing a failed connection attempt to be retried.
let initializationPromise;
async function ensureInitialized() {
  if (!initializationPromise) {
    initializationPromise = (async () => {
      if (!process.env.MONGO_URI) throw new Error('MONGO_URI is required');
      if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
        throw new Error('JWT_SECRET must be set to a random value of at least 32 characters');
      }
      const adminPhone = cleanText(process.env.ADMIN_PHONE, 20);
      const adminPassword = process.env.ADMIN_PASSWORD || '';
      if (!adminPhone || !adminPasswordIsStrong(adminPassword)) {
        throw new Error('Set ADMIN_PHONE and a strong ADMIN_PASSWORD (12-72 characters, not digits only) in the server environment');
      }
      if (!adminOtpEmail()) {
        throw new Error('Set ADMIN_EMAIL: admin login requires a one-time code sent to this email');
      }

      await ensureMongoConnected();

      const existingAdmin = await User.findOne({ phone: adminPhone });
      if (!existingAdmin) {
        try {
          await User.create({
            name: 'Admin', phone: adminPhone, city: 'all', role: 'admin', verified: true,
            password: await bcrypt.hash(adminPassword, 12),
          });
          console.log('Initial admin account created');
        } catch (error) {
          // Multiple Vercel cold starts can bootstrap simultaneously. If another
          // instance wins the unique phone index race, accept its admin record.
          if (error.code !== 11000) throw error;
          const concurrentlyCreatedAdmin = await User.findOne({ phone: adminPhone });
          if (!concurrentlyCreatedAdmin || concurrentlyCreatedAdmin.role !== 'admin') throw error;
        }
      } else if (existingAdmin.role !== 'admin') {
        throw new Error('ADMIN_PHONE is already registered to a non-admin account; choose a separate admin phone');
      } else if (Array.isArray(existingAdmin.adminPermissions)) {
        throw new Error('ADMIN_PHONE belongs to an admin staff account; use the primary admin phone');
      } else if (!(await bcrypt.compare(adminPassword, existingAdmin.password))) {
        // Use an atomic update for bootstrap password synchronization. A document
        // save can fail with Mongoose VersionError when another request updates
        // defaulted array fields on the same admin document during cold starts.
        const passwordHash = await bcrypt.hash(adminPassword, 12);
        const updatedAdmin = await User.updateOne(
          { _id: existingAdmin._id, role: 'admin' },
          { $set: { password: passwordHash } }
        );
        if (!updatedAdmin.matchedCount) {
          throw new Error('Primary admin account changed during bootstrap; retry the request');
        }
        console.log('Existing primary admin password synchronized');
      }
    })();
  }
  try {
    await initializationPromise;
  } catch (error) {
    initializationPromise = null;
    throw error;
  }
}

// Initialize MongoDB and the admin account before handling API routes. This is
// required for serverless invocations, where app.listen() is not the entrypoint.
app.use(async (req, res, next) => {
  try {
    await ensureInitialized();
    next();
  } catch (error) {
    console.error('API initialization failed:', error.message);
    // Safe, value-free hint so a misconfigured deployment can be diagnosed without opening the logs.
    const m = String(error && error.message || '');
    const code = /non-admin account|staff account/.test(m) ? 'ADMIN_PHONE_CONFLICT'
      : /ADMIN_EMAIL/.test(m) ? 'ADMIN_EMAIL_MISSING'
      : /ADMIN_PASSWORD/.test(m) ? 'ADMIN_PHONE_OR_PASSWORD_INVALID'
      : /JWT_SECRET/.test(m) ? 'JWT_SECRET_INVALID'
      : /MONGO_URI/.test(m) ? 'MONGO_URI_MISSING'
      : 'STARTUP_FAILED';
    res.status(503).json({ error: 'Service temporarily unavailable', code });
  }
});

// Persistent per-client rate limits for sensitive write and authentication endpoints.
const { rateLimit } = require('./rateLimit');
app.use('/api/auth/login', rateLimit({scope:'login',limit:10,windowMs:15*60*1000, keyFrom: r => r.body?.phone || r.body?.email || ''}));
app.use('/api/auth/register', rateLimit({scope:'register',limit:5,windowMs:60*60*1000, keyFrom: r => r.body?.phone || r.body?.email || ''}));
app.use('/api/auth/email/request', rateLimit({scope:'email-otp-request',limit:5,windowMs:15*60*1000, keyFrom: r => r.body?.email || ''}));
app.use('/api/auth/email/verify', rateLimit({scope:'email-otp-verify',limit:10,windowMs:15*60*1000, keyFrom: r => r.body?.email || ''}));
app.use('/api/auth/password/reset', rateLimit({scope:'password-reset',limit:5,windowMs:15*60*1000, keyFrom: r => r.body?.email || r.body?.phone || ''}));
app.use('/api/bookings/create-payment', rateLimit({scope:'create-payment',limit:10,windowMs:10*60*1000}));
app.use('/api/emergency/request-guest', rateLimit({scope:'emergency-guest',limit:8,windowMs:15*60*1000, keyFrom: r => (r.body && r.body.contactPhone) || ''}));
app.use('/api/emergency/status', rateLimit({scope:'emergency-status',limit:30,windowMs:15*60*1000, keyFrom: r => (r.query && r.query.phone) || ''}));
app.use('/api/bookings/:id/chat', rateLimit({scope:'booking-chat',limit:40,windowMs:60*1000}));
app.use('/api/client-diagnostics', rateLimit({scope:'client-diagnostics',limit:10,windowMs:60*60*1000}));
app.use('/api/callback-requests', rateLimit({scope:'callback-request-public',limit:3,windowMs:60*60*1000}));
app.use('/api/hospital-requests', rateLimit({scope:'hospital-request-public',limit:5,windowMs:60*60*1000}));
app.use('/api/admin/cms/upload', rateLimit({scope:'cms-upload',limit:30,windowMs:10*60*1000}));

// Friendly message when the request body exceeds the platform limit (Vercel ~4.5 MB).
// Base64 photos grow ~33%; clients must compress before upload.
app.use((err, req, res, next) => {
  if (err && (err.type === 'entity.too.large' || err.status === 413 || /request entity too large/i.test(String(err.message || '')))) {
    return res.status(413).json({ error: 'Photo or document is too large. Please use a smaller image (under ~3 MB after compression) and try again.' });
  }
  next(err);
});




// Aadhaar files are stored as authenticated Cloudinary assets; never expose public delivery URLs.
const imgType = (b) => (b[0] === 0xff && b[1] === 0xd8 ? 'image/jpeg' : b[0] === 0x89 && b[1] === 0x50 ? 'image/png' : null);
const UPI_RE = /^[a-zA-Z0-9.\-_]{2,256}@[a-zA-Z]{2,64}$/;
const SERVICES = new Set(["queue","token","report","accompany","appointment","registration","diagnostics","medicine","pharmacy","admission","insurance","billing","records","attendant","food","transport","wheelchair","discharge","other","bedside","home-shift","home-setup","relief","tiffin","laundry","equipment","home-diagnostics","elder-companion","digitization","followup","refill","physio","travel","donor","home-nursing","post-surgery-nursing","wound-dressing","injection-at-home","catheter-care","vitals-monitoring","doctor-home-visit","specialist-home-visit","video-consult","followup-consult","ecg-home","home-health-checkup","diagnostic-packages","home-vaccination","senior-vaccination","child-vaccination","occupational-therapy","speech-therapy","stroke-rehab","mobility-rehab"]);
// Need a verified qualified partner: no online booking or payment until partner matching exists
const CALLBACK_ONLY = new Set(['home-nursing','post-surgery-nursing','wound-dressing','injection-at-home','catheter-care','vitals-monitoring','doctor-home-visit','specialist-home-visit','video-consult','followup-consult','ecg-home','home-health-checkup','diagnostic-packages','home-vaccination','senior-vaccination','child-vaccination','occupational-therapy','speech-therapy','stroke-rehab','mobility-rehab']);
const MAX_BOOKING_HOURS = 240;
const cleanText = (value, max) => String(value || '').trim().slice(0, max);
const isPrimaryAdmin = (user) => !!user && user.role === 'admin' && !!cleanText(process.env.ADMIN_PHONE, 20) && cleanText(user.phone, 20) === cleanText(process.env.ADMIN_PHONE, 20) && !Array.isArray(user.adminPermissions);
const isDelegatedAdmin = (user) => !!user && user.role === 'admin' && Array.isArray(user.adminPermissions) && user.adminPermissions.length > 0 && ['support','finance','custom'].includes(user.adminRoleTemplate) && user.adminPermissions.every((permission) => ADMIN_PERMISSIONS.includes(permission));
const isAuthorizedAdmin = (user) => isPrimaryAdmin(user) || isDelegatedAdmin(user);

// Admin sessions are short-lived (default 1 day, never more than 2); everyone else keeps 30 days.
const adminTokenDays = () => Math.min(2, Math.max(1, Math.floor(Number(process.env.ADMIN_TOKEN_DAYS) || 1)));
const sign = (u) => jwt.sign({ id: u._id, role: u.role }, process.env.JWT_SECRET, { expiresIn: u.role === 'admin' ? `${adminTokenDays()}d` : '30d' });
const pub = (u) => ({
  id: u._id, name: u.name, phone: u.phone, phoneVerified: !!u.phoneVerified, role: u.role, isPrimaryAdmin:isPrimaryAdmin(u), isTestData: !!u.isTestData, adminPermissions:u.adminPermissions, city: u.city, address:u.address||'', hospitalCoverage:u.hospitalCoverage||[], verified: u.verified, isSuspended: !!u.isSuspended, ratingAverage: u.ratingAverage || 0, ratingCount: u.ratingCount || 0,
  available: u.available !== false, leaveDates: u.leaveDates || [], referralCode: u.referralCode || '', referralRewardBalance: Number(u.referralRewardBalance || 0), couponCommissionBalance: Number(u.couponCommissionBalance || 0),
  email: u.email || '', emailVerified: !!u.emailVerified, upiId: u.upiId || '', aadhaarUploaded: !!u.aadhaarUploaded, aadhaarAt: u.aadhaarAt, panUploaded: !!u.panUploaded, photoUploaded: !!u.photoUploaded, language: u.language || 'en',
  needs: u.needs || [], uiMode: u.uiMode || 'full', onboarded: !!u.onboarded, visibleFeatures: visibleFeatures(u),
  // Associates: why some tabs are still locked, and whether training is finished (it then moves into Performance).
  featureLocks: u.role === 'helper' && u.uiMode === 'simple' ? featureLocks(u) : {}, trainingComplete: u.role === 'helper' ? helperState(u).trainingComplete : false,
});
const wrap = (fn) => (req, res) => fn(req, res).catch((e) => sendError(res, e));

const auth = (...roles) => async (req, res, next) => {
  try {
    const token = (req.headers.authorization || '').replace('Bearer ', '');
    const p = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(p.id);
    if (!req.user || typeof p.role !== 'string' || p.role !== req.user.role) {
      return res.status(401).json({ error: 'Your account permissions changed. Please sign in again.' });
    }
    if (req.user.role === 'admin' && !isAuthorizedAdmin(req.user)) {
      return res.status(403).json({ error: 'This administrator account is not authorized.' });
    }
    if (req.user.isSuspended && req.user.role !== 'admin') return res.status(403).json({ error: 'Your account is suspended. Contact support.' });
    if (roles.length && !roles.includes(req.user.role)) return res.status(403).json({ error: 'Not allowed' });
    if (roles.includes('admin') && req.user.role === 'admin' && Array.isArray(req.user.adminPermissions)) {
      const path=req.path;
      let permission = null;
      if (path.startsWith('/api/admin/users')) permission = 'users';
      else if (path.startsWith('/api/admin/bookings')) permission = 'bookings';
      else if (path.startsWith('/api/admin/finance') || path.startsWith('/api/admin/payouts') || path.startsWith('/api/admin/reconciliation') || path.startsWith('/api/admin/wallet') || path.startsWith('/api/admin/referral-withdrawals')) permission = 'finance';
      else if (path.startsWith('/api/admin/reports')) permission = 'reports';
      else if (path.startsWith('/api/admin/support')) permission = 'support';
      else if (path.startsWith('/api/admin/incidents') || path.startsWith('/api/admin/emergency')) permission = 'safety';
      else if (path.startsWith('/api/admin/documents')) permission = 'documents';
      else if (path.startsWith('/api/admin/notification')) permission = 'notifications';
      else if (path.startsWith('/api/admin/client-diagnostics')) permission = 'diagnostics';
      else if (path.startsWith('/api/admin/staff')) permission = 'staff';
      else if (path.startsWith('/api/admin/helpers') && path.includes('/suspension')) permission = 'safety';
      else if (path.startsWith('/api/admin/helpers') && path.includes('/payouts')) permission = 'finance';
      else if (path.startsWith('/api/admin/callback-requests')) permission = 'support';
      else if (path.startsWith('/api/admin/audit-logs')) permission = 'reports';
      else if (path.startsWith('/api/admin/ad-networks')) permission = 'website';
      else if (path.startsWith('/api/admin/cms')) permission = 'website';
      else if (path === '/api/admin' || path === '/api/admin/overview' || path === '/api/me' || path.startsWith('/api/me/')) permission = 'dashboard';
      // Unmapped admin routes default to deny for staff accounts
      if (permission === null || (!req.user.adminPermissions.includes('all') && !req.user.adminPermissions.includes(permission))) {
        return res.status(403).json({error:'Your admin account does not have permission for this section'});
      }
    }
    next();
  } catch (e) {
    res.status(401).json({ error: 'Please log in again' });
  }
};

// Phase 4 finance routes share the existing authenticated user context.
require('./phase6').mountPhase6Routes(app, auth);
require('./phase4').mountPhase4Routes(app, auth);
require('./phase5').mountPhase5Routes(app, auth);
require('./notificationRoutes').mountNotificationRoutes(app, auth);
require('./training').mountTrainingRoutes(app, auth);
require('./support').mountSupportRoutes(app, auth);
require('./operations').mountOperationsRoutes(app, auth);
{ const adminTools = optionalRequire('./adminTools', null); if (adminTools) adminTools.mountAdminTools(app, auth); }
require('./cms').mountCmsRoutes(app, auth); // website content editor (/admin)
require('./adNetworks').mountAdNetworkRoutes(app, auth); // admin ad-network selection and limits
require('./adminMaintenance').mountAdminMaintenance(app, auth); // primary-admin-only test data cleanup

// ---------- Date helpers ----------
const pad = (n) => String(n).padStart(2, '0');
const ymd = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const BUSY = ['accepted', 'on_the_way', 'ongoing'];

function daysBetween(start, end) {
  const days = [];
  const d = new Date(start);
  d.setHours(0, 0, 0, 0);
  while (d < end && days.length < 120) { days.push(ymd(d)); d.setDate(d.getDate() + 1); }
  return days;
}

function parseRange(s, e) {
  const start = new Date(s), end = new Date(e);
  if (isNaN(start) || isNaN(end)) throw new Error('Invalid date or time');
  if (end <= start) throw new Error('End time must be after start time');
  if (start < new Date(Date.now() - 10 * 60 * 1000)) throw new Error('You cannot book a time in the past');
  if (start > new Date(Date.now() + 100 * 24 * 60 * 60 * 1000)) throw new Error('Bookings can be made up to 3 months in advance');
  if ((end - start) > MAX_BOOKING_HOURS * 60 * 60 * 1000) throw new Error(`Bookings cannot exceed ${MAX_BOOKING_HOURS} hours`);
  return [start, end];
}

// Verified + switched ON + not on leave + no overlapping job
async function freeAssociates(city, start, end, hospitalName) {
  const days = daysBetween(start, end);
  const hospitalKey = String(hospitalName || '').trim().toLowerCase();
  const list = await User.find({
    role: 'helper', verified: true, isSuspended: { $ne: true }, available: { $ne: false },
    ...(hospitalKey ? { hospitalCoverage: { $elemMatch: { nameKey: hospitalKey, city: String(city || '').trim().toLowerCase() } } } : { city: String(city || '').trim().toLowerCase() }),
    leaveDates: { $nin: days },
  }).sort('createdAt');
  if (!list.length) return [];
  const busy = await Booking.find({
    status: { $in: BUSY }, helper: { $in: list.map((u) => u._id) },
    startTime: { $lt: end }, endTime: { $gt: start },
  }).distinct('helper');
  const busySet = new Set(busy.map(String));
  return list.filter((u) => !busySet.has(String(u._id))).sort((a, b) => (Number(b.ratingAverage || 0) - Number(a.ratingAverage || 0)) || (Number(b.ratingCount || 0) - Number(a.ratingCount || 0)));
}

// ---------- Auth ----------
mountEmailAuthRoutes(app, { sign, pub });
// Email OTP is the single login method.
app.post('/api/auth/register', wrap(async (req, res) => {
  throw new Error('Password registration is disabled. Use email verification instead.');
}));

app.post('/api/auth/login', wrap(async (req, res) => {
  const phone = cleanText(req.body.phone, 20);
  const password = typeof req.body.password === 'string' ? req.body.password : '';
  const user = await User.findOne({ phone });
  if (!user || user.role !== 'admin' || !isAuthorizedAdmin(user) || !(await bcrypt.compare(password, user.password || ''))) throw new Error('Enter an authorized administrator mobile number and password. Patients and Care Associates must use their regular sign-in.');
  // Step 1 of 2: the password is correct, now email a one-time code. No session token is issued yet.
  res.json(await startAdminOtp(user));
}));

// Step 2 of 2: exchange the emailed code (plus the step-1 challenge) for the admin session token.
app.post('/api/auth/admin/verify', rateLimit({scope:'admin-otp-verify',limit:10,windowMs:15*60*1000}), wrap(async (req, res) => {
  const user = await verifyAdminOtp(req.body.challenge, req.body.otp, User);
  if (!user || user.role !== 'admin' || !isAuthorizedAdmin(user)) throw new Error('This administrator account is not authorized to complete sign-in.');
  res.json({ token: sign(user), user: pub(user) });
}));


app.post('/api/auth/password/login', rateLimit({scope:'password-login',limit:10,windowMs:15*60*1000}), wrap(async (req, res) => {
  const identifier = cleanText(req.body.identifier || req.body.email, 254).trim();
  const password = typeof req.body.password === 'string' ? req.body.password : '';
  const role = req.body.role;
  if (!identifier || !password) throw new Error('Enter your registered email or mobile number and password.');
  let user;
  if (identifier.includes('@')) {
    user = await User.findOne({ email: identifier.toLowerCase(), emailVerified: true });
  } else {
    const digits = identifier.split('').filter(ch => ch >= '0' && ch <= '9').join('');
    if (digits.length < 10 || digits.length > 15) throw new Error('Enter a valid email address or 10-digit mobile number.');
    const phonePattern = digits.slice(-10).split('').join('[^0-9]*') + '$';
    user = await User.findOne({ phone: { $regex: phonePattern } });
  }
  if (!user || !['patient','helper'].includes(user.role) || !(await bcrypt.compare(password, user.password || ''))) {
    throw new Error('Incorrect email/mobile number or password.');
  }
  if (['patient','helper'].includes(role) && user.role !== role) {
    throw new Error(role === 'helper' ? 'This email/mobile is not registered as a Care Associate account.' : 'This email/mobile is not registered as a Patient account.');
  }
  if (user.isSuspended) throw new Error('Your account is suspended. Contact support.');
  res.json({ token: sign(user), user: pub(user) });
}));
app.get('/api/me', auth(), (req, res) => res.json(pub(req.user)));

// Permanent self-service account deletion for patients and Care Associates.
// Financial booking records are retained in de-identified form where required;
// private uploads, family profiles and account-linked personal records are removed.
app.delete('/api/me/account', auth('patient','helper'), wrap(async (req,res) => {
  if (req.body.confirm !== true) throw new Error('Explicit account deletion confirmation is required');
  const userId = req.user._id;
  const familyProfiles = req.user.role === 'patient' ? (req.user.familyProfiles || []) : [];
  const requestedFamilyIds = Array.isArray(req.body.familyProfileIds)
    ? req.body.familyProfileIds.map(String).sort()
    : [];
  const requiredFamilyIds = familyProfiles.map(item => String(item._id)).sort();
  if (requestedFamilyIds.length !== requiredFamilyIds.length ||
      requestedFamilyIds.some((id,index) => id !== requiredFamilyIds[index])) {
    return res.status(400).json({
      error: 'Select every saved family member to confirm removal of all family data with this account.',
      familyProfiles: familyProfiles.map(item => ({ id: String(item._id), name: item.name, relation: item.relation }))
    });
  }

  const activeBooking = await Booking.findOne({
    $or: [{ patient: userId }, { helper: userId }],
    status: { $in: ['awaiting_payment','pending','accepted','on_the_way','ongoing'] }
  }).select('_id status');
  if (activeBooking) {
    return res.status(409).json({ error: 'Please complete or cancel your active booking before deleting this account.' });
  }

  const db = mongoose.connection;
  if (req.user.role === 'helper') {
    const pendingPayout = await db.collection('payouts').findOne({ helper: userId, status: 'pending' });
    if (pendingPayout) return res.status(409).json({ error: 'A payout is still pending. Contact support to settle it before deleting this account.' });
  }
  if (await ReferralWithdrawal.exists({ user: userId, status: 'pending' })) return res.status(409).json({ error: 'A referral withdrawal is still pending. Please wait for it to be processed before deleting this account.' });
  const pendingRefund = await Booking.findOne({ patient: userId, 'refunds.status': 'PENDING' }).select('_id');
  if (pendingRefund) return res.status(409).json({ error: 'A refund is still being processed. Please wait for it to finish before deleting this account.' });

  const account = await User.findById(userId).select('+aadhaarPublicId +panPublicId +photoPublicId');
  const documents = await PrivateDocument.find({ owner: userId }).select('+publicId').lean();
  // Delete remote private assets first. If storage deletion fails, keep the account
  // intact so the user can retry instead of silently orphaning sensitive uploads.
  for (const id of [account?.aadhaarPublicId, account?.panPublicId, account?.photoPublicId]) if (id) await deleteAadhaar(id);
  for (const document of documents) if (document.publicId) await deletePrivateDocument(document.publicId);

  await PrivateDocument.deleteMany({ owner: userId });
  const bookingFilter = req.user.role === 'patient' ? { patient: userId } : { helper: userId };
  const bookingAnonymisation = req.user.role === 'patient'
    ? { $set: { patient: null, patientProfile: null, details: '', chatMessages: [], handoverNote: '' }, $unset: { 'statusHistory.$[].actor': 1, 'visitChecklist.$[].checkedBy': 1 } }
    : { $set: { helper: null, details: '', chatMessages: [], handoverNote: '' }, $unset: { 'statusHistory.$[].actor': 1, 'visitChecklist.$[].checkedBy': 1 } };
  await db.collection('bookings').updateMany(bookingFilter, bookingAnonymisation);
  await db.collection('payouts').updateMany({ helper: userId }, { $set: { helper: null } });
  await db.collection('auditlogs').updateMany({ actor: userId }, { $set: { actor: null } });
  await db.collection('incidentreports').deleteMany({ reporter: userId });
  await db.collection('emergencyrequests').deleteMany({ patient: userId });
  await db.collection('reviews').deleteMany({ $or: [{ patient: userId }, { helper: userId }] });
  await db.collection('supporttickets').deleteMany({ owner: userId });
  await db.collection('notifications').deleteMany({ recipient: userId });
  await db.collection('notificationpreferences').deleteMany({ user: userId });
  await db.collection('notificationdeliveries').deleteMany({ user: userId });
  await db.collection('clientdiagnostics').deleteMany({ user: userId });
  await ReferralWithdrawal.updateMany({ user: userId }, { $set: { user: null, upiId: '' } });
  await Referral.deleteMany({ $or: [{ referrer: userId }, { referredUser: userId }] });
  await User.deleteOne({ _id: userId });
  res.json({ deleted: true, message: 'Your account and selected family data have been permanently deleted.' });
}));


// ---------- Push notification registration ----------
app.post('/api/push-token', auth('patient', 'helper', 'admin'), wrap(async (req, res) => {
  const fcmToken = cleanText(req.body.fcmToken, 4096);
  const expoToken = cleanText(req.body.expoPushToken, 200);
  if (!fcmToken && !expoToken) throw new Error('A push token is required');
  if (fcmToken && !isFcmToken(fcmToken)) throw new Error('Invalid Firebase push token');
  if (expoToken && !isExpoToken(expoToken)) throw new Error('Invalid Expo push token');
  if (fcmToken) await registerPushToken(req.user._id, 'fcm', fcmToken);
  if (expoToken) await registerPushToken(req.user._id, 'expo', expoToken);
  res.json({ registered: true });
}));

app.delete('/api/push-token', auth('patient', 'helper', 'admin'), wrap(async (req, res) => {
  const fcmToken = cleanText(req.body.fcmToken, 4096);
  const expoToken = cleanText(req.body.expoPushToken, 200);
  if (!fcmToken && !expoToken) throw new Error('A push token is required');
  if (fcmToken) await removePushToken(req.user._id, 'fcm', fcmToken);
  if (expoToken) await removePushToken(req.user._id, 'expo', expoToken);
  res.json({ removed: true });
}));

// Lets a signed-in user (and the admin during setup) confirm that push reaches their own phone.
app.post('/api/push-test', rateLimit({ scope: 'push-test', limit: 6, windowMs: 10 * 60 * 1000 }), auth('patient', 'helper', 'admin'), wrap(async (req, res) => {
  const result = await sendPushToUser(req.user._id, 'Test notification', 'Push notifications are working on this phone.', { type: 'test', screen: 'notifications' }, { kind: 'account', force: true });
  res.json({ firebaseConfigured: firebaseConfigured(), delivered: result.delivered, skipped: result.skipped, results: result.results });
}));


const DOCUMENT_CATEGORIES = new Set(['medical_report','prescription','insurance','identity','certificate','other']);
const publicDocument = d => ({id:d._id,category:d.category,title:d.title,format:d.format,mimeType:d.mimeType,sizeBytes:d.sizeBytes,reviewStatus:d.reviewStatus,reviewNote:d.reviewNote,expiryAt:d.expiryAt,createdAt:d.createdAt,updatedAt:d.updatedAt});

app.get('/api/documents', auth('patient','helper'), wrap(async (req,res) => {
 const items=await PrivateDocument.find({owner:req.user._id}).sort('-createdAt').lean();
 res.json({items:items.map(publicDocument)});
}));

app.post('/api/documents', auth('patient','helper'), wrap(async (req,res) => {
 const title=cleanText(req.body.title,100);
 const category=cleanText(req.body.category,40);
 const image=req.body.image;
 const expiryAt=req.body.expiryDate?new Date(req.body.expiryDate):undefined;
 if(req.body.expiryDate&&(!expiryAt||!Number.isFinite(expiryAt.getTime())))throw new Error('Enter a valid document expiry date');
 if(!title||!DOCUMENT_CATEGORIES.has(category))throw new Error('Enter a title and valid document category');
 if(typeof image!=='string'||image.length<1000)throw new Error('Choose a valid JPG or PNG image');
 const encoded=image.includes(',')?image.slice(image.indexOf(',')+1):image;
 const buffer=Buffer.from(encoded,'base64');
 if(!buffer.length||buffer.length>5*1024*1024)throw new Error('Document image must be smaller than 5 MB');
 const mimeType=imgType(buffer);
 if(!mimeType)throw new Error('Only JPG and PNG documents are supported');
 const uploaded=await uploadPrivateDocument(buffer,mimeType,req.user._id);
 let doc;
 try {
  doc=await PrivateDocument.create({
   owner:req.user._id,role:req.user.role,category,title,expiryAt,publicId:uploaded.public_id,
   format:uploaded.format||(mimeType==='image/png'?'png':'jpg'),mimeType,sizeBytes:buffer.length,
   reviewStatus:req.user.role==='helper'?'pending':'not_required'
  });
 } catch(error) {
  await deleteAadhaar(uploaded.public_id).catch(()=>{});
  throw error;
 }
 await alertAdmin('New private document uploaded',{Name:req.user.name,Phone:req.user.phone,Role:req.user.role,Title:title,Category:category});
 res.status(201).json({document:publicDocument(doc)});
}));

app.get('/api/documents/:id/file', auth('patient','helper'), wrap(async (req,res) => {
 if(!mongoose.isValidObjectId(req.params.id))return res.status(400).json({error:'Invalid document'});
 const doc=await PrivateDocument.findOne({_id:req.params.id,owner:req.user._id}).select('+publicId');
 if(!doc)return res.status(404).json({error:'Document not found'});
 const file=await downloadAadhaar(doc.publicId,doc.format);
 res.setHeader('Content-Type',doc.mimeType);
 res.setHeader('Content-Length',file.buffer.length);
 res.setHeader('Content-Disposition','inline; filename="care-document.'+doc.format+'"');
 res.setHeader('Cache-Control','private, no-store');
 res.send(file.buffer);
}));

app.delete('/api/documents/:id', auth('patient','helper'), wrap(async (req,res) => {
 if(!mongoose.isValidObjectId(req.params.id))return res.status(400).json({error:'Invalid document'});
 const doc=await PrivateDocument.findOne({_id:req.params.id,owner:req.user._id}).select('+publicId');
 if(!doc)return res.status(404).json({error:'Document not found'});
 await deleteAadhaar(doc.publicId);
 await doc.deleteOne();
 res.json({deleted:true});
}));

app.get('/api/admin/documents', auth('admin'), wrap(async (req,res) => {
 const query={role:'helper'};
 if(['pending','approved','rejected'].includes(req.query.status))query.reviewStatus=req.query.status;
 const items=await PrivateDocument.find(query).populate('owner','name phone city verified').sort('-createdAt').limit(200).lean();
 res.json({items:items.map(d=>({...publicDocument(d),owner:d.owner}))});
}));

app.get('/api/admin/documents/:id/file', auth('admin'), wrap(async (req,res) => {
 if(!mongoose.isValidObjectId(req.params.id))return res.status(400).json({error:'Invalid document'});
 const doc=await PrivateDocument.findOne({_id:req.params.id,role:'helper'}).select('+publicId');
 if(!doc)return res.status(404).json({error:'Document not found'});
 const file=await downloadAadhaar(doc.publicId,doc.format);
 res.setHeader('Content-Type',doc.mimeType);
 res.setHeader('Content-Length',file.buffer.length);
 res.setHeader('Content-Disposition','inline; filename="helper-document.'+doc.format+'"');
 res.setHeader('Cache-Control','private, no-store');
 res.send(file.buffer);
}));

app.patch('/api/admin/documents/:id/review', auth('admin'), wrap(async (req,res) => {
 if(!mongoose.isValidObjectId(req.params.id))return res.status(400).json({error:'Invalid document'});
 if(!['approved','rejected'].includes(req.body.status))throw new Error('Choose approved or rejected');
 const doc=await PrivateDocument.findOne({_id:req.params.id,role:'helper'});
 if(!doc)return res.status(404).json({error:'Document not found'});
 doc.reviewStatus=req.body.status;
 doc.reviewNote=cleanText(req.body.note,500);
 doc.reviewedBy=req.user._id;
 doc.reviewedAt=new Date();
 await doc.save();
 await notifyUser(doc.owner,doc.reviewStatus==='approved'?'Document approved':'Document rejected',doc.title,{type:'document',screen:'documents'});
 res.json({document:publicDocument(doc)});
}));


app.put('/api/me/profile', auth('patient','helper'), wrap(async (req,res) => {
  const name=cleanText(req.body.name,80), city=cleanText(req.body.city,80).toLowerCase();
  if(!name||!city)throw new Error('Full name and city are required');
  req.user.name=name;req.user.city=city;req.user.address=cleanText(req.body.address,300);req.user.language=req.body.language==='hi'?'hi':'en';
  if(req.user.role==='helper'){
    const upiId=cleanText(req.body.upiId,256), coverage=Array.isArray(req.body.hospitalCoverage)?req.body.hospitalCoverage:[];
    if(!UPI_RE.test(upiId))throw new Error('Please enter a valid UPI ID (for example name@bank)');
    if(!coverage.length||coverage.length>20)throw new Error('Add between 1 and 20 covered hospitals');
    const normalized=coverage.map(h=>({name:cleanText(h?.name,160),nameKey:cleanText(h?.name,160).toLowerCase(),city:cleanText(h?.city,80).toLowerCase(),address:cleanText(h?.address,300)}));
    if(normalized.some(h=>!h.name||!h.city))throw new Error('Every covered hospital needs a name and city');
    if(upiId!==req.user.upiId)req.user.verified=false;
    req.user.upiId=upiId;req.user.hospitalCoverage=normalized;
  }
  await req.user.save();res.json(pub(req.user));
}));

// Dashboard preferences: what the user needs help with and whether to show a simple or full menu.
app.put('/api/me/preferences', auth('patient','helper'), wrap(async (req,res) => {
  if(req.body.needs!==undefined)req.user.needs=cleanNeeds(req.body.needs);
  if(req.body.uiMode!==undefined){
    if(!['simple','full'].includes(req.body.uiMode))throw new Error('uiMode must be simple or full');
    req.user.uiMode=req.body.uiMode;
  }
  if(req.body.language!==undefined)req.user.language=cleanLanguage(req.body.language);
  // Welcome step 2: city, and optionally one hospital to remember for bookings.
  const place=cleanPlace(req.body);
  if(place.city)req.user.city=place.city;
  if(place.hospital&&req.user.city){
    const key=place.hospital.toLowerCase();
    const saved=Array.isArray(req.user.savedHospitals)?req.user.savedHospitals:[];
    if(!saved.some(h=>h.nameKey===key&&h.city===req.user.city)&&saved.length<30)req.user.savedHospitals.push({name:place.hospital,nameKey:key,city:req.user.city});
  }
  if(req.body.onboarded!==undefined)req.user.onboarded=req.body.onboarded===true;
  await req.user.save();res.json(pub(req.user));
}));

// ---------- Care Associate: profile, availability ----------
app.post('/api/me/upi', auth('helper'), wrap(async (req, res) => {
  const upiId = String(req.body.upiId || '').trim();
  if (!UPI_RE.test(upiId)) throw new Error('Please enter a valid UPI ID (for example name@bank)');
  req.user.upiId = upiId;
  req.user.verified = false; // payout details changed, admin re-checks
  await req.user.save();
  res.json(pub(req.user));
}));

// Care Associate KYC: Aadhaar, PAN and photo share one private upload flow.
const KYC_TYPES = new Set(['aadhaar', 'pan', 'photo']);
const uploadKyc = async (req, res, type) => {
  const { image } = req.body;
  if (typeof image !== 'string' || image.length < 1000) throw new Error('Please choose a valid photo');
  const buf = Buffer.from(image.replace(/^data:image\/\w+;base64,/, ''), 'base64');
  if (buf.length > 7 * 1024 * 1024) throw new Error('Photo is too large (max 7 MB)');
  if (!imgType(buf)) throw new Error('Only JPG or PNG photos are allowed');
  const uploaded = await uploadAadhaar(buf, imgType(buf), req.user._id, type);
  const existing = await User.findById(req.user._id).select(`+${type}PublicId`);
  const previousPublicId = existing?.[`${type}PublicId`];
  req.user[`${type}PublicId`] = uploaded.public_id;
  req.user[`${type}Format`] = uploaded.format || (imgType(buf) === 'image/png' ? 'png' : 'jpg');
  req.user[`${type}Uploaded`] = true;
  req.user[`${type}At`] = new Date();
  if (type !== 'photo') req.user.verified = false; // new ID document, admin re-checks
  try {
    await req.user.save();
  } catch (error) {
    await deleteAadhaar(uploaded.public_id).catch(() => {});
    throw error;
  }
  if (previousPublicId && previousPublicId !== uploaded.public_id) {
    await deleteAadhaar(previousPublicId).catch((error) => console.error('Old document cleanup failed:', error.message));
  }
  await alertAdmin('Care Associate document uploaded', { Name: req.user.name, Phone: req.user.phone, City: req.user.city, Document: type });
  res.json(pub(req.user));
};
app.post('/api/me/aadhaar', auth('helper'), wrap((req, res) => uploadKyc(req, res, 'aadhaar')));
app.post('/api/me/kyc/:type', auth('helper'), wrap((req, res) => {
  if (!KYC_TYPES.has(req.params.type)) throw new Error('Unknown document type');
  return uploadKyc(req, res, req.params.type);
}));

app.post('/api/me/available', auth('helper'), wrap(async (req, res) => {
  req.user.available = !!req.body.available;
  await req.user.save();
  res.json(pub(req.user));
}));

app.post('/api/me/leave', auth('helper'), wrap(async (req, res) => {
  const { date } = req.body;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date || '')) throw new Error('Invalid date');
  const has = req.user.leaveDates.includes(date);
  req.user.leaveDates = has ? req.user.leaveDates.filter((d) => d !== date) : [...req.user.leaveDates, date];
  await req.user.save();
  res.json(pub(req.user));
}));

// Public website proof numbers (real counts only; each figure is hidden until it reaches its minimum). Cached for 5 minutes.
let publicStatsCache = { at: 0, raw: null };
app.get('/api/public/stats', wrap(async (req,res)=>{
  if(!publicStatsCache.raw||Date.now()-publicStatsCache.at>5*60*1000){
    const [completedBookings,verifiedAssociates,reviewAgg]=await Promise.all([
      Booking.countDocuments({status:'completed'}),
      User.countDocuments({role:'helper',verified:true,isSuspended:{$ne:true}}),
      Review.aggregate([{$group:{_id:null,avg:{$avg:'$rating'},count:{$sum:1}}}])
    ]);
    publicStatsCache={at:Date.now(),raw:{completedBookings,verifiedAssociates,reviewCount:reviewAgg[0]?.count||0,reviewAverage:reviewAgg[0]?.avg||0}};
  }
  res.set('Cache-Control','public, max-age=300');
  res.json(buildPublicStats(publicStatsCache.raw,publicStatsLimits()));
}));

// Public hospital directory: hospitals covered by verified Care Associates in a city.
app.get('/api/hospitals', wrap(async (req,res)=>{
  const city=cleanText(req.query.city,80).toLowerCase();
  if(!city)return res.json({items:[]});
  const rows=await User.aggregate([
    {$match:{role:'helper',verified:true,isSuspended:{$ne:true},'hospitalCoverage.city':city}},
    {$unwind:'$hospitalCoverage'},{$match:{'hospitalCoverage.city':city}},
    {$group:{_id:'$hospitalCoverage.nameKey',name:{$first:'$hospitalCoverage.name'},city:{$first:'$hospitalCoverage.city'}}},
    {$sort:{name:1}},{$project:{_id:0,name:1,city:1}}
  ]);
  res.json({items:rows});
}));

// Public callback request: store a minimal contact request for the admin team.
// The website uses a honeypot field and this endpoint is rate-limited above.
app.post('/api/callback-requests', wrap(async (req,res)=>{
  if (cleanText(req.body.website,120)) return res.status(202).json({ok:true});
  const name=cleanText(req.body.name,80);
  const digits=String(req.body.phone||'').replace(/\D/g,'');
  const city=cleanText(req.body.city,80);
  if(name.length<2)throw new Error('Please enter your name.');
  if(digits.length<10||digits.length>15)throw new Error('Enter a valid mobile number.');
  if(city.length<2)throw new Error('Please enter your city.');
  const reason=cleanText(req.body.reason,60);
  const details=cleanText(req.body.details,300);
  const request=await CallbackRequest.create({name,phone:digits,city,reason,details,status:'pending',source:'homepage'});
  await alertAdmin('New callback request',{Name:name,Phone:digits,City:city,Reason:reason,Details:details});
  res.status(201).json({ok:true,id:request._id,message:'Your callback request has been received. Our team will contact you.'});
}));

// Public "request your hospital": stored in the same admin queue as callback requests (source = hospital-request).
app.post('/api/hospital-requests', wrap(async (req,res)=>{
  if (cleanText(req.body.website,120)) return res.status(202).json({ok:true});
  const name=cleanText(req.body.name,80);
  const digits=String(req.body.phone||'').replace(/\D/g,'');
  const city=cleanText(req.body.city,80);
  const hospital=cleanText(req.body.hospital,160);
  if(name.length<2)throw new Error('Please enter your name.');
  if(digits.length<10||digits.length>15)throw new Error('Enter a valid mobile number.');
  if(city.length<2)throw new Error('Please enter your city.');
  if(hospital.length<2)throw new Error('Please enter the hospital name.');
  const request=await CallbackRequest.create({name,phone:digits,city,hospital,status:'pending',source:'hospital-request'});
  await alertAdmin('New hospital request',{Name:name,Phone:digits,City:city,Hospital:hospital});
  res.status(201).json({ok:true,id:request._id,message:'Thanks. We have your hospital request and will contact you.'});
}));

app.get('/api/admin/callback-requests', auth('admin'), wrap(async(req,res)=>{
  const status=cleanText(req.query.status,20);
  const filter=['pending','contacted','closed'].includes(status)?{status}:{};
  const items=await CallbackRequest.find(filter).sort({createdAt:-1}).limit(100).lean();
  res.json({items});
}));
app.patch('/api/admin/callback-requests/:id', auth('admin'), wrap(async(req,res)=>{
  const status=cleanText(req.body.status,20);
  if(!['pending','contacted','closed'].includes(status))throw new Error('Choose a valid callback request status');
  const item=await CallbackRequest.findByIdAndUpdate(req.params.id,{status},{new:true,runValidators:true});
  if(!item)throw new Error('Callback request not found');
  res.json({item});
}));

// ---------- Price + availability ----------
// Queue Assistance shift lengths and prices are enforced in pricing.js at estimate and checkout.
// Public rate card so every screen shows the same numbers the checkout will charge.
app.get('/api/pricing', (req, res) => res.json({ ...PRICING }));

app.post('/api/price', wrap(async (req, res) => {
  const bookingType=req.body.bookingType==='token'?'token':'hourly';
  const price=calculateBookingPrice(req.body.service||'other',bookingType,req.body.startTime,req.body.endTime,req.body.pickupDrop===true);
  res.json({...price,pickupDropFee:Number(price.pickupDropFee||0),totalWithAddons:Number(price.total||0)});
}));

app.get('/api/availability', wrap(async (req, res) => {
  const city = cleanText(req.query.city, 80).toLowerCase();
  if (!city) throw new Error('Please provide a city');
  const [start, end] = parseRange(req.query.startTime, req.query.endTime);
  const hospital = cleanText(req.query.hospital,160);
  const free = await freeAssociates(city, start, end, hospital);
  // Rating + a couple of recent written reviews (anonymous) so patients can trust who they pick.
  const reviewRows = free.length
    ? await Review.find({ helper: { $in: free.map((u) => u._id) }, comment: { $ne: '' } }).sort({ createdAt: -1 }).limit(free.length * 3).select('helper rating comment').lean()
    : [];
  const reviewsByHelper = new Map();
  for (const r of reviewRows) {
    const key = String(r.helper), list = reviewsByHelper.get(key) || [];
    if (list.length < 2) { list.push({ rating: r.rating, comment: String(r.comment).slice(0, 140) }); reviewsByHelper.set(key, list); }
  }
  res.json(free.map((u) => ({ id: u._id, name: u.name, ratingAverage: Number(u.ratingAverage || 0), ratingCount: Number(u.ratingCount || 0), reviews: reviewsByHelper.get(String(u._id)) || [] })));
}));

// ---------- Bookings ----------
// Create a booking in an unpaid state, then create its Cashfree checkout session.
app.post('/api/bookings/create-payment', auth('patient'), wrap(async (req, res) => {
  const idempotencyKey=cleanText(req.body.idempotencyKey,100);
  if(!idempotencyKey)throw new Error('Booking request key is required. Please retry booking.');
  const existing=await Booking.findOne({patient:req.user._id,idempotencyKey}).select('+paymentSessionId');
  if(existing){
    if(!existing.cashfreeOrderId||!existing.paymentSessionId)throw new Error('Your booking request is still processing. Please wait a moment and check My bookings.');
    return res.json({bookingId:existing._id,orderId:existing.cashfreeOrderId,paymentSessionId:existing.paymentSessionId,environment:process.env.CASHFREE_ENV||'SANDBOX',amount:existing.paymentAmount??existing.amount,currency:existing.paymentCurrency||'INR',reused:true});
  }
  const service=req.body.service, bookingType=req.body.bookingType==='token'?'token':'hourly';
  const hospital=cleanText(req.body.hospital,160), city=cleanText(req.body.city,80).toLowerCase();
  const details=cleanText(req.body.details,1000), helperId=req.body.helperId;
  const familyProfile=req.body.familyProfileId?req.user.familyProfiles.id(req.body.familyProfileId):null;
  if(req.body.familyProfileId&&!familyProfile)throw new Error('Selected family profile was not found');
  if(req.body.familyProfileId&&req.body.familyConsent!==true)throw new Error('Confirm permission to book for this family member');
  if(!SERVICES.has(service)||!hospital||!city)throw new Error('Choose a valid service, hospital and city');
  if(CALLBACK_ONLY.has(service))throw new Error('This service needs a qualified partner. Please call +91 89220 96699 to request a callback. No payment has been taken.');
  if(bookingType==='token'&&service!=='token')throw new Error('Token booking must be selected as a separate service');
  if(service==='token'&&bookingType!=='token')throw new Error('Token booking is a flat ₹500 booking, not an hourly service');
  if(service==='queue'&&bookingType!=='hourly')throw new Error('Queue assistance must use a scheduled shift. Choose Token booking for a flat-fee token request');
  const start=new Date(req.body.startTime);
  if(Number.isNaN(start.getTime()))throw new Error('Invalid date or time');
  const [validatedStart]=parseRange(start.toISOString(),new Date(start.getTime()+3600000).toISOString());
  const end=bookingType==='token'?new Date(validatedStart.getTime()+3600000):new Date(req.body.endTime);
  if(bookingType==='hourly')parseRange(validatedStart,end);
  const pickupDrop=req.body.pickupDrop===true;
  const price=calculateBookingPrice(service,bookingType,validatedStart,end,pickupDrop);
  // An account saved without a mobile number must add one with its next booking.
  if(!req.user.phone){
    const contactPhone=cleanText(req.body.contactPhone,20), digits=contactPhone.replace(/\D/g,'');
    if(digits.length<10||digits.length>15)throw new Error('Enter a 10-digit mobile number so your Care Associate can reach you');
    const samePhone=new RegExp(digits.slice(-10).split('').join('[^0-9]*')+'$');
    if(await User.exists({phone:samePhone,_id:{$ne:req.user._id}}))throw new Error('This mobile number is linked to another account. Sign in with that account or use a different number.');
    await User.updateOne({_id:req.user._id},{$set:{phone:contactPhone}});
    req.user.phone=contactPhone;
  }
  const free=await freeAssociates(city,validatedStart,end,hospital);
  const chosen=helperId?free.find(u=>String(u._id)===String(helperId)):free[0];
  if(helperId&&!chosen)throw new Error('This Care Associate is not free at that time');

  const pickupDropFee=Number(price.pickupDropFee||0);
  const payableFloor=minPayable(price.total);
  let payable=price.total, referralRewardUsed=0;
  if(bookingType==='hourly'&&!pickupDrop&&req.body.useReferralReward===true){
    const freshPatient=await User.findById(req.user._id).select('referralRewardBalance');
    referralRewardUsed=Math.min(Math.max(0,payable-payableFloor),Number(freshPatient?.referralRewardBalance||0));
    if(referralRewardUsed>0){
      const debit=await User.updateOne({_id:req.user._id,referralRewardBalance:{$gte:referralRewardUsed}},{$inc:{referralRewardBalance:-referralRewardUsed}});
      if(!debit.modifiedCount)throw new Error('Referral reward balance changed. Refresh and try again.');
      payable=payable-referralRewardUsed;
    }
  }

  try{
    // Pickup/drop is a single fixed total; other services use the calculated hourly total.
    const booking=await Booking.create({
      patient:req.user._id,idempotencyKey,service,bookingType,pickupDrop,pickupDropFee,hospital,city,details,
      patientProfile:familyProfile?{name:familyProfile.name,relation:familyProfile.relation,phone:familyProfile.phone,age:familyProfile.age,notes:familyProfile.notes}:undefined,
      familyConsentAt:familyProfile?new Date():undefined,startTime:validatedStart,endTime:end,
      hours:bookingType==='token'?0:price.totalHours,amount:payable,
      discountAmount:referralRewardUsed,
      referralRewardUsed,referralRewardReserved:referralRewardUsed>0,
      helper:chosen?chosen._id:undefined,status:'awaiting_payment',paymentStatus:'pending',
      amount:payable,paymentAmount:payable,paymentCurrency:'INR',baseAmount:price.total,
    });
    try{
      const orderId=`ca_${booking._id}`;
      const order=await createCashfreeOrder({orderId,amount:payable,customerId:req.user._id,customerPhone:req.user.phone});
      booking.cashfreeOrderId=order.order_id||orderId;booking.paymentSessionId=order.payment_session_id;await booking.save();
      res.json({bookingId:booking._id,orderId:booking.cashfreeOrderId,paymentSessionId:order.payment_session_id,environment:order.environment,amount:payable,currency:'INR',baseAmount:price.total,pickupDropFee,totalWithAddons:price.total,referralRewardUsed});
    }catch(error){await Booking.deleteOne({_id:booking._id,paymentStatus:'pending'});throw error;}
  }catch(error){
    if(referralRewardUsed>0)await User.updateOne({_id:req.user._id},{$inc:{referralRewardBalance:referralRewardUsed}});
    throw error;
  }
}));

// The old unpaid booking endpoint is intentionally disabled to prevent bypassing checkout.
app.post('/api/bookings', auth('patient'), (req, res) => {
  res.status(410).json({ error: 'Online payment is required. Use the Cashfree checkout flow.' });
});

// Verify payment directly with Cashfree; never trust the mobile callback alone.
async function syncCashfreePayment(orderId) {
  const booking = await Booking.findOne({ cashfreeOrderId: orderId });
  if (!booking) throw new Error('Booking for this Cashfree order was not found');
  const order = await fetchCashfreeOrder(orderId);
  const expectedAmount = Number(booking.paymentAmount ?? booking.amount);
  if (!Number.isFinite(expectedAmount) || Number(order.order_amount) !== expectedAmount) {
    throw new Error('Cashfree order amount does not match the booking amount');
  }
  // Keep the canonical booking amount aligned with the verified amount so
  // booking cards, invoices and downstream finance calculations show it.
  if (Number(booking.amount) !== expectedAmount) booking.amount = expectedAmount;
  if (order.order_status === 'PAID') {
    if (booking.paymentStatus !== 'paid') {
      booking.paymentStatus = 'paid';
      booking.paymentAt = new Date();
      booking.paymentCurrency = order.order_currency || 'INR';
      let nextStatus = booking.helper ? 'accepted' : 'pending';
      if (booking.helper) {
        const clash = await Booking.findOne({
          _id: { $ne: booking._id }, helper: booking.helper, status: { $in: BUSY },
          startTime: { $lt: booking.endTime }, endTime: { $gt: booking.startTime },
        });
        if (clash) { booking.helper = undefined; nextStatus = 'pending'; }
      }
      if (booking.status !== 'cancelled') booking.status = nextStatus;
      await booking.save();
      await notifyBooking(booking, booking.patient, 'Payment confirmed', 'Your Care Associate booking is now confirmed.');
      const customer = await User.findById(booking.patient).select('name phone email');
      await alertAdmin('New paid booking', { Name: customer?.name, Phone: customer?.phone, Email: customer?.email, Service: booking.service, Hospital: booking.hospital, City: booking.city, Start: booking.startTime, End: booking.endTime, Amount: '₹' + booking.amount, 'Pickup and drop': booking.pickupDrop ? 'Yes' : 'No', Details: booking.details, 'Booking ID': String(booking._id) });
      if (booking.helper) {
        await notifyBooking(booking, booking.helper, 'New paid booking', 'A patient booking has been confirmed for you.');
      } else {
        const available = await freeAssociates(booking.city, booking.startTime, booking.endTime, booking.hospital);
        await Promise.all(available.map((associate) => notifyBooking(booking, associate._id, 'New patient request', `A paid booking is available at ${booking.hospital}, ${booking.city}. Open Jobs to review it.`, { screen: 'jobs' })));
      }
    }
  } else if (['EXPIRED', 'TERMINATED'].includes(order.order_status) && booking.paymentStatus !== 'paid') {
    const firstFailure = booking.paymentStatus !== 'failed';
    booking.paymentStatus = 'failed';
    await booking.save();
    if (firstFailure) await notifyBooking(booking, booking.patient, 'Payment not completed', 'Your payment did not go through, so the booking is not confirmed.');
    if(booking.referralRewardReserved&&booking.referralRewardUsed>0){
      await User.updateOne({_id:booking.patient},{$inc:{referralRewardBalance:booking.referralRewardUsed}});
      booking.referralRewardReserved=false;await booking.save();
    }
  }
  return { paymentStatus: booking.paymentStatus, bookingStatus: booking.status, amount: booking.amount };
}

app.post('/api/payments/verify', auth('patient'), wrap(async (req, res) => {
  const orderId = cleanText(req.body.orderId, 60);
  if (!orderId) throw new Error('Cashfree order ID is required');
  const booking = await Booking.findOne({ cashfreeOrderId: orderId, patient: req.user._id });
  if (!booking) throw new Error('Payment order not found');
  res.json(await syncCashfreePayment(orderId));
}));

// Cashfree server-to-server webhook: verify signature on the exact raw request body.
app.post('/api/payments/cashfree/webhook', wrap(async (req, res) => {
  const ts = req.headers['x-webhook-timestamp'];
  const valid = verifyWebhookSignature(
    req.headers['x-webhook-signature'],
    ts,
    req.rawBody
  );
  if (!valid) return res.status(401).json({ error: 'Invalid Cashfree webhook signature' });
  // Reject webhooks older than 10 minutes to limit replay risk (signature already verified)
  const tsNum = Number(ts);
  if (!Number.isFinite(tsNum) || Math.abs(Date.now() / 1000 - tsNum) > 600) {
    return res.status(401).json({ error: 'Webhook timestamp too old or invalid' });
  }
  const orderId = req.body?.data?.order?.order_id || req.body?.data?.payment?.order_id;
  if (orderId) await syncCashfreePayment(String(orderId));
  res.json({ received: true });
}));

app.get('/api/bookings/mine', auth('patient', 'helper', 'admin'), wrap(async (req, res) => {
  const isAssoc = req.user.role === 'helper';
  const filter = isAssoc ? { helper: req.user._id } : { patient: req.user._id };

  // Reconcile pending Cashfree orders whenever a patient opens My bookings.
  // Payment is marked paid only after the server independently fetches the
  // Cashfree order and confirms its amount and PAID status.
  if (req.user.role === 'patient') {
    const pending = await Booking.find({
      patient: req.user._id,
      paymentStatus: 'pending',
      cashfreeOrderId: { $exists: true, $ne: '' },
    }).select('cashfreeOrderId').lean();

    await Promise.allSettled(pending.map(async (booking) => {
      try {
        await syncCashfreePayment(booking.cashfreeOrderId);
      } catch (error) {
        console.warn('Cashfree booking reconciliation failed:', booking.cashfreeOrderId, error.message);
      }
    }));
  }

  const list = await Booking.find(filter)
    .populate('helper', 'name phone').populate('patient', 'name phone').sort('startTime');
  res.json(list);
}));

app.get('/api/bookings/open', auth('helper'), wrap(async (req, res) => {
  const cityKey=String(req.user.city||'').trim().toLowerCase();
  const covered=new Set((req.user.hospitalCoverage||[]).filter(h=>String(h.city||'').trim().toLowerCase()===cityKey).map(h=>String(h.nameKey||h.name||'').trim().toLowerCase()).filter(Boolean));
  if(!covered.size)return res.json([]);
  const list = await Booking.find({ status: 'pending', paymentStatus: 'paid', city: cityKey, startTime: { $gte: new Date() } })
    .populate('patient', 'name').sort('startTime');
  const busy=await Booking.find({helper:req.user._id,status:{$in:BUSY},startTime:{$lt:new Date(Date.now()+240*60*60*1000)},endTime:{$gt:new Date()}}).select('startTime endTime').lean();
  res.json(list.filter(b=>covered.has(String(b.hospital||'').trim().toLowerCase())&&!busy.some(x=>x.startTime<b.endTime&&x.endTime>b.startTime)));
}));

// "Accept karne se pehle" checklist: har shart pass/fail + reason (same rules as accept below).
app.get('/api/bookings/:id/eligibility', auth('helper'), wrap(async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) throw new Error('Invalid booking');
  const b0 = await Booking.findOne({ _id: req.params.id, status: 'pending', paymentStatus: 'paid' });
  if (!b0) throw new Error('This booking is no longer available');
  const clash = !!(await Booking.findOne({ helper: req.user._id, status: { $in: BUSY }, startTime: { $lt: b0.endTime }, endTime: { $gt: b0.startTime } }).select('_id'));
  res.json({ bookingId: b0._id, ...acceptChecks(req.user, b0, { clash }) });
}));

app.post('/api/bookings/:id/accept', auth('helper'), wrap(async (req, res) => {
  if (!req.user.verified) throw new Error('Your account must be verified by the admin first');
  if (req.user.available === false) throw new Error('Switch your availability on before accepting a job');
  const b0 = await Booking.findOne({ _id: req.params.id, status: 'pending', paymentStatus: 'paid' });
  if (!b0) throw new Error('This booking is no longer available');
  if (String(req.user.city || '').trim().toLowerCase() !== String(b0.city || '').trim().toLowerCase()) {
    throw new Error('You can only accept jobs in your registered city');
  }
  const covered=(req.user.hospitalCoverage||[]).some(h=>String(h.nameKey||h.name||'').trim().toLowerCase()===String(b0.hospital||'').trim().toLowerCase()&&String(h.city||'').trim().toLowerCase()===String(b0.city||'').trim().toLowerCase());
  if(!covered)throw new Error('This hospital is not in your registered service coverage');
  const leaveDays = daysBetween(b0.startTime, b0.endTime);
  if (leaveDays.some((day) => (req.user.leaveDates || []).includes(day))) throw new Error('You have marked leave during this booking');
  if (b0.startTime < new Date()) throw new Error('This booking has already started');
  const clash = await Booking.findOne({
    helper: req.user._id, status: { $in: BUSY }, startTime: { $lt: b0.endTime }, endTime: { $gt: b0.startTime },
  });
  if (clash) throw new Error('You already have another job at that time');
  const b = await Booking.findOneAndUpdate(
    { _id: req.params.id, status: 'pending', paymentStatus: 'paid' },
    { helper: req.user._id, status: 'accepted' }, { new: true });
  if (!b) throw new Error('This booking is no longer available');
  await notifyBooking(b, b.patient, 'Care Associate confirmed', 'Your Care Associate has accepted the booking.');
  await notifyBooking(b, req.user._id, 'Booking accepted', 'You have accepted a patient booking.');
  const remaining=await freeAssociates(b.city,b.startTime,b.endTime,b.hospital);
  await Promise.all(remaining.filter(a=>String(a._id)!==String(req.user._id)).map(a=>notifyBooking(b,a._id,'Request no longer available','This patient request has been assigned to another Care Associate.')));
  res.json(b);
}));

// ---------- Associate-provided arrival ETA ----------
app.post('/api/bookings/:id/eta', auth('helper'), wrap(async (req, res) => {
  const booking = await Booking.findOne({ _id: req.params.id, helper: req.user._id, status: { $in: ['accepted', 'on_the_way'] }, paymentStatus: 'paid' });
  if (!booking) throw new Error('ETA can be shared only for your confirmed booking before duty starts');
  const minutes = Number(req.body.minutes);
  if (!Number.isInteger(minutes) || minutes < 1 || minutes > 600) throw new Error('ETA must be between 1 and 600 minutes');
  booking.etaMinutes = minutes;
  booking.etaUpdatedAt = new Date();
  await booking.save();
  await notifyBooking(booking, booking.patient, 'Care Associate arrival ETA', 'Your Care Associate shared an ETA of ' + minutes + ' minutes.');
  res.json({ etaMinutes: minutes, etaUpdatedAt: booking.etaUpdatedAt });
}));

// ---------- Secure booking chat ----------
async function participantBooking(req, bookingId) {
  const booking = await Booking.findById(bookingId);
  if (!booking || ![String(booking.patient), String(booking.helper)].includes(String(req.user._id))) {
    throw new Error('Booking not found or access denied');
  }
  if (!['accepted', 'on_the_way', 'ongoing'].includes(booking.status)) throw new Error('Chat is available only for confirmed active bookings');
  return booking;
}

app.get('/api/bookings/:id/chat', auth('patient', 'helper', 'admin'), wrap(async (req, res) => {
  const booking = await participantBooking(req, req.params.id);
  const messages = await Booking.populate(booking.chatMessages.slice(-100), { path: 'sender', select: 'name role' });
  res.json(messages);
}));

app.post('/api/bookings/:id/chat', auth('patient', 'helper', 'admin'), wrap(async (req, res) => {
  const booking = await participantBooking(req, req.params.id);
  const message = cleanText(req.body.text, 2000);
  if (!message) throw new Error('Please type a message');
  booking.chatMessages.push({ sender: req.user._id, text: message });
  if (booking.chatMessages.length > 200) booking.chatMessages = booking.chatMessages.slice(-200);
  await booking.save();
  const recipient = String(booking.patient) === String(req.user._id) ? booking.helper : booking.patient;
  await notifyUser(recipient, 'New booking message', message.slice(0, 100), { type: 'chat', bookingId: String(booking._id), screen: 'chat' });
  const saved = booking.chatMessages[booking.chatMessages.length - 1];
  res.json({ ...saved.toObject(), sender: { _id: req.user._id, name: req.user.name, role: req.user.role } });
}));

// Care Associate switches ON duty when joining the patient
app.post('/api/bookings/:id/start', auth('helper'), wrap(async (req, res) => {
  if (!req.user.verified) throw new Error('Your account must be verified by the admin first');
  if (await Booking.findOne({ helper: req.user._id, status: 'ongoing' })) {
    throw new Error('You already have a job in progress. Switch it off first');
  }
  const b0 = await Booking.findOne({ _id: req.params.id, helper: req.user._id, status: { $in: ['accepted', 'on_the_way'] }, paymentStatus: 'paid' });
  if (!b0) throw new Error('Booking not found');
  if (Date.now() < b0.startTime.getTime() - 60 * 60 * 1000) {
    throw new Error('You can switch on duty only within 1 hour of the scheduled start time');
  }
  if (Date.now() >= b0.endTime.getTime()) throw new Error('The scheduled booking time has already ended');
  const b = await Booking.findOneAndUpdate(
    { _id: b0._id, status: { $in: ['accepted', 'on_the_way'] } }, { status: 'ongoing', actualStart: new Date() }, { new: true });
  if (!b) throw new Error('Booking not found');
  await notifyBooking(b, b.patient, 'Duty started', 'Your Care Associate has started the duty.');
  res.json(b);
}));

// ...and OFF duty as soon as the work is finished
app.post('/api/bookings/:id/end', auth('helper'), wrap(async (req, res) => {
  const b0 = await Booking.findOne({ _id: req.params.id, helper: req.user._id, status: 'ongoing' });
  if (!b0) throw new Error('This job is not in progress');
  const now = new Date();
  const minutes = Math.max(1, Math.round((now - b0.actualStart) / 60000));
  const b = await Booking.findOneAndUpdate(
    { _id: b0._id, status: 'ongoing' },
    { status: 'completed', actualEnd: now, actualMinutes: minutes }, { new: true });
  if (!b) throw new Error('This job has already been completed or changed');
  await notifyBooking(b, b.patient, 'Duty completed', 'Your Care Associate has completed the duty.');
  await notifyBooking(b, req.user._id, 'Duty completed', 'Your duty has been marked complete.');
  // Referral reward: the referrer earns on every completed paid booking.
  try { await creditReferralReward(b); } catch (error) { console.error('Referral reward credit failed:', error.message); }
  res.json(b);
}));

app.post('/api/bookings/:id/cancel', auth('patient'), wrap(async (req, res) => {
  const existing = await Booking.findOne({ _id: req.params.id, patient: req.user._id });
  if (existing?.paymentStatus === 'paid') {
    throw new Error('This booking has already been paid. Contact support to arrange cancellation and refund.');
  }
  const reason = String(req.body?.reason || '').trim().slice(0, 200);
  const b = await Booking.findOneAndUpdate(
    { _id: req.params.id, patient: req.user._id, status: { $in: ['awaiting_payment', 'pending', 'accepted'] }, paymentStatus: { $ne: 'paid' } },
    { status: 'cancelled', ...(reason ? { cancelReason: reason } : {}) }, { new: true });
  if (!b) throw new Error('This booking cannot be cancelled');
  await notifyBooking(b, b.patient, 'Booking cancelled', 'Your booking has been cancelled.');
  if (b.helper) await notifyBooking(b, b.helper, 'Booking cancelled', 'The patient cancelled this booking.');
  await alertAdmin('Booking cancelled', { Name: req.user.name, Phone: req.user.phone, Hospital: b.hospital, City: b.city, Reason: reason, 'Booking ID': String(b._id) });
  res.json({ ...b.toObject?.() ? b.toObject() : b, refundStatus: 'not_applicable', message: reason ? 'Cancelled. Reason saved.' : 'Cancelled.' });
}));

// ---------- Admin ----------
app.get('/api/admin/users', auth('admin'), wrap(async (req, res) => {
  // Optional filters: ?role=patient|helper  ?need=queue (what the patient asked help for)  ?q=name/phone/city
  const query = { role: { $ne: 'admin' } };
  if (['patient', 'helper'].includes(req.query.role)) query.role = req.query.role;
  if (req.query.need === 'none') query.$or = [{ needs: { $exists: false } }, { needs: { $size: 0 } }];
  else if (req.query.need) { if (!NEED_KEYS.includes(String(req.query.need))) throw new Error('Unknown need'); query.needs = String(req.query.need); }
  const q = String(req.query.q || '').trim().slice(0, 60);
  if (q) { const rx = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i'); query.$and = [{ $or: [{ name: rx }, { phone: rx }, { city: rx }, { email: rx }] }]; }
  res.json((await User.find(query).sort('-createdAt').limit(2000)).map(pub));
}));

app.get('/api/admin/users/:id/aadhaar', auth('admin'), wrap(async (req, res) => {
  if (!/^[a-f0-9]{24}$/.test(req.params.id)) throw new Error('Invalid user');
  const user = await User.findById(req.params.id).select('+aadhaarPublicId +aadhaarFormat');
  if (!user || !user.aadhaarUploaded || !user.aadhaarPublicId) throw new Error('No Aadhaar uploaded');
  const document = await downloadAadhaar(user.aadhaarPublicId, user.aadhaarFormat);
  res.set('Content-Type', document.contentType);
  res.set('Content-Disposition', 'inline; filename="aadhaar-document"');
  res.set('Cache-Control', 'private, no-store, max-age=0');
  res.set('Pragma', 'no-cache');
  res.set('X-Content-Type-Options', 'nosniff');
  res.send(document.buffer);
}));

app.get('/api/admin/users/:id/kyc/:type', auth('admin'), wrap(async (req, res) => {
  const { id, type } = req.params;
  if (!/^[a-f0-9]{24}$/.test(id) || !['pan', 'photo'].includes(type)) throw new Error('Invalid document');
  const user = await User.findById(id).select(`+${type}PublicId +${type}Format`);
  if (!user?.[`${type}PublicId`]) throw new Error('Document not uploaded');
  const document = await downloadAadhaar(user[`${type}PublicId`], user[`${type}Format`]);
  res.set('Content-Type', document.contentType);
  res.set('Content-Disposition', 'inline');
  res.set('Cache-Control', 'private, no-store, max-age=0');
  res.set('X-Content-Type-Options', 'nosniff');
  res.send(document.buffer);
}));

app.delete('/api/admin/users/:id/aadhaar', auth('admin'), wrap(async (req, res) => {
  if (!/^[a-f0-9]{24}$/.test(req.params.id)) throw new Error('Invalid user');
  const user = await User.findById(req.params.id).select('+aadhaarPublicId +aadhaarFormat');
  if (!user || !user.aadhaarUploaded || !user.aadhaarPublicId) throw new Error('No Aadhaar uploaded');
  const publicId = user.aadhaarPublicId;
  await deleteAadhaar(publicId);
  user.aadhaarPublicId = undefined;
  user.aadhaarFormat = undefined;
  user.aadhaarUploaded = false;
  user.aadhaarAt = undefined;
  user.verified = false;
  await user.save();
  res.json({ deleted: true });
}));

app.post('/api/admin/users/:id/verify', auth('admin'), wrap(async (req, res) => {
  const u = await User.findById(req.params.id);
  if (!u) throw new Error('User not found');
  if (u.role !== 'helper') throw new Error('Only Care Associate accounts can be verified');
  if (!u.verified && (!(u.aadhaarUploaded || u.panUploaded) || !u.upiId)) {
    throw new Error('Aadhaar or PAN, and a UPI ID, are required before verification');
  }
  u.verified = !u.verified;
  await u.save();
  await notifyUser(u._id, u.verified ? 'Account verified' : 'Verification removed', u.verified ? 'You can now accept Care Associate jobs.' : 'Your account needs review again. Contact support.', { type: 'verification', screen: 'profile' });
  res.json(pub(u));
}));


app.post('/api/admin/bookings/:id/assign', auth('admin'), wrap(async (req,res) => {
 const helperId=String(req.body.helperId||'');
 if(!mongoose.isValidObjectId(req.params.id)||!mongoose.isValidObjectId(helperId))throw new Error('Choose a valid booking and Care Associate');
 const booking=await Booking.findOne({_id:req.params.id,status:'pending',paymentStatus:'paid',helper:{$exists:false}});
 if(!booking)throw new Error('Only paid, unassigned pending bookings can be assigned');
 const helper=await User.findOne({_id:helperId,role:'helper',verified:true,isSuspended:{$ne:true},available:{$ne:false}});
 if(!helper)throw new Error('Care Associate must be verified, active and available');
 if(String(helper.city||'').trim().toLowerCase()!==String(booking.city||'').trim().toLowerCase())throw new Error('Care Associate must be registered in the booking city');
 if(daysBetween(booking.startTime,booking.endTime).some(day=>(helper.leaveDates||[]).includes(day)))throw new Error('Care Associate has leave during this booking');
 if(booking.startTime<new Date())throw new Error('This booking has already started');
 const clash=await Booking.findOne({helper:helper._id,status:{$in:BUSY},startTime:{$lt:booking.endTime},endTime:{$gt:booking.startTime}});
 if(clash)throw new Error('Care Associate already has an overlapping active booking');
 const updated=await Booking.findOneAndUpdate({_id:booking._id,status:'pending',paymentStatus:'paid',helper:{$exists:false}},{$set:{helper:helper._id,status:'accepted'}},{new:true}).populate('patient','name phone').populate('helper','name phone');
 if(!updated)throw new Error('Booking was changed by another request; refresh and try again');
 await notifyBooking(updated,updated.patient._id,'Care Associate assigned','A Care Associate has been assigned to your booking.');
 await notifyBooking(updated,helper._id,'New booking assigned','An administrator assigned a patient booking to you.');
 res.json({booking:updated});
}));

app.post('/api/admin/bookings/:id/unassign', auth('admin'), wrap(async(req,res)=>{
 const booking=await Booking.findOne({_id:req.params.id,status:'accepted',paymentStatus:'paid'});
 if(!booking||!booking.helper)return res.status(409).json({error:'Only an accepted booking can be reassigned'});
 const previous=booking.helper;
 booking.helper=undefined;
 booking.status='pending';
 await booking.save();
 await notifyBooking(booking,booking.patient,'Care Associate reassignment','Your booking is being reassigned by the operations team.');
 await notifyBooking(booking,previous,'Booking reassigned','An administrator reassigned this booking.');
 res.json({booking});
}));

app.get('/api/admin/bookings', auth('admin'), wrap(async (req, res) => {
  const list = await Booking.find().populate('patient', 'name phone').populate('helper', 'name phone upiId').sort('-createdAt');
  const revenue = list.filter((b) => b.status === 'completed' && b.paymentStatus === 'paid').reduce((s, b) => s + b.amount, 0);
  res.json({ revenue, bookings: list });
}));

mountReferralRoutes(app,{auth,wrap,newCode:()=>'CA'+crypto.randomBytes(5).toString('hex').toUpperCase()});

function requireSuperAdmin(req,res){if(!isPrimaryAdmin(req.user)){res.status(403).json({error:'Only the configured primary administrator can manage admin staff'});return false;}return true;}
app.get('/api/admin/staff',auth('admin'),wrap(async(req,res)=>{
 if(!requireSuperAdmin(req,res))return;
 const staff=await User.find({role:'admin',adminPermissions:{$exists:true}}).select('name phone email adminPermissions adminRoleTemplate createdAt').sort('name');
 res.json({items:staff,templates:templateList(),permissions:ADMIN_PERMISSIONS});
}));
app.post('/api/admin/staff',auth('admin'),wrap(async(req,res)=>{
 if(!requireSuperAdmin(req,res))return;
 const name=cleanText(req.body.name,80),phone=cleanText(req.body.phone,20),email=cleanText(req.body.email,254).toLowerCase(),password=typeof req.body.password==='string'?req.body.password:'';
 if(!name||!phone||!validEmail(email)||!/^\d{6}$/.test(password))throw new Error('Enter the staff name, mobile number and an exactly 6-digit numeric password');
 const {permissions,template}=resolvePermissions(req.body); // a role template (Support staff / Finance staff) or a custom list
 if(await User.findOne({$or:[{phone},{email}]}))throw new Error('This mobile number or email is already registered');
 const user=await User.create({name,phone,email,emailVerified:false,city:'all',role:'admin',verified:true,adminPermissions:permissions,adminRoleTemplate:template,password:await bcrypt.hash(password,12)});
 res.status(201).json({id:user._id,name:user.name,phone:user.phone,email:user.email,adminPermissions:user.adminPermissions,adminRoleTemplate:user.adminRoleTemplate});
}));
app.patch('/api/admin/staff/:id',auth('admin'),wrap(async(req,res)=>{
 if(!requireSuperAdmin(req,res))return;
 if(!mongoose.isValidObjectId(req.params.id))throw new Error('Invalid admin staff account');
 const {permissions,template}=resolvePermissions(req.body);
 const user=await User.findOneAndUpdate({_id:req.params.id,role:'admin',adminPermissions:{$exists:true}},{$set:{adminPermissions:permissions,adminRoleTemplate:template}},{new:true});
 if(!user)throw new Error('Admin staff account not found');
 res.json({id:user._id,name:user.name,phone:user.phone,adminPermissions:user.adminPermissions,adminRoleTemplate:user.adminRoleTemplate});
}));
app.patch('/api/admin/staff/:id/email',auth('admin'),wrap(async(req,res)=>{
 if(!requireSuperAdmin(req,res))return;
 if(!mongoose.isValidObjectId(req.params.id))throw new Error('Invalid admin staff account');
 const email=cleanText(req.body.email,254).toLowerCase();
 if(!validEmail(email))throw new Error('Enter a valid staff email address');
 const user=await User.findOne({_id:req.params.id,role:'admin',adminPermissions:{$exists:true}});
 if(!user)throw new Error('Admin staff account not found');
 if(await User.exists({email,_id:{$ne:user._id}}))throw new Error('This email is already registered to another account');
 user.email=email;user.emailVerified=false;await user.save();
 res.json({id:user._id,email:user.email,emailVerified:false,message:'Staff OTP email updated. The staff member must verify it on their next sign-in.'});
}));

// Primary-admin security inventory: detect database accounts whose admin role is not
// anchored to ADMIN_PHONE and which were not created as delegated staff accounts.
app.get('/api/admin/security/admin-accounts',auth('admin'),wrap(async(req,res)=>{
 if(!requireSuperAdmin(req,res))return;
 const accounts=await User.find({role:'admin'}).select('name phone email adminPermissions adminRoleTemplate createdAt').sort('createdAt');
 res.json({items:accounts.map(user=>({
  id:String(user._id),name:user.name,phone:user.phone,email:user.email||'',
  isPrimary:isPrimaryAdmin(user),
  isStaff:isDelegatedAdmin(user),
  isUnrecognized:!isPrimaryAdmin(user)&&!isDelegatedAdmin(user),
  adminPermissions:user.adminPermissions||[],createdAt:user.createdAt
 }))});
}));
app.patch('/api/admin/security/admin-accounts/:id/revoke',auth('admin'),wrap(async(req,res)=>{
 if(!requireSuperAdmin(req,res))return;
 if(!mongoose.isValidObjectId(req.params.id))throw new Error('Invalid administrator account');
 if(!['patient','helper'].includes(req.body?.targetRole))throw new Error('Choose patient or helper as the restored account role');
 if(req.body?.confirm!=='REVOKE ADMIN ACCESS')throw new Error('Type REVOKE ADMIN ACCESS to confirm this change');
 const user=await User.findOne({_id:req.params.id,role:'admin'});
 if(!user)throw new Error('Administrator account not found');
 if(cleanText(user.phone,20)===cleanText(process.env.ADMIN_PHONE,20))return res.status(409).json({error:'The configured primary administrator cannot be revoked.'});
 user.role=req.body.targetRole;
 user.adminPermissions=undefined;
 user.adminRoleTemplate=undefined;
 user.isSuspended=true;
 user.suspensionReason='Administrator access revoked after security review';
 user.suspendedAt=new Date();
 user.suspendedBy=req.user._id;
 if(user.role==='helper')user.verified=false;
 await user.save();
 await AuditLog.create({actor:req.user._id,action:'revoke_admin_access',resource:'user:'+String(user._id),outcome:'success'});
 res.json({id:String(user._id),role:user.role,message:'Administrator access was revoked. Review the restored account role and reset its password if needed.'});
}));

// ---------- Start ----------
async function start() {
  await ensureInitialized();
  app.listen(process.env.PORT || 5001, () => console.log('Server is running on port', process.env.PORT || 5001));
}

if (require.main === module) {
  start().catch((e) => { console.error('Startup error:', e.message); process.exit(1); });
}

// Vercel's Express runtime expects the Express application itself as the
// CommonJS export. Attach named helpers for existing tests and local tooling.
app.app = app;
app.start = start;
app.ensureInitialized = ensureInitialized;
app.parseRange = parseRange;
app.freeAssociates = freeAssociates;
module.exports = app;
