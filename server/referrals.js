// Refer & Earn: ₹25 for every completed paid booking by a referred user.
// The balance can be used on bookings, or withdrawn to UPI once it reaches ₹1000
// or 30 days after it started building up.
const { alertAdmin } = require('./alerts');
const { notifyUser } = require('./notifications');
const { User, Booking, Referral, ReferralWithdrawal, Notification } = require('./models');

const REWARD = 25;
const WITHDRAW_MIN = 1000;
const HOLD_DAYS = 30;
const DAY_MS = 24 * 60 * 60 * 1000;
const UPI_RE = /^[a-zA-Z0-9.\-_]{2,256}@[a-zA-Z]{2,64}$/;
const money = (n) => Math.round((Number(n) || 0) * 100) / 100;

function withdrawStatus(balance, cycleStartedAt, now = new Date()) {
  const amount = money(balance);
  const unlockAt = cycleStartedAt ? new Date(new Date(cycleStartedAt).getTime() + HOLD_DAYS * DAY_MS) : null;
  const eligible = amount > 0 && (amount >= WITHDRAW_MIN || (!!unlockAt && now >= unlockAt));
  return { eligible, unlockAt, minAmount: WITHDRAW_MIN, holdDays: HOLD_DAYS };
}

async function creditReferralReward(booking) {
  if (!booking || !booking.patient || booking.paymentStatus !== 'paid' || booking.status !== 'completed') return;
  const referral = await Referral.findOne({ referredUser: booking.patient, status: { $in: ['pending', 'qualified'] } });
  if (!referral) return;
  const referrer = await User.findOne({ _id: referral.referrer, isSuspended: { $ne: true } }).select('_id');
  if (!referrer) return;
  // Atomic claim: one booking can pay a reward only once.
  const claim = await Booking.updateOne({ _id: booking._id, rewardsProcessedAt: null }, { $set: { rewardsProcessedAt: new Date() } });
  if (!claim.modifiedCount) return;

  // A new 30-day cycle starts when the balance is empty.
  await User.updateOne(
    { _id: referrer._id, $or: [{ referralCycleStartedAt: null }, { referralRewardBalance: { $lte: 0 } }] },
    { $set: { referralCycleStartedAt: new Date() } });
  await User.updateOne({ _id: referrer._id }, { $inc: { referralRewardBalance: REWARD } });

  // Referrals qualified before per-booking rewards already earned one reward.
  const legacy = referral.status === 'qualified' && !referral.uses;
  await Referral.updateOne({ _id: referral._id }, {
    $inc: { uses: legacy ? 2 : 1, totalEarned: legacy ? REWARD * 2 : REWARD },
    $set: {
      status: 'qualified',
      qualifiedAt: referral.qualifiedAt || new Date(),
      qualifyingBooking: referral.qualifyingBooking || booking._id,
      note: '₹25 is credited for every completed booking',
    },
  });
  await Notification.create({ recipient: referrer._id, title: 'Referral reward credited', body: '₹' + REWARD + ' was added to your wallet because someone you referred completed a booking.', data: { type: 'referral_reward', referralId: String(referral._id) } });
  await notifyUser(referrer._id, 'Referral reward credited', '₹' + REWARD + ' was added to your wallet.', { type: 'referral', screen: 'referrals' });
}

function mountReferralRoutes(app, { auth, wrap, newCode }) {
  app.get('/api/referrals/mine', auth('patient', 'helper'), wrap(async (req, res) => {
    const user = await User.findById(req.user._id);
    if (!user.referralCode) { user.referralCode = newCode(); await user.save(); }
    const items = await Referral.find({ referrer: user._id }).populate('referredUser', 'name role city createdAt').sort('-createdAt').lean();
    const balance = money(user.referralRewardBalance);
    // Balances earned before this feature have no cycle date yet.
    if (balance > 0 && !user.referralCycleStartedAt) {
      const earliest = items.map((i) => i.qualifiedAt).filter(Boolean).sort((a, b) => a - b)[0];
      user.referralCycleStartedAt = earliest || new Date();
      await User.updateOne({ _id: user._id }, { $set: { referralCycleStartedAt: user.referralCycleStartedAt } });
    }
    const withdrawals = await ReferralWithdrawal.find({ user: user._id }).sort('-createdAt').limit(20).lean();
    res.json({
      code: user.referralCode, rewardPerBooking: REWARD, referralRewardBalance: balance, upiId: user.upiId || '',
      withdraw: withdrawStatus(balance, user.referralCycleStartedAt), withdrawals,
      items: items.map((i) => {
        const uses = i.uses || (i.status === 'qualified' ? 1 : 0);
        return { ...i, uses, totalEarned: i.totalEarned || uses * REWARD };
      }),
    });
  }));

  app.post('/api/referrals/withdraw', auth('patient', 'helper'), wrap(async (req, res) => {
    const upiId = String(req.body?.upiId || '').trim().slice(0, 120);
    if (!UPI_RE.test(upiId)) return res.status(400).json({ error: 'Enter a valid UPI ID.' });
    if (await ReferralWithdrawal.exists({ user: req.user._id, status: 'pending' })) return res.status(409).json({ error: 'A withdrawal is already being processed.' });
    const user = await User.findById(req.user._id);
    const amount = money(user.referralRewardBalance);
    if (!withdrawStatus(amount, user.referralCycleStartedAt).eligible) return res.status(409).json({ error: `You can withdraw at ₹${WITHDRAW_MIN}, or ${HOLD_DAYS} days after your balance started.` });
    // Debit only if the balance has not changed since it was read.
    const debit = await User.updateOne({ _id: user._id, referralRewardBalance: user.referralRewardBalance }, { $set: { referralRewardBalance: 0, referralCycleStartedAt: null } });
    if (!debit.modifiedCount) return res.status(409).json({ error: 'Your balance changed. Refresh and try again.' });
    try {
      const withdrawal = await ReferralWithdrawal.create({ user: user._id, amount, upiId, cycleStartedAt: user.referralCycleStartedAt });
      await alertAdmin('Referral withdrawal request', { Name: user.name, Phone: user.phone, Amount: '₹' + amount, 'UPI ID': upiId });
      res.status(201).json({ withdrawal });
    } catch (error) {
      await User.updateOne({ _id: user._id }, { $inc: { referralRewardBalance: amount }, $set: { referralCycleStartedAt: user.referralCycleStartedAt } });
      throw error;
    }
  }));

  app.get('/api/admin/referral-withdrawals', auth('admin'), wrap(async (req, res) => {
    const items = await ReferralWithdrawal.find().populate('user', 'name phone role').sort('-createdAt').limit(500).lean();
    res.json({ items });
  }));

  // The admin sends the money by UPI, then records the result here.
  app.patch('/api/admin/referral-withdrawals/:id', auth('admin'), wrap(async (req, res) => {
    const status = req.body?.status, reference = String(req.body?.reference || '').trim().slice(0, 120);
    if (!['paid', 'rejected'].includes(status)) return res.status(400).json({ error: 'Status must be paid or rejected.' });
    if (status === 'paid' && !reference) return res.status(400).json({ error: 'Enter the UPI transaction reference.' });
    const w = await ReferralWithdrawal.findOneAndUpdate({ _id: req.params.id, status: 'pending' },
      { $set: { status, reference, reviewedBy: req.user._id, reviewedAt: new Date() } }, { new: true });
    if (!w) return res.status(409).json({ error: 'This withdrawal was already processed.' });
    if (status === 'rejected') await User.updateOne({ _id: w.user }, { $inc: { referralRewardBalance: w.amount }, $set: { referralCycleStartedAt: w.cycleStartedAt || new Date() } });
    await Notification.create({ recipient: w.user, title: status === 'paid' ? 'Withdrawal paid' : 'Withdrawal rejected', body: status === 'paid' ? `₹${w.amount} was sent to your UPI ID.` : `₹${w.amount} was returned to your wallet.`, data: { type: 'referral_withdrawal', withdrawalId: String(w._id) } });
    await notifyUser(w.user, status === 'paid' ? 'Withdrawal paid' : 'Withdrawal rejected', `Referral withdrawal of ₹${w.amount} updated.`, { type: 'referral', screen: 'referrals' });
    res.json({ withdrawal: w });
  }));
}

module.exports = { REWARD, WITHDRAW_MIN, HOLD_DAYS, withdrawStatus, creditReferralReward, mountReferralRoutes };
