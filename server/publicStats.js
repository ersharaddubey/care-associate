// Public "proof" numbers for the website. Every figure comes from real database counts and is
// only published once it reaches a minimum, so an empty or brand-new system never shows weak or fake numbers.
function minOf(name, fallback, env = process.env) {
  const v = Number(env[name]);
  return Number.isInteger(v) && v >= 1 ? v : fallback;
}

function limits(env = process.env) {
  return {
    bookings: minOf('PUBLIC_STATS_MIN_BOOKINGS', 10, env),
    associates: minOf('PUBLIC_STATS_MIN_ASSOCIATES', 3, env),
    reviews: minOf('PUBLIC_STATS_MIN_REVIEWS', 5, env),
  };
}

// raw = { completedBookings, verifiedAssociates, reviewCount, reviewAverage }
function buildPublicStats(raw, min = limits()) {
  const out = {};
  const n = (v) => (Number.isFinite(Number(v)) ? Number(v) : 0);
  if (n(raw.completedBookings) >= min.bookings) out.completedBookings = n(raw.completedBookings);
  if (n(raw.verifiedAssociates) >= min.associates) out.verifiedAssociates = n(raw.verifiedAssociates);
  if (n(raw.reviewCount) >= min.reviews && n(raw.reviewAverage) >= 1) {
    out.reviews = { count: n(raw.reviewCount), average: Math.round(n(raw.reviewAverage) * 10) / 10 };
  }
  return out;
}

module.exports = { buildPublicStats, limits };
