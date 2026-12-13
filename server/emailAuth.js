const { alertAdmin } = require('./alerts');
const crypto = require('crypto');
const bcrypt = require('bcryptjs');
const { mailer } = require('./mail');
const { sendError } = require('./errors');
const { User, EmailOtp, Referral } = require('./models');

// Reviewer (Google Play) bypass: off unless explicitly enabled, and never active on a
// production deployment unless REVIEWER_ALLOW_IN_PRODUCTION=true is also set on purpose.
const reviewerAccessEnabled = () => {
  if (String(process.env.REVIEWER_ACCESS_ENABLED || '').toLowerCase() !== 'true') return false;
  if (process.env.NODE_ENV === 'production' && String(process.env.REVIEWER_ALLOW_IN_PRODUCTION || '').toLowerCase() !== 'true') return false;
  return true;
};

const clean = (value, max = 200) => String(value || '').trim().slice(0, max);
const emailOf = value => clean(value, 254).toLowerCase();
const validEmail = value => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
const hashCode = (email, purpose, code) =>
  crypto.createHmac('sha256', process.env.JWT_SECRET).update(email + ':' + purpose + ':' + code).digest('hex');

function mountEmailAuthRoutes(app, { sign, pub }) {
  app.post('/api/auth/email/request', async (req, res) => {
    try {
      const email = emailOf(req.body.email);
      const purpose = ['register','login','reset'].includes(req.body.purpose) ? req.body.purpose : '';
      if (!validEmail(email) || !purpose) return res.status(400).json({ error: 'Enter a valid email address.' });
      // Google Play reviewer access: a dedicated, environment-configured patient
      // account can request a reusable demo code without sending an email.
      const reviewerEmail = emailOf(process.env.REVIEWER_EMAIL);
      if (reviewerAccessEnabled() && purpose === 'login' && reviewerEmail && email === reviewerEmail &&
          /^\d{6}$/.test(String(process.env.REVIEWER_OTP || '')) &&
          clean(process.env.REVIEWER_PHONE, 20)) {
        return res.json({ sent: true, message: 'Reviewer demo code is available in the Play Console sign-in instructions.' });
      }
      const existing = await User.findOne({ email }).select('_id role emailVerified');
      if (purpose === 'register' && existing) return res.status(409).json({ error: 'This email is already registered. Please log in.' });
      if ((purpose === 'login' || purpose === 'reset') && (!existing || !existing.emailVerified || !['patient','helper'].includes(existing.role))) {
        return res.json({ sent: true, message: 'If an account exists for this email, a verification code has been sent.' });
      }
      const recent = await EmailOtp.findOne({ email, purpose, createdAt: { $gt: new Date(Date.now() - 60 * 1000) }, consumedAt: null }).sort({ createdAt: -1 }).lean();
      if (recent) return res.status(429).json({ error: 'Please wait 60 seconds before requesting another code.' });
      const code = String(crypto.randomInt(100000, 1000000));
      await EmailOtp.deleteMany({ email, purpose, consumedAt: null });
      await EmailOtp.create({ email, purpose, codeHash: hashCode(email, purpose, code), expiresAt: new Date(Date.now() + 10 * 60 * 1000) });
      try {
        await mailer().sendMail({
          from: process.env.SMTP_FROM || process.env.SMTP_USER,
          to: email,
          subject: 'Your Care Associate verification code',
          text: 'Your Care Associate verification code is ' + code + '. It expires in 10 minutes. If you did not request this code, you can ignore this email.',
          html: '<div style="font-family:Arial,sans-serif;max-width:480px;margin:auto;padding:24px;color:#14233A"><h2>Care Associate</h2><p>Your verification code is:</p><div style="font-size:32px;font-weight:700;letter-spacing:8px;padding:16px 0">' + code + '</div><p>This code expires in 10 minutes. Do not share it with anyone.</p></div>',
        });
      } catch (mailError) {
        await EmailOtp.deleteMany({ email, purpose, consumedAt: null });
        console.error('OTP email send failed:', mailError.message);
        throw new Error('Could not send the verification email. Please try again in a moment.');
      }
      res.json({ sent: true, message: 'Verification code sent. Check your inbox and spam folder.' });
    } catch (error) {
      sendError(res, error);
    }
  });

  app.post('/api/auth/email/verify', async (req, res) => {
    try {
      const email = emailOf(req.body.email);
      const purpose = ['register','login','reset'].includes(req.body.purpose) ? req.body.purpose : 'login';
      const code = clean(req.body.otp, 6);
      if (!validEmail(email) || !/^\d{6}$/.test(code)) return res.status(400).json({ error: 'Enter the email and 6-digit verification code.' });
      // Reusable reviewer code is enabled only for the exact email configured
      // in server environment variables. It never applies to registration or other users.
      const reviewerEmail = emailOf(process.env.REVIEWER_EMAIL);
      const reviewerCode = String(process.env.REVIEWER_OTP || '');
      if (reviewerAccessEnabled() && purpose === 'login' && reviewerEmail && email === reviewerEmail &&
          /^\d{6}$/.test(reviewerCode) && clean(process.env.REVIEWER_PHONE, 20)) {
        const expected = Buffer.from(reviewerCode);
        const actual = Buffer.from(code);
        if (expected.length !== actual.length || !crypto.timingSafeEqual(expected, actual)) {
          return res.status(400).json({ error: 'Incorrect reviewer access code.' });
        }
        const reviewerRole = ['patient', 'helper'].includes(req.body.role) ? req.body.role : 'patient';
        const reviewerPhone = clean(process.env.REVIEWER_PHONE, 20);
        let reviewer = await User.findOne({ email: reviewerEmail });
        if (reviewer && reviewer.phone !== reviewerPhone) {
          return res.status(409).json({ error: 'Reviewer email is already linked to a different account. Configure a dedicated unused reviewer phone.' });
        }
        if (!reviewer) {
          const phoneOwner = await User.findOne({ phone: reviewerPhone }).select('_id');
          if (phoneOwner) return res.status(409).json({ error: 'Reviewer phone is already in use. Configure a unique reviewer phone.' });
          reviewer = await User.create({
            name: clean(process.env.REVIEWER_NAME || 'Google Play Reviewer', 80),
            phone: reviewerPhone,
            email: reviewerEmail,
            emailVerified: true,
            city: clean(process.env.REVIEWER_CITY || 'Delhi', 80).toLowerCase(),
            role: reviewerRole,
            verified: reviewerRole === 'helper',
            ...(reviewerRole === 'helper' ? {
              upiId: clean(process.env.REVIEWER_UPI_ID || 'reviewer@careassociate.test', 120),
              hospitalCoverage: [{
                name: clean(process.env.REVIEWER_HOSPITAL || 'Demo Hospital', 160),
                nameKey: clean(process.env.REVIEWER_HOSPITAL || 'Demo Hospital', 160).toLowerCase(),
                city: clean(process.env.REVIEWER_CITY || 'Delhi', 80).toLowerCase(),
              }],
            } : {}),
          });
        } else {
          reviewer.role = reviewerRole;
          reviewer.emailVerified = true;
          reviewer.name = clean(process.env.REVIEWER_NAME || 'Google Play Reviewer', 80);
          reviewer.city = clean(process.env.REVIEWER_CITY || 'Delhi', 80).toLowerCase();
          reviewer.adminPermissions = undefined;
          if (reviewerRole === 'helper') {
            reviewer.verified = true;
            reviewer.upiId = clean(process.env.REVIEWER_UPI_ID || 'reviewer@careassociate.test', 120);
            const hospital = clean(process.env.REVIEWER_HOSPITAL || 'Demo Hospital', 160);
            reviewer.hospitalCoverage = [{ name: hospital, nameKey: hospital.toLowerCase(), city: reviewer.city }];
          } else {
            reviewer.verified = false;
            reviewer.upiId = undefined;
            reviewer.hospitalCoverage = [];
          }
          await reviewer.save();
        }
        if (reviewer.isSuspended) {
          return res.status(403).json({ error: 'The reviewer account is suspended. Contact support.' });
        }
        return res.json({ token: sign(reviewer), user: pub(reviewer) });
      }

      if (purpose === 'register') {
        const password = typeof req.body.password === 'string' ? req.body.password : '';
        if (password.length < 8 || password.length > 72) return res.status(400).json({ error: 'Password must be 8 to 72 characters long.' });
      }
      const otp = await EmailOtp.findOne({ email, purpose, consumedAt: null, expiresAt: { $gt: new Date() } }).sort({ createdAt: -1 });
      if (!otp) return res.status(400).json({ error: 'Code expired or not found. Request a new code.' });
      if (otp.attempts >= 5) return res.status(429).json({ error: 'Too many incorrect attempts. Request a new code.' });
      const expected = Buffer.from(otp.codeHash, 'hex');
      const actual = Buffer.from(hashCode(email, purpose, code), 'hex');
      if (expected.length !== actual.length || !crypto.timingSafeEqual(expected, actual)) {
        otp.attempts += 1; await otp.save();
        return res.status(400).json({ error: 'Incorrect verification code.' });
      }
      const resetUser = purpose === 'reset' ? await User.findOne({ email, emailVerified: true }) : null;
      if (purpose === 'reset' && (!resetUser || !['patient','helper'].includes(resetUser.role))) return res.status(404).json({ error: 'No Patient or Care Associate account found for this email.' });
      if (purpose === 'reset' && resetUser.isSuspended) return res.status(403).json({ error: 'Your account is suspended. Contact support.' });

      const consumed = await EmailOtp.findOneAndUpdate({ _id: otp._id, consumedAt: null }, { $set: { consumedAt: new Date() } }, { new: true });
      if (!consumed) return res.status(409).json({ error: 'This code has already been used. Request a new code.' });

      if (purpose === 'reset') {
        const resetToken = crypto.randomBytes(32).toString('hex');
        consumed.resetTokenHash = crypto.createHash('sha256').update(resetToken).digest('hex');
        consumed.resetTokenExpiresAt = new Date(Date.now() + 10 * 60 * 1000);
        consumed.resetUsedAt = undefined;
        await consumed.save();
        return res.json({ verified: true, resetToken, message: 'Email verified. You can now choose a new password.' });
      }

      if (purpose === 'login') {
        const user = await User.findOne({ email, emailVerified: true });
        if (!user || !['patient','helper'].includes(user.role)) return res.status(404).json({ error: 'No Patient or Care Associate account found for this email.' });
        const expectedRole = req.body.role;
        if (['patient','helper'].includes(expectedRole) && user.role !== expectedRole) {
          return res.status(403).json({ error: expectedRole === 'helper' ? 'This email is not registered as a Care Associate account.' : 'This email is not registered as a Patient account.' });
        }
        if (user.isSuspended) return res.status(403).json({ error: 'Your account is suspended. Contact support.' });
        return res.json({ token: sign(user), user: pub(user) });
      }

      const name = clean(req.body.name, 80);
      const phone = clean(req.body.phone, 20);
      const city = clean(req.body.city, 80).toLowerCase();
      const role = req.body.role;
      const upiId = clean(req.body.upiId, 120);
      const hospitalCoverage = role === 'helper' && Array.isArray(req.body.hospitalCoverage) ? req.body.hospitalCoverage.slice(0,30).map(h=>({name:clean(h.hospital || h.name,160),nameKey:clean(h.hospital || h.name,160).toLowerCase(),city:clean(h.city,80).toLowerCase(),address:clean(h.address,300)})).filter(h=>h.name&&h.city) : [];
      const referralCode = clean(req.body.referralCode, 20).toUpperCase();
      const password = typeof req.body.password === 'string' ? req.body.password : '';
      if (password.length < 8 || password.length > 72) return res.status(400).json({ error: 'Password must be 8 to 72 characters long.' });
      const UPI_RE = /^[a-zA-Z0-9.\-_]{2,256}@[a-zA-Z]{2,64}$/;
      if (!name || !phone || !city) return res.status(400).json({ error: 'Please fill in your name, mobile number and city.' });
      const phoneDigits = phone.replace(/\D/g, '').length;
      if (phoneDigits < 10 || phoneDigits > 15) return res.status(400).json({ error: 'Enter a valid 10-digit mobile number.' });
      if (!['patient','helper'].includes(role)) return res.status(400).json({ error: 'Invalid account type.' });
      if (role === 'helper' && !UPI_RE.test(upiId)) return res.status(400).json({ error: 'Please enter a valid UPI ID.' });
      if (role === 'helper' && (!hospitalCoverage.length || hospitalCoverage.length !== (Array.isArray(req.body.hospitalCoverage) ? req.body.hospitalCoverage.length : 0))) return res.status(400).json({ error: 'Add a hospital name and city for every hospital you cover.' });
      if (await User.findOne({ phone })) return res.status(409).json({ error: 'This mobile number is already registered.' });
      if (await User.findOne({ email })) return res.status(409).json({ error: 'This email is already registered.' });
      let referrer = null;
      if (referralCode) {
        referrer = await User.findOne({ referralCode, isSuspended: { $ne: true }, $or: [{ role: 'patient' }, { role: 'helper', verified: true }] });
        if (!referrer) return res.status(400).json({ error: 'Referral code is invalid or the referring account is not eligible.' });
      }
      const ownReferralCode = 'CA' + crypto.randomBytes(5).toString('hex').toUpperCase();
      const user = await User.create({
        name, phone, email, emailVerified: true, city, role, password: await bcrypt.hash(password, 12),
        upiId: role === 'helper' ? upiId : undefined,
        hospitalCoverage: role === 'helper' ? hospitalCoverage : [],
        referralCode: ownReferralCode,
      });
      if (referrer) {
        await Referral.create({ referrer: referrer._id, referredUser: user._id, code: referralCode, status: 'pending', rewardAmount: 25, payoutStatus: 'not_eligible', note: '₹25 referral reward will be credited after each completed booking' });
      }
      await alertAdmin(role === 'helper' ? 'New Care Associate registration' : 'New patient registration', { Name: name, Phone: phone, Email: email, City: city, Hospitals: hospitalCoverage.map(h => h.name).join(', '), 'Referral code used': referralCode });
      res.json({ token: sign(user), user: pub(user) });
    } catch (error) {
      if (error.code === 11000) return res.status(409).json({ error: 'This email or mobile number is already registered.' });
      sendError(res, error);
    }
  });

  app.post('/api/auth/password/reset', async (req, res) => {
    try {
      const email = emailOf(req.body.email);
      const resetToken = clean(req.body.resetToken, 128);
      const password = typeof req.body.password === 'string' ? req.body.password : '';
      if (!validEmail(email) || !/^[a-f0-9]{64}$/.test(resetToken)) return res.status(400).json({ error: 'Complete email verification before resetting your password.' });
      if (password.length < 8 || password.length > 72) return res.status(400).json({ error: 'Password must be 8 to 72 characters long.' });
      const resetTokenHash = crypto.createHash('sha256').update(resetToken).digest('hex');
      const ticket = await EmailOtp.findOneAndUpdate(
        { email, purpose: 'reset', resetTokenHash, resetTokenExpiresAt: { $gt: new Date() }, resetUsedAt: null },
        { $set: { resetUsedAt: new Date() } },
        { new: true }
      );
      if (!ticket) return res.status(400).json({ error: 'Password reset session expired or already used. Request a new code.' });
      const user = await User.findOne({ email, emailVerified: true });
      if (!user || !['patient','helper'].includes(user.role)) return res.status(404).json({ error: 'No Patient or Care Associate account found for this email.' });
      if (user.isSuspended) return res.status(403).json({ error: 'Your account is suspended. Contact support.' });
      user.password = await bcrypt.hash(password, 12);
      await user.save();
      return res.json({ passwordUpdated: true, message: 'Password updated successfully. Please sign in.' });
    } catch (error) {
      return sendError(res, error);
    }
  });
}

module.exports = { mountEmailAuthRoutes, mailer, hashCode, emailOf, validEmail };
