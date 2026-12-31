'use strict';

const ADMIN_PERMISSIONS = Object.freeze([
  'dashboard', 'users', 'bookings', 'finance', 'reports', 'support',
  'safety', 'documents', 'notifications', 'diagnostics', 'staff', 'website',
]);

const TEMPLATES = Object.freeze({
  support: Object.freeze(['dashboard', 'users', 'bookings', 'support', 'safety', 'documents', 'notifications']),
  finance: Object.freeze(['dashboard', 'bookings', 'finance', 'reports']),
});

function templateList() {
  return [
    { id: 'support', name: 'Support staff', permissions: [...TEMPLATES.support] },
    { id: 'finance', name: 'Finance staff', permissions: [...TEMPLATES.finance] },
    { id: 'custom', name: 'Custom', permissions: [] },
  ];
}

function resolvePermissions(input = {}) {
  const template = String(input.template || input.adminRoleTemplate || 'custom').trim().toLowerCase();
  if (template !== 'custom') {
    if (!Object.prototype.hasOwnProperty.call(TEMPLATES, template)) throw new Error('Choose a valid admin role template');
    return { permissions: [...TEMPLATES[template]], template };
  }
  const requested = Array.isArray(input.permissions) ? input.permissions : [];
  const permissions = [...new Set(requested.map((value) => String(value).trim()).filter((value) => ADMIN_PERMISSIONS.includes(value)))];
  if (!permissions.length) throw new Error('Select at least one valid admin permission');
  return { permissions, template: 'custom' };
}

module.exports = { ADMIN_PERMISSIONS, templateList, resolvePermissions };
