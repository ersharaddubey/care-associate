'use strict';

function check(label, passed, reason) {
  return { key: label, label, passed: !!passed, status: passed ? 'pass' : 'fail', reason: passed ? '' : reason };
}

function acceptChecks(user = {}, booking = {}, options = {}) {
  const city = (value) => String(value || '').trim().toLowerCase();
  const hospital = city(booking.hospital);
  const bookingCity = city(booking.city);
  const coverage = Array.isArray(user.hospitalCoverage) ? user.hospitalCoverage : [];
  const covered = coverage.some((item) =>
    city(item && (item.nameKey || item.name)) === hospital && city(item && item.city) === bookingCity
  );
  const leaveDates = Array.isArray(user.leaveDates) ? user.leaveDates : [];
  const start = booking.startTime ? new Date(booking.startTime) : null;
  const end = booking.endTime ? new Date(booking.endTime) : null;
  const validDates = start && end && !Number.isNaN(start.getTime()) && !Number.isNaN(end.getTime()) && end > start;
  const days = [];
  if (validDates) {
    const cursor = new Date(start);
    cursor.setHours(0, 0, 0, 0);
    const last = new Date(end);
    last.setHours(0, 0, 0, 0);
    while (cursor <= last && days.length < 32) {
      const y = cursor.getFullYear();
      const m = String(cursor.getMonth() + 1).padStart(2, '0');
      const d = String(cursor.getDate()).padStart(2, '0');
      days.push(`${y}-${m}-${d}`);
      cursor.setDate(cursor.getDate() + 1);
    }
  }
  const checks = [
    check('verified', user.verified === true, 'Your account must be verified by an administrator.'),
    check('available', user.available !== false, 'Switch your availability on before accepting a job.'),
    check('city', !!bookingCity && city(user.city) === bookingCity, 'This job is outside your registered city.'),
    check('hospital', !!hospital && covered, 'This hospital is not in your registered service coverage.'),
    check('leave', validDates && !days.some((day) => leaveDates.includes(day)), 'You have marked leave during this booking.'),
    check('time', validDates && start > new Date(), 'The booking time is invalid or has already started.'),
    check('clash', options.clash !== true, 'You already have another job at that time.'),
  ];
  const eligible = checks.every((item) => item.passed);
  return { eligible, canAccept: eligible, checks, reasons: checks.filter((item) => !item.passed).map((item) => item.reason) };
}

module.exports = { acceptChecks };
