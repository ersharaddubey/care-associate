// Admin sign-in hardening: strong password rule + emailed one-time code (2-step login).
const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const { EmailOtp } = require('./models');
const { mailer, hashCode, emailOf, validEmail } = require('./emailAuth');

const OTP_PURPOSE = 'admin';
const CHALLENGE_MINUTES = 10;

// 12-72 characters (72 = bcrypt limit), and not just digits.
function adminPasswordIsStrong(password) {
  const value = typeof password === 'string' ? password : '';
  return value.length >= 12 && value.length <= 72 && !/^\d+$/.test(value);
}

// Primary-admin codes go to ADMIN_EMAIL; staff codes go to the staff account's email.
function adminOtpEmail(admin) {
  const email = admin && Array.isArray(admin.adminPermissions) ? emailOf(admin.email) : emailOf(process.env.ADMIN_EMAIL);
  return validEmail(email) ? email : '';
}

const maskEmail = (email) => email.replace(/^(.).*(@.*)$/, '$1***$2');

async function startAdminOtp(admin) {
  const email = adminOtpEmail(admin);
  if (!email) throw new Error(Array.isArray(admin.adminPermissions) ? 'Add a valid email address to this staff account before signing in.' : 'Admin sign-in is not configured. Set ADMIN_EMAIL on the server.');
  const recent = await EmailOtp.findOne({ email, purpose: OTP_PURPOSE, createdAt: { $gt: new Date(Date.now() - 60 * 1000) }, consumedAt: null }).lean();
  if (recent) throw new Error('A code was just sent. Wait 60 seconds before trying again.');
  const code = String(crypto.randomInt(100000, 1000000));
  await EmailOtp.deleteMany({ email, purpose: OTP_PURPOSE, consumedAt: null });
  await EmailOtp.create({ email, purpose: OTP_PURPOSE, codeHash: hashCode(email, OTP_PURPOSE, code), expiresAt: new Date(Date.now() + CHALLENGE_MINUTES * 60 * 1000) });
  try {
    await mailer().sendMail({
      from: process.env.SMTP_FROM || process.env.SMTP_USER,
      to: email,
      subject: 'Care Associate admin sign-in code',
      text: `Your admin sign-in code is ${code}. It expires in ${CHALLENGE_MINUTES} minutes. If this was not you, change the admin password immediately.`,
    });
  } catch (error) {
    await EmailOtp.deleteMany({ email, purpose: OTP_PURPOSE, consumedAt: null });
    console.error('Admin OTP email send failed:', error.message);
    throw new Error('Could not send the admin verification email. Please try again.');
  }
  const challenge = jwt.sign({ id: String(admin._id), p: 'admin-2fa' }, process.env.JWT_SECRET, { expiresIn: `${CHALLENGE_MINUTES}m` });
  return { otpRequired: true, challenge, message: `Verification code sent to ${maskEmail(email)}.` };
}

async function verifyAdminOtp(challenge, otpInput, User) {
  let payload;
  try { payload = jwt.verify(String(challenge || ''), process.env.JWT_SECRET); } catch (error) { payload = null; }
  if (!payload || payload.p !== 'admin-2fa') throw new Error('Admin sign-in expired. Enter your password again.');
  const code = String(otpInput || '').trim();
  if (!/^\d{6}$/.test(code)) throw new Error('Enter the 6-digit verification code.');
  const admin = await User.findById(payload.id);
  if (!admin || admin.role !== 'admin') throw new Error('Administrator account not found.');
  const email = adminOtpEmail(admin);
  if (!email) throw new Error(Array.isArray(admin.adminPermissions) ? 'Add a valid email address to this staff account before signing in.' : 'Admin sign-in is not configured. Set ADMIN_EMAIL on the server.');
  const otp = await EmailOtp.findOne({ email, purpose: OTP_PURPOSE, consumedAt: null, expiresAt: { $gt: new Date() } }).sort({ createdAt: -1 });
  if (!otp) throw new Error('Code expired or not found. Sign in again.');
  if (otp.attempts >= 5) throw new Error('Too many incorrect attempts. Sign in again to get a new code.');
  const expected = Buffer.from(otp.codeHash, 'hex');
  const actual = Buffer.from(hashCode(email, OTP_PURPOSE, code), 'hex');
  if (expected.length !== actual.length || !crypto.timingSafeEqual(expected, actual)) {
    otp.attempts += 1; await otp.save();
    throw new Error('Incorrect verification code.');
  }
  const consumed = await EmailOtp.findOneAndUpdate({ _id: otp._id, consumedAt: null }, { $set: { consumedAt: new Date() } });
  if (!consumed) throw new Error('This code has already been used. Sign in again.');
  if (Array.isArray(admin.adminPermissions) && !admin.emailVerified) {
    admin.emailVerified = true;
    await admin.save();
  }
  return admin;
}

module.exports = { adminPasswordIsStrong, adminOtpEmail, startAdminOtp, verifyAdminOtp };
