const mongoose = require('mongoose');
const { User, Booking, EmergencyRequest, IncidentReport, SupportTicket, Notification, CallbackRequest, AuditLog, Payout, Review, PrivateDocument, Referral, ReferralWithdrawal, NotificationPreference, NotificationDelivery, ClientDiagnostic } = require('./models');

const COLLECTIONS = {
  bookings: Booking,
  users: User,
  emergency: EmergencyRequest,
  incidents: IncidentReport,
  support: SupportTicket,
  notifications: Notification,
  callbacks: CallbackRequest,
};

function primaryAdmin(req, res) {
  const configuredPhone = String(process.env.ADMIN_PHONE || '').trim();
  const accountPhone = String(req.user?.phone || '').trim();
  if (req.user?.role !== 'admin' || !configuredPhone || accountPhone !== configuredPhone || Array.isArray(req.user.adminPermissions)) {
    res.status(403).json({ error: 'Only the primary administrator can manage test data.' });
    return false;
  }
  return true;
}

function mountAdminMaintenance(app, auth) {
  const safe = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);
  app.get('/api/admin/test-data', auth('admin'), safe(async (req, res) => {
    if (!primaryAdmin(req, res)) return;
    const previewFields = {
      bookings: 'patientName patientProfile.name hospital city status paymentStatus createdAt',
      users: 'name phone city role createdAt',
      emergency: 'patientName contactPhone hospital city status createdAt',
      incidents: 'category status createdAt',
      support: 'subject role status createdAt',
      notifications: 'title body createdAt',
      callbacks: 'name phone city status createdAt',
    };
    const entries = await Promise.all(Object.entries(COLLECTIONS).map(async ([key, Model]) => {
      const filter = { isTestData: true };
      const deletableFilter = key === 'bookings'
        ? { ...filter, paymentStatus: { $nin: ['paid', 'refunded'] }, status: { $ne: 'completed' } }
        : filter;
      const [count, deletableCount, records] = await Promise.all([
        Model.countDocuments(filter),
        Model.countDocuments(deletableFilter),
        Model.find(filter).select(previewFields[key]).sort({ createdAt: -1 }).limit(100).lean(),
      ]);
      return { key, count, deletableCount, protectedCount: count - deletableCount, records: records.map((record) => ({ ...record, id: String(record._id) })) };
    }));
    res.json({ items: entries, total: entries.reduce((sum, item) => sum + item.count, 0), deletableTotal: entries.reduce((sum, item) => sum + item.deletableCount, 0), previewLimit: 100 });
  }));

  app.patch('/api/admin/test-data/:kind/:id', auth('admin'), safe(async (req, res) => {
    if (!primaryAdmin(req, res)) return;
    const Model = Object.prototype.hasOwnProperty.call(COLLECTIONS, req.params.kind) ? COLLECTIONS[req.params.kind] : null;
    if (!Model || !mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ error: 'Choose a valid test-data record.' });
    }
    if (typeof req.body?.isTestData !== 'boolean') {
      return res.status(400).json({ error: 'isTestData must be true or false.' });
    }
    const record = await Model.findById(req.params.id);
    if (!record) return res.status(404).json({ error: 'Record not found.' });
    if (req.params.kind === 'users' && record.role === 'admin') {
      return res.status(409).json({ error: 'Administrator accounts cannot be marked as test data.' });
    }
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
    let protectedUsers = 0;
    let deletedUsers = 0;
    const testUsers = await User.find({ isTestData: true, role: { $ne: 'admin' } }).select('_id aadhaarUploaded panUploaded photoUploaded verified upiId referralRewardBalance couponCommissionBalance').lean();
    for (const user of testUsers) {
      const id = user._id;
      const references = await Promise.all([
        Booking.countDocuments({ $or: [{ patient: id }, { helper: id }] }),
        Payout.countDocuments({ helper: id }),
        Review.countDocuments({ $or: [{ patient: id }, { helper: id }] }),
        EmergencyRequest.countDocuments({ patient: id }),
        IncidentReport.countDocuments({ reporter: id }),
        SupportTicket.countDocuments({ owner: id }),
        PrivateDocument.countDocuments({ owner: id }),
        Referral.countDocuments({ $or: [{ referrer: id }, { referredUser: id }, { reviewedBy: id }] }),
        ReferralWithdrawal.countDocuments({ $or: [{ user: id }, { reviewedBy: id }] }),
        AuditLog.countDocuments({ actor: id }),
        User.countDocuments({ favoriteHelpers: id }),
        User.countDocuments({ suspendedBy: id }),
      ]);
      if (references.some(Boolean) || user.aadhaarUploaded || user.panUploaded || user.photoUploaded || user.verified || user.upiId || Number(user.referralRewardBalance || 0) > 0 || Number(user.couponCommissionBalance || 0) > 0) { protectedUsers += 1; continue; }
      const userDeletion = await User.deleteOne({ _id: id, isTestData: true, role: { $ne: 'admin' } });
      if (!userDeletion.deletedCount) { protectedUsers += 1; continue; }
      deletedUsers += userDeletion.deletedCount;
      await Promise.all([
        Notification.deleteMany({ recipient: id }),
        NotificationPreference.deleteMany({ user: id }),
        NotificationDelivery.deleteMany({ user: id }),
        ClientDiagnostic.deleteMany({ user: id }),
      ]);
    }
    deleted.users = deletedUsers;
    const total = Object.values(deleted).reduce((sum, count) => sum + count, 0);
    await AuditLog.create({
      actor: req.user._id,
      action: 'delete_test_data',
      resource: 'admin_test_data',
      outcome: 'success',
    });
    res.json({ deleted, total, protectedBookings, protectedUsers, message: 'Marked test records were deleted. Live user accounts and financial records were not touched.' });
  }));
}

module.exports = { mountAdminMaintenance };
