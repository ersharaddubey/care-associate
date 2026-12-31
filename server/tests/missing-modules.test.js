'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { templateList, resolvePermissions } = require('../adminRoles');
const { acceptChecks } = require('../eligibility');

test('admin role templates expose support and finance bundles', () => {
  const templates = templateList();
  assert.deepEqual(templates.map((item) => item.id), ['support', 'finance', 'custom']);
  assert.ok(templates[0].permissions.includes('support'));
  assert.ok(templates[1].permissions.includes('finance'));
});

test('custom admin permissions are allow-listed and de-duplicated', () => {
  assert.deepEqual(resolvePermissions({ permissions: ['users', 'users', 'root'] }), {
    permissions: ['users'], template: 'custom',
  });
  assert.throws(() => resolvePermissions({ permissions: ['root'] }), /at least one valid/);
});

test('predefined role permissions cannot be expanded by request input', () => {
  assert.deepEqual(resolvePermissions({ template: 'finance', permissions: ['staff'] }).permissions,
    ['dashboard', 'bookings', 'finance', 'reports']);
  assert.throws(() => resolvePermissions({ template: 'owner' }), /valid admin role/);
});

test('eligibility accepts a verified, available associate with matching coverage', () => {
  const result = acceptChecks({
    verified: true, available: true, city: 'Varanasi', hospitalCoverage: [{ name: 'BHUs', city: 'Varanasi' }],
  }, {
    city: 'Varanasi', hospital: 'BHUs',
    startTime: new Date(Date.now() + 86400000), endTime: new Date(Date.now() + 90000000),
  });
  assert.equal(result.eligible, true);
  assert.ok(result.checks.every((item) => item.passed));
});

test('eligibility reports failed checks without allowing acceptance', () => {
  const result = acceptChecks({ verified: false, available: false, city: 'Delhi' }, {
    city: 'Varanasi', hospital: 'BHUs',
    startTime: new Date(Date.now() + 86400000), endTime: new Date(Date.now() + 90000000),
  }, { clash: true });
  assert.equal(result.eligible, false);
  assert.ok(result.reasons.length >= 5);
});
