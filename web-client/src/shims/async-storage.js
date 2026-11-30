const ls = () => { try { return window.localStorage; } catch { return null; } };
const AsyncStorage = {
  async getItem(k) { return ls()?.getItem(k) ?? null; },
  async setItem(k, v) { ls()?.setItem(k, String(v)); },
  async removeItem(k) { ls()?.removeItem(k); },
  async multiRemove(keys) { keys.forEach((k) => ls()?.removeItem(k)); },
  async multiGet(keys) { return keys.map((k) => [k, ls()?.getItem(k) ?? null]); },
  async getAllKeys() { return Object.keys(ls() || {}); },
  async clear() { ls()?.clear(); },
};
export default AsyncStorage;