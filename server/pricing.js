// Central pricing rules used by estimates and server-authoritative checkout.
// Queue assistance starts in one of three 8-hour shifts; extensions are billed hourly.
const CONFIG = {
  dayRate: 250,
  nightRate: 250,
  tokenBase: 500,
  standardBase: 500,
  queueAssistanceBase: 1500,
  extraHourRate: 250,
  pickupDropDayFee: 2500,
  pickupDropNightFee: 3500,
  dayStartHour: 10,
  dayEndHour: 19,
  nightStartHour: 20,
};

function minPayable(serviceTotal) {
  const v = Number(process.env.MIN_PAYABLE_AMOUNT);
  const floor = Number.isFinite(v) && v >= 1 ? v : 50;
  return Math.min(floor, Number(serviceTotal) || floor);
}
const HOUR_MS = 60 * 60 * 1000;
function isNight(date) {
  const hour = date.getHours();
  return hour >= CONFIG.nightStartHour || hour < CONFIG.dayStartHour;
}
function calculateTokenPrice() {
  return { bookingType: 'token', totalHours: 0, dayHours: 0, nightHours: 0,
    baseAmount: CONFIG.tokenBase, discountAmount: 0, total: CONFIG.tokenBase, payable: CONFIG.tokenBase };
}
function calculatePrice(startTime, endTime) {
  const start = new Date(startTime), end = new Date(endTime);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) throw new Error('Invalid start or end time');
  if (end <= start) throw new Error('End time must be after start time');
  const totalHours = Math.ceil((end - start) / HOUR_MS);
  const extraHours = Math.max(0, totalHours - 1);
  return { bookingType: 'hourly', totalHours, dayHours: totalHours, nightHours: 0,
    baseAmount: CONFIG.standardBase + extraHours * CONFIG.extraHourRate,
    discountAmount: 0, total: CONFIG.standardBase + extraHours * CONFIG.extraHourRate,
    payable: CONFIG.standardBase + extraHours * CONFIG.extraHourRate,
    dayRate: CONFIG.standardBase, nightRate: CONFIG.standardBase, extraHourRate: CONFIG.extraHourRate,
    avgPerHour: Math.round(((CONFIG.standardBase + extraHours * CONFIG.extraHourRate) / totalHours) * 100) / 100 };
}
function calculateBookingPrice(service, bookingType, startTime, endTime, pickupDrop = false) {
  const start = new Date(startTime);
  if (Number.isNaN(start.getTime())) throw new Error('Invalid start or end time');
  if (service === 'token' && bookingType !== 'token') throw new Error('Token booking is a flat-fee service, not an hourly service');
  if (bookingType === 'token') {
    if (service !== 'token') throw new Error('Token booking is a separate flat-fee service');
    if (pickupDrop) throw new Error('Pickup & drop is a separate fixed-price service; choose hourly assistance');
    return calculateTokenPrice();
  }
  const base = calculatePrice(startTime, endTime);
  if (service === 'queue' && pickupDrop) throw new Error('Pickup & drop cannot be combined with a Queue Assistance shift');
  if (pickupDrop) {
    const fee = isNight(start) ? CONFIG.pickupDropNightFee : CONFIG.pickupDropDayFee;
    return { ...base, pricingType: 'pickup-drop-fixed', baseAmount: fee, total: fee, payable: fee,
      pickupDropFee: fee, extraHourRate: 0, includedHours: null };
  }
  if (service === 'queue') {
    if (![2, 10, 18].includes(start.getHours()) || start.getMinutes() !== 0 || base.totalHours < 8) throw new Error('Queue Assistance must start at 10:00, 18:00 or 02:00 and include at least one 8-hour shift.');
    const includedHours = 8;
    const extraHours = Math.max(0, base.totalHours - includedHours);
    const total = CONFIG.queueAssistanceBase + extraHours * CONFIG.extraHourRate;
    return { ...base, pricingType: 'queue-shift-with-extensions', shiftHours: includedHours, extraHours,
      baseAmount: CONFIG.queueAssistanceBase, total, payable: total, firstHourAmount: CONFIG.queueAssistanceBase,
      extraHourRate: CONFIG.extraHourRate, includedHours };
  }
  return { ...base, pricingType: 'standard-hourly', firstHourAmount: CONFIG.standardBase,
    extraHourRate: CONFIG.extraHourRate };
}
module.exports = { calculatePrice, calculateTokenPrice, calculateBookingPrice, isNight, minPayable, CONFIG };
