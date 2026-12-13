// Push + in-app notifications.
// Android devices receive pushes through Firebase Cloud Messaging (FCM, via firebase-admin).
// iOS / older app builds that registered an Expo push token keep working through the Expo push service.
const { User, Notification, NotificationPreference, NotificationDelivery } = require('./models');

const EXPO_TOKEN_RE = /^Expo(nent)?PushToken\[.+\]$/;
const FCM_TOKEN_RE = /^[A-Za-z0-9_\-:.]{50,4096}$/;
const MAX_TOKENS_PER_USER = 10;
const TOKEN_FIELDS = { fcm: 'fcmTokens', expo: 'expoPushTokens' };
const DEAD_FCM_CODES = new Set(['messaging/registration-token-not-registered', 'messaging/invalid-registration-token']);
const ANDROID_CHANNEL = 'booking-updates';

const isFcmToken = (token) => FCM_TOKEN_RE.test(String(token || ''));
const isExpoToken = (token) => EXPO_TOKEN_RE.test(String(token || ''));

// ---------- helpers (pure, unit tested) ----------
function kindFor(data = {}) {
  if (data.screen === 'chat' || data.type === 'chat') return 'chat';
  if (data.type === 'booking_update') return 'booking';
  return 'account';
}

function allowedByPrefs(prefs, kind) {
  const p = { pushEnabled: true, bookingUpdates: true, chatMessages: true, marketing: false, ...(prefs || {}) };
  if (p.pushEnabled === false) return false;
  if (kind === 'booking') return p.bookingUpdates !== false;
  if (kind === 'chat') return p.chatMessages !== false;
  if (kind === 'marketing') return p.marketing === true;
  return true;
}

// FCM data payloads only accept string values.
function stringifyData(data = {}) {
  const out = {};
  for (const [key, value] of Object.entries(data)) {
    if (value === undefined || value === null) continue;
    out[key] = typeof value === 'object' ? JSON.stringify(value) : String(value);
  }
  return out;
}

function fcmMessage(tokens, title, body, data = {}) {
  return {
    tokens,
    notification: { title, body },
    data: stringifyData(data),
    android: { priority: 'high', notification: { channelId: ANDROID_CHANNEL, sound: 'default' } },
    apns: { payload: { aps: { sound: 'default' } } },
  };
}

const normalizeKey = (key) => String(key).replace(/\\n/g, '\n').replace(/^"|"$/g, '');

// Reads the Firebase service account from the environment. Returns null when push via FCM is not configured.
function firebaseCredentialFromEnv(env = process.env) {
  if (env.FIREBASE_SERVICE_ACCOUNT_JSON) {
    const json = JSON.parse(env.FIREBASE_SERVICE_ACCOUNT_JSON);
    if (json.private_key) json.private_key = normalizeKey(json.private_key);
    return { kind: 'json', value: json };
  }
  if (env.FIREBASE_PROJECT_ID && env.FIREBASE_CLIENT_EMAIL && env.FIREBASE_PRIVATE_KEY) {
    return { kind: 'json', value: { projectId: env.FIREBASE_PROJECT_ID, clientEmail: env.FIREBASE_CLIENT_EMAIL, privateKey: normalizeKey(env.FIREBASE_PRIVATE_KEY) } };
  }
  if (env.GOOGLE_APPLICATION_CREDENTIALS) return { kind: 'adc' };
  return null;
}

// ---------- Firebase ----------
let messagingCache; // undefined: not tried yet, null: unavailable
function getMessagingClient() {
  if (messagingCache !== undefined) return messagingCache;
  try {
    const credential = firebaseCredentialFromEnv();
    if (!credential) { messagingCache = null; return null; }
    const { initializeApp, getApps, cert, applicationDefault } = require('firebase-admin/app');
    const { getMessaging } = require('firebase-admin/messaging');
    const app = getApps().find((a) => a.name === 'care-associate-push')
      || initializeApp({ credential: credential.kind === 'adc' ? applicationDefault() : cert(credential.value) }, 'care-associate-push');
    messagingCache = getMessaging(app);
  } catch (error) {
    console.warn('Firebase push is not available:', error.message);
    messagingCache = null;
  }
  return messagingCache;
}
const firebaseConfigured = () => !!getMessagingClient();
function setMessagingClientForTests(client) { messagingCache = client; }

// ---------- delivery log ----------
async function logDelivery(userId, kind, status, providerStatus, errorCode) {
  try {
    await NotificationDelivery.create({ user: userId, kind, status, providerStatus, errorCode });
  } catch (error) {
    console.warn('Notification delivery log failed:', error.message);
  }
}

// ---------- providers ----------
async function sendViaFcm(tokens, title, body, data) {
  const messaging = getMessagingClient();
  if (!messaging) return { provider: 'fcm', attempted: tokens.length, sent: 0, failed: tokens.length, dead: [], errorCode: 'firebase_not_configured' };
  const dead = [];
  let sent = 0;
  let failed = 0;
  let errorCode;
  for (let i = 0; i < tokens.length; i += 500) {
    const chunk = tokens.slice(i, i + 500);
    const result = await messaging.sendEachForMulticast(fcmMessage(chunk, title, body, data));
    sent += result.successCount;
    failed += result.failureCount;
    result.responses.forEach((item, index) => {
      if (item.success) return;
      const code = item.error?.code || 'unknown';
      errorCode = errorCode || code;
      if (DEAD_FCM_CODES.has(code)) dead.push(chunk[index]);
    });
  }
  return { provider: 'fcm', attempted: tokens.length, sent, failed, dead, errorCode };
}

async function sendViaExpo(tokens, title, body, data) {
  const messages = tokens.map((to) => ({ to, sound: 'default', title, body, data, channelId: ANDROID_CHANNEL, priority: 'high' }));
  const response = await fetch('https://exp.host/--/api/v2/push/send', {
    method: 'POST',
    headers: { Accept: 'application/json', 'Accept-encoding': 'gzip, deflate', 'Content-Type': 'application/json' },
    body: JSON.stringify(messages),
  });
  if (!response.ok) throw new Error('Expo push gateway returned ' + response.status);
  const result = await response.json();
  const dead = [];
  let sent = 0;
  let errorCode;
  (result.data || []).forEach((item, index) => {
    if (item.status === 'ok') { sent += 1; return; }
    errorCode = errorCode || item.details?.error || 'unknown';
    if (item.details?.error === 'DeviceNotRegistered') dead.push(tokens[index]);
  });
  return { provider: 'expo', attempted: tokens.length, sent, failed: tokens.length - sent, dead, errorCode };
}

// Sends a push to every registered device of a user. Never throws.
async function sendPushToUser(userId, title, body, data = {}, options = {}) {
  const kind = options.kind || kindFor(data);
  const summary = { kind, delivered: 0, skipped: null, results: [] };
  try {
    const [user, prefs] = await Promise.all([
      User.findById(userId).select('fcmTokens expoPushTokens'),
      NotificationPreference.findOne({ user: userId }).lean(),
    ]);
    const fcmTokens = (user?.fcmTokens || []).filter(isFcmToken);
    const expoTokens = (user?.expoPushTokens || []).filter(isExpoToken);
    if (!fcmTokens.length && !expoTokens.length) { summary.skipped = 'no_device'; return summary; }
    if (!options.force && !allowedByPrefs(prefs, kind)) {
      summary.skipped = 'preferences';
      await logDelivery(userId, kind, 'skipped', 'preferences');
      return summary;
    }
    const jobs = [];
    if (fcmTokens.length) jobs.push(['fcm', sendViaFcm(fcmTokens, title, body, data)]);
    if (expoTokens.length) jobs.push(['expo', sendViaExpo(expoTokens, title, body, data)]);
    const settled = await Promise.allSettled(jobs.map(([, promise]) => promise));
    for (let i = 0; i < settled.length; i += 1) {
      const provider = jobs[i][0];
      const outcome = settled[i];
      if (outcome.status === 'rejected') {
        console.warn(`${provider} push failed:`, outcome.reason?.message);
        summary.results.push({ provider, sent: 0, failed: 1, errorCode: 'request_failed' });
        await logDelivery(userId, kind, 'failed', provider, 'request_failed');
        continue;
      }
      const result = outcome.value;
      summary.delivered += result.sent;
      summary.results.push({ provider, sent: result.sent, failed: result.failed, errorCode: result.errorCode });
      await logDelivery(userId, kind, result.sent ? 'sent' : 'failed', `${provider}:${result.sent}/${result.attempted}`, result.errorCode);
      if (result.dead.length) await User.updateOne({ _id: userId }, { $pull: { [TOKEN_FIELDS[provider]]: { $in: result.dead } } });
    }
  } catch (error) {
    console.warn('Push notification failed:', error.message);
  }
  return summary;
}

// ---------- token registration ----------
async function registerPushToken(userId, provider, token) {
  const field = TOKEN_FIELDS[provider];
  if (!field) throw new Error('Unknown push provider');
  // A device token belongs to one account: remove it from anyone who used this phone before.
  await User.updateMany({ _id: { $ne: userId }, [field]: token }, { $pull: { [field]: token } });
  await User.updateOne({ _id: userId }, { $pull: { [field]: token } });
  await User.updateOne({ _id: userId }, { $push: { [field]: { $each: [token], $slice: -MAX_TOKENS_PER_USER } } });
}

async function removePushToken(userId, provider, token) {
  const field = TOKEN_FIELDS[provider];
  if (!field) throw new Error('Unknown push provider');
  await User.updateOne({ _id: userId }, { $pull: { [field]: token } });
}

// ---------- history + push ----------
async function notifyUser(recipientId, title, body, data = {}, options = {}) {
  if (!recipientId) return;
  try {
    await Notification.create({ recipient: recipientId, title, body, data });
  } catch (error) {
    console.warn('Notification history save failed:', error.message);
  }
  await sendPushToUser(recipientId, title, body, data, options);
}

// `extra.screen` tells the app where a tap should land ('bookings' by default, or 'jobs', 'documents', ...).
async function notifyBooking(booking, recipientId, title, body, extra = {}) {
  if (!recipientId) return;
  const data = { type: 'booking_update', bookingId: String(booking._id), screen: 'bookings', ...extra };
  await notifyUser(recipientId, title, body, data);
}

module.exports = {
  sendPushToUser, notifyBooking, notifyUser,
  registerPushToken, removePushToken, firebaseConfigured,
  isFcmToken, isExpoToken, kindFor, allowedByPrefs, stringifyData, fcmMessage, firebaseCredentialFromEnv,
  setMessagingClientForTests, DEAD_FCM_CODES,
};
