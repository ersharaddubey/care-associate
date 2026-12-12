// Older databases have a unique, non-sparse index on users.phone, which allows only one account
// without a phone number. Replace it once with a sparse unique index.
async function ensureSparsePhoneIndex(collection) {
  const indexes = await collection.indexes();
  const current = indexes.find((i) => i.name === 'phone_1');
  if (current && current.sparse) return false;
  if (current) await collection.dropIndex('phone_1');
  await collection.createIndex({ phone: 1 }, { name: 'phone_1', unique: true, sparse: true });
  return true;
}
module.exports = { ensureSparsePhoneIndex };
