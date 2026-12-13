const test = require('node:test');
const assert = require('node:assert/strict');
const { app } = require('../index');
const { User, NotificationPreference, NotificationDelivery } = require('../models');
const push = require('../notifications');

const TOKEN_A = 'a'.repeat(20) + ':APA91b' + 'A'.repeat(140);
const TOKEN_B = 'b'.repeat(20) + ':APA91b' + 'B'.repeat(140);

function has(method, path) {
  return app._router.stack.some((layer) => layer.route && layer.route.path === path && layer.route.methods[method]);
}

// Replaces model methods for one test and restores them afterwards.
function stub(t, target, name, impl) {
  const original = target[name];
  target[name] = impl;
  t.after(() => { target[name] = original; });
}

function setupUser(t, { user, prefs = null }) {
  const calls = { updates: [], deliveries: [] };
  stub(t, User, 'findById', () => ({ select: async () => user }));
  stub(t, User, 'updateOne', async (...args) => { calls.updates.push(args); return {}; });
  stub(t, NotificationPreference, 'findOne', () => ({ lean: async () => prefs }));
  stub(t, NotificationDelivery, 'create', async (doc) => { calls.deliveries.push(doc); return doc; });
  return calls;
}

test('push token routes and test endpoint are mounted', () => {
  assert.equal(has('post', '/api/push-token'), true);
  assert.equal(has('delete', '/api/push-token'), true);
  assert.equal(has('post', '/api/push-test'), true);
});

test('token validators accept real-looking tokens and reject junk', () => {
  assert.equal(push.isFcmToken(TOKEN_A), true);
  assert.equal(push.isFcmToken('short'), false);
  assert.equal(push.isFcmToken('has spaces ' + 'x'.repeat(80)), false);
  assert.equal(push.isExpoToken('ExponentPushToken[abc123]'), true);
  assert.equal(push.isExpoToken(TOKEN_A), false);
});

test('notification kind is derived from the payload', () => {
  assert.equal(push.kindFor({ type: 'booking_update' }), 'booking');
  assert.equal(push.kindFor({ type: 'chat', screen: 'chat' }), 'chat');
  assert.equal(push.kindFor({ type: 'document' }), 'account');
  assert.equal(push.kindFor(), 'account');
});

test('user preferences are enforced per notification kind', () => {
  assert.equal(push.allowedByPrefs(null, 'booking'), true);
  assert.equal(push.allowedByPrefs({ pushEnabled: false }, 'account'), false);
  assert.equal(push.allowedByPrefs({ bookingUpdates: false }, 'booking'), false);
  assert.equal(push.allowedByPrefs({ bookingUpdates: false }, 'chat'), true);
  assert.equal(push.allowedByPrefs({ chatMessages: false }, 'chat'), false);
  assert.equal(push.allowedByPrefs({}, 'marketing'), false);
  assert.equal(push.allowedByPrefs({ marketing: true }, 'marketing'), true);
});

test('FCM payload uses string data values and the booking channel', () => {
  const message = push.fcmMessage([TOKEN_A], 'Title', 'Body', { bookingId: 42, screen: 'bookings', skip: undefined, nested: { a: 1 } });
  assert.deepEqual(message.tokens, [TOKEN_A]);
  assert.deepEqual(message.notification, { title: 'Title', body: 'Body' });
  assert.deepEqual(message.data, { bookingId: '42', screen: 'bookings', nested: '{"a":1}' });
  assert.equal(message.android.notification.channelId, 'booking-updates');
  assert.equal(message.android.priority, 'high');
});

test('Firebase credentials are read from env in every supported shape', () => {
  assert.equal(push.firebaseCredentialFromEnv({}), null);
  const json = push.firebaseCredentialFromEnv({ FIREBASE_SERVICE_ACCOUNT_JSON: JSON.stringify({ project_id: 'p', client_email: 'e@p.iam', private_key: 'line1\\nline2' }) });
  assert.equal(json.value.private_key, 'line1\nline2');
  const split = push.firebaseCredentialFromEnv({ FIREBASE_PROJECT_ID: 'p', FIREBASE_CLIENT_EMAIL: 'e@p.iam', FIREBASE_PRIVATE_KEY: '"k1\\nk2"' });
  assert.deepEqual(split.value, { projectId: 'p', clientEmail: 'e@p.iam', privateKey: 'k1\nk2' });
  assert.deepEqual(push.firebaseCredentialFromEnv({ GOOGLE_APPLICATION_CREDENTIALS: '/x.json' }), { kind: 'adc' });
  assert.equal(push.firebaseCredentialFromEnv({ FIREBASE_PROJECT_ID: 'p' }), null);
});

test('push goes through FCM and dead tokens are removed', async (t) => {
  const calls = setupUser(t, { user: { fcmTokens: [TOKEN_A, TOKEN_B], expoPushTokens: [] } });
  const sent = [];
  push.setMessagingClientForTests({
    sendEachForMulticast: async (message) => {
      sent.push(message);
      return { successCount: 1, failureCount: 1, responses: [{ success: true }, { success: false, error: { code: 'messaging/registration-token-not-registered' } }] };
    },
  });
  t.after(() => push.setMessagingClientForTests(undefined));
  const result = await push.sendPushToUser('u1', 'Hi', 'There', { type: 'booking_update', bookingId: 'b1' });
  assert.equal(result.delivered, 1);
  assert.equal(sent.length, 1);
  assert.deepEqual(sent[0].tokens, [TOKEN_A, TOKEN_B]);
  assert.deepEqual(calls.updates[0][1], { $pull: { fcmTokens: { $in: [TOKEN_B] } } });
  assert.equal(calls.deliveries[0].status, 'sent');
  assert.equal(calls.deliveries[0].providerStatus, 'fcm:1/2');
});

test('push is skipped when the user turned that kind off', async (t) => {
  const calls = setupUser(t, { user: { fcmTokens: [TOKEN_A], expoPushTokens: [] }, prefs: { chatMessages: false } });
  let called = false;
  push.setMessagingClientForTests({ sendEachForMulticast: async () => { called = true; return { successCount: 1, failureCount: 0, responses: [{ success: true }] }; } });
  t.after(() => push.setMessagingClientForTests(undefined));
  const result = await push.sendPushToUser('u1', 'Msg', 'Hello', { type: 'chat', screen: 'chat' });
  assert.equal(result.skipped, 'preferences');
  assert.equal(called, false);
  assert.equal(calls.deliveries[0].status, 'skipped');
});

test('forced test pushes ignore preferences', async (t) => {
  setupUser(t, { user: { fcmTokens: [TOKEN_A], expoPushTokens: [] }, prefs: { pushEnabled: false } });
  push.setMessagingClientForTests({ sendEachForMulticast: async () => ({ successCount: 1, failureCount: 0, responses: [{ success: true }] }) });
  t.after(() => push.setMessagingClientForTests(undefined));
  const result = await push.sendPushToUser('u1', 'Test', 'Body', { type: 'test' }, { kind: 'account', force: true });
  assert.equal(result.delivered, 1);
});

test('users without a registered device are skipped quietly', async (t) => {
  const calls = setupUser(t, { user: { fcmTokens: [], expoPushTokens: [] } });
  const result = await push.sendPushToUser('u1', 'Hi', 'There', {});
  assert.equal(result.skipped, 'no_device');
  assert.equal(calls.deliveries.length, 0);
});

test('missing Firebase configuration is logged as a failed delivery, never thrown', async (t) => {
  const calls = setupUser(t, { user: { fcmTokens: [TOKEN_A], expoPushTokens: [] } });
  push.setMessagingClientForTests(null);
  t.after(() => push.setMessagingClientForTests(undefined));
  const result = await push.sendPushToUser('u1', 'Hi', 'There', { type: 'booking_update' });
  assert.equal(result.delivered, 0);
  assert.equal(calls.deliveries[0].status, 'failed');
  assert.equal(calls.deliveries[0].errorCode, 'firebase_not_configured');
});

test('registering a device token moves it away from other accounts and caps the list', async (t) => {
  const updates = [];
  stub(t, User, 'updateMany', async (...args) => { updates.push(['many', ...args]); return {}; });
  stub(t, User, 'updateOne', async (...args) => { updates.push(['one', ...args]); return {}; });
  await push.registerPushToken('u1', 'fcm', TOKEN_A);
  assert.equal(updates[0][0], 'many');
  assert.deepEqual(updates[0][2], { $pull: { fcmTokens: TOKEN_A } });
  assert.deepEqual(updates[2][2], { $push: { fcmTokens: { $each: [TOKEN_A], $slice: -10 } } });
  await assert.rejects(() => push.registerPushToken('u1', 'sms', 'x'));
});
