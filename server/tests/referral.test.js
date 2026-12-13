const test = require('node:test');
const assert = require('node:assert/strict');
const { withdrawStatus } = require('../referrals');

const now = new Date('2026-12-13T00:00:00Z');
const daysAgo = (n) => new Date(now.getTime() - n * 86400000);

test('withdrawal opens at ₹1000 or after 30 days', () => {
  assert.equal(withdrawStatus(975, daysAgo(29), now).eligible, false);
  assert.equal(withdrawStatus(1000, daysAgo(1), now).eligible, true);
  assert.equal(withdrawStatus(25, daysAgo(30), now).eligible, true);
  assert.equal(withdrawStatus(0, daysAgo(60), now).eligible, false);
  assert.equal(withdrawStatus(500, null, now).eligible, false);
});
