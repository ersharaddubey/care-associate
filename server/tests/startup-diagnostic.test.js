const test = require('node:test');
const assert = require('node:assert');
const http = require('node:http');

// A misconfigured server must answer 503 with a value-free hint, never crash.
test('503 carries ADMIN_EMAIL_MISSING when ADMIN_EMAIL is not set', async () => {
  const keep = { ...process.env };
  Object.assign(process.env, {
    MONGO_URI: 'mongodb://127.0.0.1:1/x', JWT_SECRET: 'x'.repeat(40),
    ADMIN_PHONE: '9000000000', ADMIN_PASSWORD: 'Str0ng-Pass-Word!',
  });
  delete process.env.ADMIN_EMAIL;
  delete require.cache[require.resolve('../index.js')];
  const app = require('../index.js');
  const server = app.listen(0);
  try {
    const body = await new Promise((resolve, reject) => {
      http.get({ port: server.address().port, path: '/api/pricing' }, (res) => {
        let d = ''; res.on('data', (c) => (d += c));
        res.on('end', () => resolve({ status: res.statusCode, json: JSON.parse(d) }));
      }).on('error', reject);
    });
    assert.strictEqual(body.status, 503);
    assert.strictEqual(body.json.code, 'ADMIN_EMAIL_MISSING');
    assert.ok(!JSON.stringify(body.json).includes('Str0ng'));
  } finally {
    server.close();
    for (const k of Object.keys(process.env)) if (!(k in keep)) delete process.env[k];
    Object.assign(process.env, keep);
  }
});
