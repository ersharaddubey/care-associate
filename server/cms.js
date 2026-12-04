// Website content editor API (used by the admin console at /admin/)
//   GET    /api/content                 public  -> saved text, slider and contact overrides (read by the public pages)
//   GET    /api/uploads/:name           public  -> an uploaded slider image
//   PUT    /api/admin/cms/content       admin   -> save text + sliders + contact details
//   POST   /api/admin/cms/upload        admin   -> upload an image, returns { url }
// Content lives in MongoDB (Vercel has no writable disk). Admin access reuses the normal admin sign-in (JWT).
const crypto = require('crypto');
const { SiteContent, SiteImage } = require('./models');

// Vercel functions accept request bodies up to 4.5 MB and base64 adds ~33%, so keep raw images <= 3 MB.
const MAX_IMAGE_BYTES = 3 * 1024 * 1024;
const IMAGE_TYPES = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'image/gif': 'gif' };
const EXT_TYPES = { jpg: 'image/jpeg', png: 'image/png', webp: 'image/webp', gif: 'image/gif' };

const str = (v, max) => (typeof v === 'string' ? v.slice(0, max) : '');

// Keep only well-formed fields; the public site writes these with textContent, never as HTML.
function sanitizeContent(body) {
  const { text, sliders, settings } = body || {};
  const clean = { text: {}, sliders: {}, settings: {} };
  if (text && typeof text === 'object') {
    for (const [k, v] of Object.entries(text)) {
      if (/^[\w.-]{1,60}$/.test(k) && typeof v === 'string') clean.text[k] = v.slice(0, 4000);
    }
  }
  if (sliders && typeof sliders === 'object') {
    for (const [page, list] of Object.entries(sliders)) {
      if (!/^[\w-]{1,40}$/.test(page) || !Array.isArray(list)) continue;
      clean.sliders[page] = list.slice(0, 12).map((s) => ({ image: str(s && s.image, 500), title: str(s && s.title, 160), caption: str(s && s.caption, 400) }));
    }
  }
  if (settings && typeof settings === 'object') {
    for (const k of ['phone', 'whatsapp']) {
      if (typeof settings[k] === 'string') clean.settings[k] = settings[k].replace(/[^\d+\s()-]/g, '').slice(0, 30);
    }
  }
  return clean;
}

function parseImageDataUrl(value) {
  const m = String(value || '').match(/^data:(image\/[a-z]+);base64,([A-Za-z0-9+/=]+)$/);
  if (!m || !IMAGE_TYPES[m[1]]) return { error: 'Upload a JPG, PNG, WebP or GIF image.' };
  const buf = Buffer.from(m[2], 'base64');
  if (!buf.length) return { error: 'The image is empty.' };
  if (buf.length > MAX_IMAGE_BYTES) return { error: 'Image is larger than 3 MB. Choose a smaller image.' };
  return { buf, type: m[1] };
}

// Primary admin, or staff granted "website" (or "all"). The shared auth() middleware already enforces this
// for /api/admin/cms/*; this check keeps the route safe even if it is ever mounted elsewhere.
const canEditWebsite = (user) => !Array.isArray(user.adminPermissions) || user.adminPermissions.includes('all') || user.adminPermissions.includes('website');

function mountCmsRoutes(app, auth) {
  app.get('/api/content', async (_req, res) => {
    try {
      const doc = await SiteContent.findOne({ key: 'site' }).lean();
      // short edge cache keeps public page views cheap; edits show up within ~20 seconds
      res.set('Cache-Control', 'public, max-age=0, s-maxage=20, stale-while-revalidate=120');
      res.json({ text: (doc && doc.text) || {}, sliders: (doc && doc.sliders) || {}, settings: (doc && doc.settings) || {}, updatedAt: doc ? doc.updatedAt : null });
    } catch (e) {
      console.error('GET /api/content failed:', e.message);
      res.status(500).json({ error: 'Could not load content.' });
    }
  });

  app.get('/api/uploads/:name', async (req, res) => {
    try {
      const name = String(req.params.name || '');
      const ext = name.split('.').pop();
      if (!/^[a-f0-9]{20}\.(jpg|png|webp|gif)$/.test(name)) return res.status(404).end();
      const img = await SiteImage.findOne({ name }); // not .lean(): keeps data as a Buffer
      if (!img) return res.status(404).end();
      res.set({ 'Content-Type': EXT_TYPES[ext] || img.contentType, 'X-Content-Type-Options': 'nosniff', 'Cache-Control': 'public, max-age=31536000, immutable', 'Cross-Origin-Resource-Policy': 'cross-origin' });
      res.send(img.data);
    } catch (e) {
      console.error('GET /api/uploads failed:', e.message);
      res.status(500).end();
    }
  });

  app.put('/api/admin/cms/content', auth('admin'), async (req, res) => {
    try {
      if (!canEditWebsite(req.user)) return res.status(403).json({ error: 'Your admin account cannot edit the website.' });
      const clean = sanitizeContent(req.body);
      const doc = await SiteContent.findOneAndUpdate({ key: 'site' }, { $set: { ...clean, updatedBy: req.user._id } }, { upsert: true, new: true, setDefaultsOnInsert: true });
      res.json({ ok: true, updatedAt: doc.updatedAt });
    } catch (e) {
      console.error('PUT /api/admin/cms/content failed:', e.message);
      res.status(500).json({ error: 'Could not save content.' });
    }
  });

  app.post('/api/admin/cms/upload', auth('admin'), async (req, res) => {
    try {
      if (!canEditWebsite(req.user)) return res.status(403).json({ error: 'Your admin account cannot edit the website.' });
      const parsed = parseImageDataUrl(req.body && req.body.data);
      if (parsed.error) return res.status(400).json({ error: parsed.error });
      const name = crypto.randomBytes(10).toString('hex') + '.' + IMAGE_TYPES[parsed.type];
      await SiteImage.create({ name, contentType: parsed.type, data: parsed.buf, size: parsed.buf.length, uploadedBy: req.user._id });
      res.json({ url: '/api/uploads/' + name });
    } catch (e) {
      console.error('POST /api/admin/cms/upload failed:', e.message);
      res.status(500).json({ error: 'Could not upload the image.' });
    }
  });
}

module.exports = { mountCmsRoutes, sanitizeContent, parseImageDataUrl, MAX_IMAGE_BYTES };
