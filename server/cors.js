const cors = require('cors');

// Only the project's own web origins may call the API from a browser.
// The mobile app and server-to-server callers (Cashfree webhook) send no Origin header and are unaffected.
function allowedOrigins() {
  const list = new Set(['https://careassociate.in', 'https://www.careassociate.in']);
  const add = (v) => { const o = String(v || '').trim().replace(/\/+$/, ''); if (/^https?:\/\/[^\s/]+$/i.test(o)) list.add(o.toLowerCase()); };
  add(process.env.WEB_APP_URL);
  String(process.env.CORS_ORIGINS || '').split(',').forEach(add);
  if (process.env.NODE_ENV !== 'production') ['http://localhost:5173', 'http://localhost:3000', 'http://127.0.0.1:5173'].forEach((o) => list.add(o));
  return list;
}

function corsMiddleware() {
  return cors({
    origin(origin, cb) {
      if (!origin) return cb(null, true);
      cb(null, allowedOrigins().has(String(origin).toLowerCase()));
    },
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    maxAge: 600,
  });
}

module.exports = { corsMiddleware, allowedOrigins };
