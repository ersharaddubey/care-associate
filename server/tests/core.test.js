const test = require('node:test');
const assert = require('node:assert/strict');
const { parseRange } = require('../index');
const { calculatePrice, calculateTokenPrice, calculateBookingPrice } = require('../pricing');

test('accepts a valid future booking range', () => {
  const start = new Date(Date.now() + 60 * 60 * 1000);
  const end = new Date(start.getTime() + 4 * 60 * 60 * 1000);
  const [parsedStart, parsedEnd] = parseRange(start.toISOString(), end.toISOString());
  assert.equal(parsedStart.getTime(), start.getTime());
  assert.equal(parsedEnd.getTime(), end.getTime());
});

test('rejects invalid dates and non-positive ranges', () => {
  assert.throws(() => parseRange('not-a-date', new Date().toISOString()), /Invalid date or time/);
  const start = new Date(Date.now() + 60 * 60 * 1000);
  assert.throws(() => parseRange(start.toISOString(), start.toISOString()), /End time must be after start time/);
});

test('rejects bookings in the past and too far in advance', () => {
  const past = new Date(Date.now() - 60 * 60 * 1000);
  assert.throws(() => parseRange(past.toISOString(), new Date(past.getTime() + 60 * 60 * 1000).toISOString()), /past/);
  const future = new Date(Date.now() + 101 * 24 * 60 * 60 * 1000);
  assert.throws(() => parseRange(future.toISOString(), new Date(future.getTime() + 60 * 60 * 1000).toISOString()), /3 months/);
});

test('allows bookings up to 240 hours and rejects longer bookings', () => {
  const start = new Date(Date.now() + 60 * 60 * 1000);
  assert.doesNotThrow(() => parseRange(start.toISOString(), new Date(start.getTime() + 240 * 60 * 60 * 1000).toISOString()));
  assert.throws(() => parseRange(start.toISOString(), new Date(start.getTime() + 241 * 60 * 60 * 1000).toISOString()), /240 hours/);
});

test('charges ₹500 for the first standard-service hour and ₹250 for each extra hour', () => {
  const one = calculatePrice('2026-11-23T10:00:00', '2026-11-23T11:00:00');
  assert.equal(one.total, 500);
  const four = calculatePrice('2026-11-23T10:00:00', '2026-11-23T14:00:00');
  assert.equal(four.total, 1250);
  assert.equal(four.totalHours, 4);
});

test('charges ₹1,500 for the first 8 Queue Assistance hours and ₹250 per extra hour', () => {
  for (const [start, end, slot] of [
    ['2026-11-23T10:00:00', '2026-11-23T18:00:00', 'morning'],
    ['2026-11-23T18:00:00', '2026-11-24T02:00:00', 'evening'],
    ['2026-11-24T02:00:00', '2026-11-24T10:00:00', 'night'],
  ]) {
    const price = calculateBookingPrice('queue', 'hourly', start, end);
    assert.equal(price.total, 1500, slot);
    assert.equal(price.extraHourRate, 250, slot);
    assert.equal(price.includedHours, 8, slot);
    assert.equal(price.extraHours, 0, slot);
  }
  const tenHours = calculateBookingPrice('queue', 'hourly', '2026-11-23T10:00:00', '2026-11-23T20:00:00');
  assert.equal(tenHours.total, 2000);
  assert.equal(tenHours.extraHours, 2);
  const partialExtraHour = calculateBookingPrice('queue', 'hourly', '2026-11-23T10:00:00', '2026-11-23T18:30:00');
  assert.equal(partialExtraHour.total, 1750);
  assert.throws(() => calculateBookingPrice('queue', 'hourly', '2026-11-23T10:00:00', '2026-11-23T17:00:00'), /at least one 8-hour shift/);
  assert.throws(() => calculateBookingPrice('queue', 'hourly', '2026-11-23T11:00:00', '2026-11-23T19:00:00'), /start at 10:00/);
  assert.throws(() => calculateBookingPrice('queue', 'hourly', '2026-11-23T10:00:00', '2026-11-23T18:00:00', true), /cannot be combined/);
});

test('pickup and drop is a fixed fee based only on the start time', () => {
  const day = calculateBookingPrice('other', 'hourly', '2026-11-23T10:00:00', '2026-11-23T18:00:00', true);
  assert.equal(day.total, 2500);
  const night = calculateBookingPrice('other', 'hourly', '2026-11-23T20:00:00', '2026-11-24T06:00:00', true);
  assert.equal(night.total, 3500);
  const longer = calculateBookingPrice('other', 'hourly', '2026-11-23T10:00:00', '2026-11-24T10:00:00', true);
  assert.equal(longer.total, 2500);
});

test('calculates token booking at the full fixed base amount without a coupon', () => {
  assert.deepEqual(calculateTokenPrice(), {
    bookingType: 'token', totalHours: 0, dayHours: 0, nightHours: 0,
    baseAmount: 500, discountAmount: 0, total: 500, payable: 500,
  });
});

test('token is a separate flat-fee service and is never hourly', () => {
  const token = calculateBookingPrice('token', 'token', '2026-11-23T10:00:00', '2026-11-23T11:00:00');
  assert.equal(token.total, 500);
  assert.equal(token.totalHours, 0);
  assert.throws(() => calculateBookingPrice('queue', 'token', '2026-11-23T10:00:00', '2026-11-23T11:00:00'), /separate flat-fee service/);
  assert.throws(() => calculateBookingPrice('token', 'hourly', '2026-11-23T10:00:00', '2026-11-23T11:00:00'), /not an hourly service/);
});

test('new hospital non-clinical service categories use standard hourly pricing', () => {
  for (const service of ['appointment','registration','diagnostics','pharmacy','billing','records','attendant','food','transport','wheelchair','discharge']) {
    const price = calculateBookingPrice(service, 'hourly', '2026-11-23T10:00:00', '2026-11-23T12:00:00');
    assert.equal(price.total, 750, service);
  }
});


test('booking schema accepts every online-bookable home and hospital service', () => {
  const { Booking } = require('../models');
  const allowed = new Set(Booking.schema.path('service').enumValues);
  const onlineBookable = [
    'queue','token','report','accompany','appointment','registration','diagnostics',
    'medicine','pharmacy','admission','insurance','billing','records','attendant',
    'food','transport','wheelchair','discharge','other','bedside','home-shift',
    'home-setup','relief','tiffin','laundry','equipment','home-diagnostics',
    'elder-companion','digitization','followup','refill','physio','travel','donor'
  ];
  for (const service of onlineBookable) {
    assert.ok(allowed.has(service), 'Booking schema rejects online service: ' + service);
  }
});
