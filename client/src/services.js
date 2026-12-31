// Bookable services (ids match server/index.js SERVICES)
export const LABELS = {
  'queue': 'Queue assistance',
  'token': 'Token booking',
  'report': 'Reports collection',
  'accompany': 'Patient companion',
  'appointment': 'Doctor appointment assistance',
  'registration': 'OPD registration',
  'diagnostics': 'Lab & diagnostic coordination',
  'medicine': 'Medicine pickup',
  'pharmacy': 'Pharmacy & prescription collection',
  'admission': 'Admission support',
  'insurance': 'Insurance / Ayushman paperwork',
  'billing': 'Billing & payment desk assistance',
  'records': 'Medical records & file collection',
  'attendant': 'Attendant & family coordination',
  'food': 'Meal & essentials coordination',
  'transport': 'Hospital transport coordination',
  'wheelchair': 'Wheelchair / porter coordination',
  'discharge': 'Discharge & follow-up coordination',
  'other': 'Other hospital task',
  'bedside': 'Bedside Non-Medical Attendant',
  'home-shift': 'Hospital-to-Home Transfer Assistance',
  'home-setup': 'Post-Hospital Home Preparation',
  'relief': 'Family Attendant Relief Shift',
  'tiffin': 'Patient Meal & Tiffin Subscription',
  'laundry': 'Laundry & Essentials Pickup',
  'equipment': 'Medical Equipment Rental Coordination',
  'home-diagnostics': 'Home Diagnostic Booking',
  'elder-companion': 'Elderly Daily Companion & Errands',
  'digitization': 'Medical Document Digitisation',
  'followup': 'Follow-up Reminder & Coordination',
  'refill': 'Prescription Refill Coordination',
  'physio': 'Home Physiotherapy Booking',
  'travel': 'Outstation Patient Travel Assistance',
  'donor': 'Blood Bank Availability Coordination',
};
export const SERVICES = Object.values(LABELS);
export const serviceId = (label) => Object.keys(LABELS).find((id) => LABELS[id] === label) || 'other';
// Services delivered at the patient's home: the booking asks for an address instead of a hospital
export const HOME_SERVICES = new Set(['bedside','home-setup','relief','tiffin','laundry','equipment','home-diagnostics','elder-companion','digitization','followup','refill','physio'].map((id) => LABELS[id]));
export const SHIFT_SERVICES = new Set(['attendant','accompany','bedside','relief','elder-companion'].map((id) => LABELS[id]));
