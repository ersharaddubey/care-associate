const test = require('node:test');
const assert = require('node:assert/strict');
const { lines, flat } = require('../alerts');

test('real Expo push tokens are accepted', () => {
  const { isExpoToken } = require('../notifications');
  assert.ok(isExpoToken('ExponentPushToken[abc123]'));
  assert.ok(isExpoToken('ExpoPushToken[abc123]'));
  assert.ok(!isExpoToken('not-a-token'));
});

test('admin alert skips empty fields and fits a WhatsApp template', () => {
  assert.deepEqual(lines({ Name: 'Ravi', City: '', Drop: undefined }), ['Name: Ravi']);
  assert.equal(flat('a\nb\t    c'), 'a b c');
});
