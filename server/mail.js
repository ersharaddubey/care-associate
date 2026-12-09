// Transactional email sender. Provider is chosen with MAIL_PROVIDER:
//   resend  -> Resend HTTPS API   (RESEND_API_KEY)
//   brevo   -> Brevo HTTPS API    (BREVO_API_KEY)
//   smtp    -> any SMTP server incl. Amazon SES SMTP (SMTP_HOST/PORT/USER/PASS)
// If MAIL_PROVIDER is unset, it auto-picks resend, then brevo, then smtp (old Gmail setup keeps working).
// The sender must be an address on your own verified domain, e.g. "Care Associate <no-reply@careassociate.in>".
const nodemailer = require('nodemailer');

const notConfigured = () => Object.assign(new Error('Email service is not configured.'), { expose: false });

function provider() {
  const p = String(process.env.MAIL_PROVIDER || '').trim().toLowerCase();
  if (p) return p;
  if (process.env.RESEND_API_KEY) return 'resend';
  if (process.env.BREVO_API_KEY) return 'brevo';
  return 'smtp';
}

const sender = () => process.env.MAIL_FROM || process.env.SMTP_FROM || process.env.SMTP_USER || '';

function parseFrom(from) {
  const m = String(from).match(/^\s*(.*?)\s*<([^>]+)>\s*$/);
  return m ? { name: m[1].replace(/^"|"$/g, ''), email: m[2] } : { name: '', email: String(from).trim() };
}

async function postJson(url, headers, body) {
  const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', ...headers }, body: JSON.stringify(body), signal: AbortSignal.timeout(10000) });
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw Object.assign(new Error(`Mail provider responded ${res.status}: ${text.slice(0, 200)}`), { expose: false });
  }
}

let transporter;
function smtp() {
  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) throw notConfigured();
  if (!transporter) transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: Number(process.env.SMTP_PORT || 465),
    secure: String(process.env.SMTP_SECURE || 'true').toLowerCase() === 'true',
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });
  return transporter;
}

async function sendMail({ to, subject, text, html }) {
  const from = sender();
  if (!from) throw notConfigured();
  switch (provider()) {
    case 'resend':
      if (!process.env.RESEND_API_KEY) throw notConfigured();
      return postJson('https://api.resend.com/emails', { Authorization: 'Bearer ' + process.env.RESEND_API_KEY },
        { from, to: [to], subject, text, ...(html ? { html } : {}) });
    case 'brevo': {
      if (!process.env.BREVO_API_KEY) throw notConfigured();
      const f = parseFrom(from);
      return postJson('https://api.brevo.com/v3/smtp/email', { 'api-key': process.env.BREVO_API_KEY },
        { sender: { email: f.email, ...(f.name ? { name: f.name } : {}) }, to: [{ email: to }], subject, textContent: text, ...(html ? { htmlContent: html } : {}) });
    }
    case 'smtp':
      return smtp().sendMail({ from, to, subject, text, ...(html ? { html } : {}) });
    default:
      throw notConfigured();
  }
}

// Kept for older callers: returns an object exposing sendMail().
const mailer = () => ({ sendMail });

module.exports = { sendMail, mailer, provider };
