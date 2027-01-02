const mongoose = require('mongoose');
const { Booking, EmergencyRequest, IncidentReport, SupportTicket, Notification, CallbackRequest, AuditLog } = require('./models');

const COLLECTIONS = {
  bookings: Booking,
  emergency: EmergencyRequest,
  incidents: IncidentReport,
  support: SupportTicket,
  notifications: Notification,
  callbacks: CallbackRequest,
};

function primaryAdmin(req, res) {
  if (req.user?.role !== 'admin' || Array.isArray(req.user.adminPermissions)) {
    res.status(403).json({ error: 'Only the primary administrator can manage test data.' });
    return false;
  }
  return true;
}

function mountAdminMaintenance(app, auth) {
  const safe = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);
  app.get('/api/admin/test-data', auth('admin'), safe(async (req, res) => {
    if (!primaryAdmin(req, res)) return;
    const entries = await Promise.all(Object.entries(COLLECTIONS).map(async ([key, Model]) => ({
      key,
      count: await Model.countDocuments({ isTestData: true }),
    })));
    res.json({ items: entries, total: entries.reduce((sum, item) => sum + item.count, 0) });
  }));

  app.patch('/api/admin/test-data/:kind/:id', auth('admin'), safe(async (req, res) => {
    if (!primaryAdmin(req, res)) return;
    const Model = COLLECTIONS[req.params.kind];
    if (!Model || !mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ error: 'Choose a valid test-data record.' });
    }
    if (typeof req.body?.isTestData !== 'boolean') {
      return res.status(400).json({ error: 'isTestData must be true or false.' });
    }
    const record = await Model.findById(req.params.id);
    if (!record) return res.status(404).json({ error: 'Record not found.' });
    if (req.params.kind === 'bookings' && req.body.isTestData &&
      (['paid', 'refunded'].includes(record.paymentStatus) || record.status === 'completed')) {
      return res.status(409).json({ error: 'Paid, refunded or completed bookings cannot be marked as test data.' });
    }
    record.isTestData = req.body.isTestData;
    await record.save();
    res.json({ id: String(record._id), isTestData: record.isTestData });
  }));

  app.delete('/api/admin/test-data', auth('admin'), safe(async (req, res) => {
    if (!primaryAdmin(req, res)) return;
    if (req.body?.confirm !== 'DELETE TEST DATA') {
      return res.status(400).json({ error: 'Type DELETE TEST DATA to confirm this action.' });
    }
    const bookingFilter = { isTestData: true, paymentStatus: { $nin: ['paid', 'refunded'] }, status: { $ne: 'completed' } };
    const protectedBookings = await Booking.countDocuments({
      isTestData: true,
      $or: [{ paymentStatus: { $in: ['paid', 'refunded'] } }, { status: 'completed' }],
    });
    const deleted = {};
    const bookingResult = await Booking.deleteMany(bookingFilter);
    deleted.bookings = bookingResult.deletedCount || 0;
    for (const key of ['emergency', 'incidents', 'support', 'notifications', 'callbacks']) {
      const result = await COLLECTIONS[key].deleteMany({ isTestData: true });
      deleted[key] = result.deletedCount || 0;
    }
    const total = Object.values(deleted).reduce((sum, count) => sum + count, 0);
    await AuditLog.create({
      actor: req.user._id,
      action: 'delete_test_data',
      resource: 'admin_test_data',
      outcome: 'success',
    });
    res.json({ deleted, total, protectedBookings, message: 'Marked test records were deleted. Live user accounts and financial records were not touched.' });
  }));
}

module.exports = { mountAdminMaintenance };
