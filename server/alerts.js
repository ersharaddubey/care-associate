// Sends every new request to the business owner by email and WhatsApp.
// Never throws: a failed alert must not fail the customer's request.
const { sendMail } = require('./mail');

const email = () => process.env.ADMIN_ALERT_EMAIL || 'ersharaddubey@gmail.com';
const whatsappTo = () => String(process.env.ADMIN_ALERT_WHATSAPP || '19179094940').replace(/\D/g, '');
const TIMEOUT_MS = 8000;

function lines(fields) {
  return Object.entries(fields)
    .filter(([, v]) => v !== undefined && v !== null && v !== '')
    .map(([k, v]) => `${k}: ${v instanceof Date ? v.toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) : String(v)}`);
}

// Template variables cannot contain new lines, tabs or long runs of spaces.
const flat = (text) => String(text).replace(/[\r\n\t]+/g, ' ').replace(/ {2,}/g, ' ').trim().slice(0, 900);

function withTimeout(promise) {
  let timer;
  const limit = new Promise((_, reject) => { timer = setTimeout(() => reject(new Error('timed out')), TIMEOUT_MS); });
  return Promise.race([promise, limit]).finally(() => clearTimeout(timer));
}

async function sendWhatsApp(title, body) {
  const { WHATSAPP_TOKEN, WHATSAPP_PHONE_NUMBER_ID } = process.env;
  if (!WHATSAPP_TOKEN || !WHATSAPP_PHONE_NUMBER_ID) throw new Error('WhatsApp is not configured');
  const res = await fetch(`https://graph.facebook.com/${process.env.WHATSAPP_API_VERSION || 'v26.0'}/${WHATSAPP_PHONE_NUMBER_ID}/messages`, {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + WHATSAPP_TOKEN, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      messaging_product: 'whatsapp', to: whatsappTo(), type: 'template',
      template: {
        name: process.env.WHATSAPP_TEMPLATE || 'admin_alert',
        language: { code: process.env.WHATSAPP_TEMPLATE_LANG || 'en' },
        components: [{ type: 'body', parameters: [{ type: 'text', text: flat(title) }, { type: 'text', text: flat(body) }] }],
      },
    }),
  });
  if (!res.ok) throw new Error(`WhatsApp responded ${res.status}: ${(await res.text()).slice(0, 200)}`);
}

async function alertAdmin(title, fields = {}) {
  const rows = lines(fields);
  const results = await Promise.allSettled([
    withTimeout(Promise.resolve().then(() => sendMail({ to: email(), subject: `Care Associate: ${title}`, text: `${title}\n\n${rows.join('\n')}` }))),
    withTimeout(sendWhatsApp(title, rows.join(' | '))),
  ]);
  results.forEach((r, i) => { if (r.status === 'rejected') console.warn(`Admin ${i ? 'WhatsApp' : 'email'} alert failed:`, r.reason.message); });
}

module.exports = { alertAdmin, lines, flat };
