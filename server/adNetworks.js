const { SiteContent } = require('./models');

const PROVIDERS = ['crossindie', 'taku', 'tradplus', 'indie-ad-network'];
const DEFAULT = {
  primary: 'tradplus',
  providers: {
    crossindie: { enabled: false, format: 'video', mode: 'cross-promotion' },
    taku: { enabled: false, format: 'rewarded', mode: 'cross-promotion' },
    tradplus: { enabled: false, format: 'rewarded', mode: 'mediation' },
    'indie-ad-network': { enabled: false, format: 'rewarded', mode: 'cross-promotion' }
  },
  rewarded: { enabled: false, dailyCap: 5, cooldownMinutes: 30 }
};
function clean(input) {
  const src = input && typeof input === 'object' ? input : {};
  const providers = {};
  for (const id of PROVIDERS) {
    const item = src.providers && src.providers[id] || {};
    providers[id] = {
      enabled: item.enabled === true,
      format: id === 'crossindie' ? 'video' : 'rewarded',
      mode: id === 'tradplus' ? 'mediation' : 'cross-promotion'
    };
  }
  const primary = PROVIDERS.includes(src.primary) ? src.primary : DEFAULT.primary;
  const dailyCap = Math.max(1, Math.min(20, Math.floor(Number(src.rewarded?.dailyCap) || 5)));
  const cooldownMinutes = Math.max(5, Math.min(1440, Math.floor(Number(src.rewarded?.cooldownMinutes) || 30)));
  return { primary, providers, rewarded: { enabled: src.rewarded?.enabled === true, dailyCap, cooldownMinutes } };
}
function mountAdNetworkRoutes(app, auth) {
  app.get('/api/admin/ad-networks', auth('admin'), async (req, res) => {
    if (Array.isArray(req.user.adminPermissions) && !req.user.adminPermissions.includes('all') && !req.user.adminPermissions.includes('dashboard')) return res.status(403).json({ error: 'Your admin account cannot manage ad networks.' });
    const doc = await SiteContent.findOne({ key: 'site' }).lean();
    res.json({ config: clean(doc?.settings?.adNetworks || DEFAULT), providers: PROVIDERS });
  });
  app.put('/api/admin/ad-networks', auth('admin'), async (req, res) => {
    if (Array.isArray(req.user.adminPermissions) && !req.user.adminPermissions.includes('all') && !req.user.adminPermissions.includes('dashboard')) return res.status(403).json({ error: 'Your admin account cannot manage ad networks.' });
    const config = clean(req.body);
    const doc = await SiteContent.findOneAndUpdate({ key: 'site' }, { $set: { 'settings.adNetworks': config, updatedBy: req.user._id } }, { upsert: true, new: true, setDefaultsOnInsert: true });
    res.json({ ok: true, config, updatedAt: doc.updatedAt, note: 'Saved as admin configuration. Provider SDKs and account credentials must be integrated before ads can serve.' });
  });
}
module.exports = { mountAdNetworkRoutes, clean, DEFAULT };
