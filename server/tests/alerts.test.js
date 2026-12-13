const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { lines, flat } = require('../alerts');

test('real Expo push tokens are accepted', () => {
  for (const file of ['index.js', 'notifications.js']) {
    const source = fs.readFileSync(path.join(__dirname, '..', file), 'utf8');
    const literal = source.match(/\/\^Expo\(nent\)\?PushToken.*?\$\//)[0];
    const pattern = new RegExp(literal.slice(1, -1));
    assert.ok(pattern.test('ExponentPushToken[abc123]'), file);
    assert.ok(!pattern.test('not-a-token'), file);
  }
});

test('admin alert skips empty fields and fits a WhatsApp template', () => {
  assert.deepEqual(lines({ Name: 'Ravi', City: '', Drop: undefined }), ['Name: Ravi']);
  assert.equal(flat('a\nb\t    c'), 'a b c');
});
