import React, { useEffect, useRef, useState } from 'react';
import { C, s, dyn, STATUS_BG } from './theme';
import {
  View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet, Switch, ActivityIndicator, Modal,
  Image, Alert, KeyboardAvoidingView, Platform, Linking, Share,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Rect, Path } from 'react-native-svg';
import * as ImagePicker from 'expo-image-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Constants from 'expo-constants';
import * as Notifications from 'expo-notifications';
import { BookingTools } from './Phase3';
const tenDigit = (v) => String(v || '').replace(/\D/g, '').slice(-10);
import { CFPaymentGatewayService } from 'react-native-cashfree-pg-sdk';
import { CFEnvironment, CFSession } from 'cashfree-pg-api-contract';

// Configure the deployed HTTPS backend with EXPO_PUBLIC_API_URL at build time,
// or set expo.extra.apiUrl in app.json. Local Metro/emulator fallback is for development only.
const API_OVERRIDE = String(process.env.EXPO_PUBLIC_API_URL || Constants.expoConfig?.extra?.apiUrl || '').trim().replace(/\/+$/, '');
// The deployed API URL lives in app.json (expo.extra.apiUrl); EXPO_PUBLIC_API_URL overrides it for local servers.
const API_URL = API_OVERRIDE;

Notifications.setNotificationHandler({
  handleNotification: async () => ({ shouldPlaySound: true, shouldSetBadge: false, shouldShowBanner: true, shouldShowList: true }),
});

const ROLE_NAME = 'Care Associate';
// Official support contacts shown wherever the app offers help.
const SUPPORT_PHONES = ['+918922096699', '+19179094940'];
const SERVICES = [
  { id: 'queue', icon: 'queue', label: 'Queue assistance' },
  { id: 'token', icon: 'token', label: 'Token booking' },
  { id: 'report', icon: 'report', label: 'Reports collection' },
  { id: 'accompany', icon: 'accompany', label: 'Patient companion' },
  { id: 'appointment', icon: 'appointment', label: 'Doctor appointment assistance' },
  { id: 'registration', icon: 'registration', label: 'OPD registration' },
  { id: 'diagnostics', icon: 'diagnostics', label: 'Lab & diagnostic coordination' },
  { id: 'medicine', icon: 'medicine', label: 'Medicine pickup' },
  { id: 'pharmacy', icon: 'pharmacy', label: 'Pharmacy & prescription collection' },
  { id: 'admission', icon: 'admission', label: 'Admission support' },
  { id: 'insurance', icon: 'insurance', label: 'Insurance / Ayushman paperwork' },
  { id: 'billing', icon: 'billing', label: 'Billing & payment desk assistance' },
  { id: 'records', icon: 'records', label: 'Medical records & file collection' },
  { id: 'attendant', icon: 'attendant', label: 'Attendant & family coordination' },
  { id: 'food', icon: 'food', label: 'Meal & essentials coordination' },
  { id: 'transport', icon: 'transport', label: 'Hospital transport coordination' },
  { id: 'wheelchair', icon: 'wheelchair', label: 'Wheelchair / porter coordination' },
  { id: 'discharge', icon: 'discharge', label: 'Discharge & follow-up coordination' },
  { id: 'other', icon: 'other', label: 'Other hospital task' },
  { id: 'bedside', icon: 'accompany', label: 'Bedside Non-Medical Attendant' },
  { id: 'home-shift', icon: 'transport', label: 'Hospital-to-Home Transfer Assistance' },
  { id: 'home-setup', icon: 'home', label: 'Post-Hospital Home Preparation' },
  { id: 'relief', icon: 'family', label: 'Family Attendant Relief Shift' },
  { id: 'tiffin', icon: 'food', label: 'Patient Meal & Tiffin Subscription' },
  { id: 'laundry', icon: 'records', label: 'Laundry & Essentials Pickup' },
  { id: 'equipment', icon: 'diagnostics', label: 'Medical Equipment Rental Coordination' },
  { id: 'home-diagnostics', icon: 'diagnostics', label: 'Home Diagnostic Booking' },
  { id: 'elder-companion', icon: 'family', label: 'Elderly Daily Companion & Errands' },
  { id: 'digitization', icon: 'documents', label: 'Medical Document Digitisation' },
  { id: 'followup', icon: 'notifications', label: 'Follow-up Reminder & Coordination' },
  { id: 'refill', icon: 'medicine', label: 'Prescription Refill Coordination' },
  { id: 'physio', icon: 'health', label: 'Home Physiotherapy Booking' },
  { id: 'travel', icon: 'transport', label: 'Outstation Patient Travel Assistance' },
  { id: 'donor', icon: 'blood', label: 'Blood Bank Availability Coordination' },
  { id: 'home-nursing', icon: 'health', label: 'Home Nursing Visit' },
  { id: 'post-surgery-nursing', icon: 'health', label: 'Post-Surgery Nursing Care' },
  { id: 'wound-dressing', icon: 'health', label: 'Wound Dressing at Home' },
  { id: 'injection-at-home', icon: 'health', label: 'Injection at Home' },
  { id: 'catheter-care', icon: 'health', label: 'Catheter Care at Home' },
  { id: 'vitals-monitoring', icon: 'health', label: 'Vital Signs Monitoring' },
  { id: 'doctor-home-visit', icon: 'doctor', label: 'Doctor Home Visit' },
  { id: 'specialist-home-visit', icon: 'doctor', label: 'Specialist Home Visit' },
  { id: 'video-consult', icon: 'chat', label: 'Video Consultation Coordination' },
  { id: 'followup-consult', icon: 'appointment', label: 'Follow-up Consultation Booking' },
  { id: 'ecg-home', icon: 'health', label: 'ECG at Home' },
  { id: 'home-health-checkup', icon: 'health', label: 'Home Health Checkup' },
  { id: 'diagnostic-packages', icon: 'diagnostics', label: 'Diagnostic Test Packages' },
  { id: 'home-vaccination', icon: 'health', label: 'Home Vaccination' },
  { id: 'senior-vaccination', icon: 'health', label: 'Senior Citizen Vaccination' },
  { id: 'child-vaccination', icon: 'health', label: 'Child Vaccination Coordination' },
  { id: 'occupational-therapy', icon: 'health', label: 'Occupational Therapy at Home' },
  { id: 'speech-therapy', icon: 'health', label: 'Speech Therapy at Home' },
  { id: 'stroke-rehab', icon: 'health', label: 'Post-Stroke Rehabilitation' },
  { id: 'mobility-rehab', icon: 'health', label: 'Mobility Rehabilitation' },
];
const svcOf = (id) => SERVICES.find((x) => x.id === id) || SERVICES[SERVICES.length - 1];
// Same rate card as the website and server/pricing.js. Checkout is always priced by the server.
const CALLBACK_ONLY = new Set(['home-nursing','post-surgery-nursing','wound-dressing','injection-at-home','catheter-care','vitals-monitoring','doctor-home-visit','specialist-home-visit','video-consult','followup-consult','ecg-home','home-health-checkup','diagnostic-packages','home-vaccination','senior-vaccination','child-vaccination','occupational-therapy','speech-therapy','stroke-rehab','mobility-rehab']);
const priceTag = (id) => CALLBACK_ONLY.has(id) ? 'On callback' : id === 'token' ? '₹500 flat' : id === 'queue' ? '₹1,500 / 8 hrs' : 'From ₹500';
const priceLine = (id) => {
  if (id === 'token') return '₹500 flat per booking. No hourly duration.';
  if (id === 'queue') return '₹1,500 for the first 8-hour shift, then ₹250 per additional hour.';
  if (id === 'transport') return '₹500 first hour + ₹250 per additional hour. Pickup & drop is separate: ₹2,500 day / ₹3,500 night.';
  return '₹500 first hour + ₹250 per additional hour.';
};
const SERVICE_DETAILS = {
  queue: { title: 'Queue assistance', subtitle: 'Non-clinical help with hospital queues and counters.', when: 'Shift starts: Morning 10 AM, Evening 6 PM or Night 2 AM.', points: ['Queue and counter navigation', 'Progress and wait updates', 'Family updates with permission'], notIncluded: ['Jumping queues illegally', 'Clinical care or diagnosis', 'Doctor consultation'], steps: ['Choose hospital and time', 'Add counter or department', 'Confirm booking'] },
  token: { title: 'Token booking', subtitle: 'A separate flat-fee request for token collection only.', points: ['Token counter assistance', 'Counter / department details', 'Token handover and confirmation'], notIncluded: ['Queue accompaniment for extended periods', 'Clinical care', 'Guaranteed token availability'], steps: ['Choose hospital and arrival time', 'Add department / counter', 'Confirm flat-fee booking'] },
  report: { title: 'Reports collection', subtitle: 'Collect or submit ready lab reports, scans and medical files.', points: ['Collect ready reports', 'Submit documents to designated desk', 'Handover to authorized recipient'], notIncluded: ['Interpreting results', 'Lab testing', 'Clinical advice'], steps: ['Choose collection centre', 'Add report details', 'Confirm booking'] },
  accompany: { title: 'Patient companion', subtitle: 'Non-clinical accompaniment between hospital departments and counters.', points: ['Department navigation', 'Registration and counter guidance', 'Family coordination'], notIncluded: ['Nursing or clinical procedures', 'Medication decisions', 'Acting as a doctor'], steps: ['Add patient details', 'Choose visit time', 'Meet your Care Associate'] },
  appointment: { title: 'Doctor appointment assistance', subtitle: 'Appointment desk, slot and consultation queue coordination.', points: ['Appointment desk navigation', 'Doctor timing confirmation with hospital', 'Queue and registration guidance'], notIncluded: ['Medical consultation', 'Guaranteed appointment slot', 'Clinical advice'], steps: ['Select department', 'Add preferred doctor / slot', 'Confirm booking'] },
  registration: { title: 'OPD registration', subtitle: 'Help with OPD registration and paperwork.', points: ['OPD registration counter guidance', 'Form and document organization', 'Token slip collection'], notIncluded: ['Entering false patient information', 'Clinical triage', 'Medical decisions'], steps: ['Add department', 'Keep ID and prior records ready', 'Confirm booking'] },
  diagnostics: { title: 'Lab & diagnostic coordination', subtitle: 'Help navigate diagnostic desks and collect ready reports.', points: ['Find lab / scan counters', 'Submit authorized requisitions', 'Collect ready reports'], notIncluded: ['Taking samples', 'Performing tests', 'Interpreting results'], steps: ['Add test centre', 'Keep doctor requisition ready', 'Confirm booking'] },
  medicine: { title: 'Medicine pickup', subtitle: 'Prescription-based pharmacy pickup and handover.', points: ['Pharmacy pickup', 'Billing queue assistance', 'Medicine handover'], notIncluded: ['Prescribing or substituting medicines', 'Changing dosage', 'Clinical counselling'], steps: ['Add pharmacy details', 'Keep prescription ready', 'Confirm handover'] },
  pharmacy: { title: 'Pharmacy & prescription collection', subtitle: 'Pharmacy counter queues, bill collection and prescribed medicine handover.', points: ['Pharmacy queue coordination', 'Collect bill / receipt', 'Prescription-based medicine handover'], notIncluded: ['Prescribing medicines', 'Substitution decisions', 'Dosage advice'], steps: ['Add pharmacy details', 'Share prescription details', 'Confirm handover'] },
  admission: { title: 'Admission support', subtitle: 'Admission desk, forms, deposit desk navigation and document coordination.', points: ['Admission desk and form coordination', 'Document and deposit counter navigation', 'Family updates'], notIncluded: ['Admission decisions', 'Nursing care', 'Handling patient consent on their behalf'], steps: ['Choose hospital', 'Select admission desk', 'Track booking'] },
  insurance: { title: 'Insurance / Ayushman paperwork', subtitle: 'TPA, cashless, Ayushman and insurance desk paperwork support.', points: ['Find insurance / TPA desk', 'Organize provided documents', 'Submission status updates'], notIncluded: ['Guaranteed claim approval', 'Legal representation', 'Changing policy terms'], steps: ['Choose help desk', 'Add policy / scheme details', 'Track booking'] },
  billing: { title: 'Billing & payment desk assistance', subtitle: 'Non-clinical help navigating hospital billing counters.', points: ['Billing counter navigation', 'Collect estimates and receipts', 'Coordinate payment desk visits'], notIncluded: ['Handling UPI PINs, passwords or OTPs', 'Making financial decisions', 'Disputing bills as legal representative'], steps: ['Add billing desk details', 'Specify required documents', 'Confirm booking'] },
  records: { title: 'Medical records & file collection', subtitle: 'Collect authorized copies of reports and patient files.', points: ['Request authorized copies', 'Collect reports / summaries', 'Handover to patient or authorized relative'], notIncluded: ['Access without patient authorization', 'Interpreting records', 'Changing medical records'], steps: ['List required records', 'Keep ID / authorization ready', 'Confirm booking'] },
  attendant: { title: 'Attendant & family coordination', subtitle: 'Coordinate visitor passes and updates with the nominated family contact.', points: ['Visitor / attendant desk guidance', 'Family communication', 'Approved non-clinical errands'], notIncluded: ['Continuous bedside nursing', 'Personal medical care', 'Unapproved access'], steps: ['Add family contact', 'Explain coordination needs', 'Confirm booking'] },
  food: { title: 'Meal & essentials coordination', subtitle: 'Coordinate permitted meals, water and personal essentials.', points: ['Coordinate permitted meal orders', 'Water and essentials pickup', 'Follow hospital food rules'], notIncluded: ['Medical diet planning', 'Feeding or nursing assistance', 'Bringing prohibited outside food'], steps: ['Check hospital rules', 'List permitted essentials', 'Confirm booking'] },
  transport: { title: 'Hospital transport coordination', subtitle: 'Coordinate an approved vehicle or pickup / drop arrangement.', points: ['Pre-booked pickup / drop coordination', 'Confirm vehicle and pickup point', 'Coordinate with family'], notIncluded: ['Emergency ambulance dispatch', 'Medical transport without suitable vehicle', 'Guaranteed vehicle availability'], steps: ['Add pickup and drop addresses', 'Confirm vehicle availability', 'Confirm booking'] },
  wheelchair: { title: 'Wheelchair / porter coordination', subtitle: 'Request and coordinate hospital wheelchair or porter availability.', points: ['Ask hospital for wheelchair / porter availability', 'Coordinate pickup and return', 'Help navigate permitted routes'], notIncluded: ['Lifting or clinical transfers', 'Operating medical equipment', 'Nursing care'], steps: ['Ask hospital about availability', 'Add pickup location', 'Confirm booking'] },
  discharge: { title: 'Discharge & follow-up coordination', subtitle: 'Coordinate discharge desk, final bill, pharmacy and follow-up tasks.', points: ['Discharge paperwork and billing desk', 'Collect final reports and prescribed medicines', 'Follow-up appointment and transport coordination'], notIncluded: ['Doctor discharge decisions', 'Explaining clinical instructions', 'Removing IV / cannula or wound care'], steps: ['Choose discharge date', 'List documents and counters', 'Confirm booking'] },
  other: { title: 'Other hospital task', subtitle: 'Request another permitted non-medical hospital errand.', points: ['Hospital errands', 'Document assistance', 'Counter coordination'], notIncluded: ['Clinical care', 'Emergency response', 'Legal advice'], steps: ['Describe the task', 'Choose hospital and time', 'Review and confirm'] },
  'home-nursing': { title: 'Home Nursing Visit', subtitle: 'Qualified nurse visits for clinician-directed care plans.', points: ['Service request and provider coordination', 'Availability confirmation before the visit', 'Booking and family updates'], notIncluded: ['Diagnosis or prescribing by CareAssociate', 'Clinical procedures by unqualified workers', 'Emergency response'], steps: ['Share the patient requirement', 'Choose preferred date and location', 'Review provider availability and confirm'] },
  'post-surgery-nursing': { title: 'Post-Surgery Nursing Care', subtitle: 'Qualified nursing support after surgery, based on the treating clinician’s instructions.', points: ['Service request and provider coordination', 'Availability confirmation before the visit', 'Booking and family updates'], notIncluded: ['Diagnosis or prescribing by CareAssociate', 'Clinical procedures by unqualified workers', 'Emergency response'], steps: ['Share the patient requirement', 'Choose preferred date and location', 'Review provider availability and confirm'] },
  'wound-dressing': { title: 'Wound Dressing at Home', subtitle: 'Wound assessment and dressing by an appropriately qualified professional.', points: ['Service request and provider coordination', 'Availability confirmation before the visit', 'Booking and family updates'], notIncluded: ['Diagnosis or prescribing by CareAssociate', 'Clinical procedures by unqualified workers', 'Emergency response'], steps: ['Share the patient requirement', 'Choose preferred date and location', 'Review provider availability and confirm'] },
  'injection-at-home': { title: 'Injection at Home', subtitle: 'Prescribed injections administered by an appropriately qualified professional.', points: ['Service request and provider coordination', 'Availability confirmation before the visit', 'Booking and family updates'], notIncluded: ['Diagnosis or prescribing by CareAssociate', 'Clinical procedures by unqualified workers', 'Emergency response'], steps: ['Share the patient requirement', 'Choose preferred date and location', 'Review provider availability and confirm'] },
  'catheter-care': { title: 'Catheter Care at Home', subtitle: 'Catheter-related care by a qualified professional, as clinically directed.', points: ['Service request and provider coordination', 'Availability confirmation before the visit', 'Booking and family updates'], notIncluded: ['Diagnosis or prescribing by CareAssociate', 'Clinical procedures by unqualified workers', 'Emergency response'], steps: ['Share the patient requirement', 'Choose preferred date and location', 'Review provider availability and confirm'] },
  'vitals-monitoring': { title: 'Vital Signs Monitoring', subtitle: 'Blood pressure, pulse, temperature and other observations by trained staff.', points: ['Service request and provider coordination', 'Availability confirmation before the visit', 'Booking and family updates'], notIncluded: ['Diagnosis or prescribing by CareAssociate', 'Clinical procedures by unqualified workers', 'Emergency response'], steps: ['Share the patient requirement', 'Choose preferred date and location', 'Review provider availability and confirm'] },
  'doctor-home-visit': { title: 'Doctor Home Visit', subtitle: 'Request a home consultation from a verified registered medical practitioner.', points: ['Service request and provider coordination', 'Availability confirmation before the visit', 'Booking and family updates'], notIncluded: ['Diagnosis or prescribing by CareAssociate', 'Clinical procedures by unqualified workers', 'Emergency response'], steps: ['Share the patient requirement', 'Choose preferred date and location', 'Review provider availability and confirm'] },
  'specialist-home-visit': { title: 'Specialist Home Visit', subtitle: 'Coordinate a home visit with an appropriate medical specialist.', points: ['Service request and provider coordination', 'Availability confirmation before the visit', 'Booking and family updates'], notIncluded: ['Diagnosis or prescribing by CareAssociate', 'Clinical procedures by unqualified workers', 'Emergency response'], steps: ['Share the patient requirement', 'Choose preferred date and location', 'Review provider availability and confirm'] },
  'video-consult': { title: 'Video Consultation Coordination', subtitle: 'Help arrange a teleconsultation with a verified healthcare professional.', points: ['Service request and provider coordination', 'Availability confirmation before the visit', 'Booking and family updates'], notIncluded: ['Diagnosis or prescribing by CareAssociate', 'Clinical procedures by unqualified workers', 'Emergency response'], steps: ['Share the patient requirement', 'Choose preferred date and location', 'Review provider availability and confirm'] },
  'followup-consult': { title: 'Follow-up Consultation Booking', subtitle: 'Arrange a follow-up consultation with the treating clinic or doctor.', points: ['Service request and provider coordination', 'Availability confirmation before the visit', 'Booking and family updates'], notIncluded: ['Diagnosis or prescribing by CareAssociate', 'Clinical procedures by unqualified workers', 'Emergency response'], steps: ['Share the patient requirement', 'Choose preferred date and location', 'Review provider availability and confirm'] },
  'ecg-home': { title: 'ECG at Home', subtitle: 'Home ECG appointment with a qualified technician and authorised diagnostic partner.', points: ['Service request and provider coordination', 'Availability confirmation before the visit', 'Booking and family updates'], notIncluded: ['Diagnosis or prescribing by CareAssociate', 'Clinical procedures by unqualified workers', 'Emergency response'], steps: ['Share the patient requirement', 'Choose preferred date and location', 'Review provider availability and confirm'] },
  'home-health-checkup': { title: 'Home Health Checkup', subtitle: 'Book a home health checkup through an authorised diagnostic provider.', points: ['Service request and provider coordination', 'Availability confirmation before the visit', 'Booking and family updates'], notIncluded: ['Diagnosis or prescribing by CareAssociate', 'Clinical procedures by unqualified workers', 'Emergency response'], steps: ['Share the patient requirement', 'Choose preferred date and location', 'Review provider availability and confirm'] },
  'diagnostic-packages': { title: 'Diagnostic Test Packages', subtitle: 'Coordinate clinician-recommended diagnostic packages through partner labs.', points: ['Service request and provider coordination', 'Availability confirmation before the visit', 'Booking and family updates'], notIncluded: ['Diagnosis or prescribing by CareAssociate', 'Clinical procedures by unqualified workers', 'Emergency response'], steps: ['Share the patient requirement', 'Choose preferred date and location', 'Review provider availability and confirm'] },
  'home-vaccination': { title: 'Home Vaccination', subtitle: 'Arrange vaccination at home through an authorised provider, subject to eligibility and availability.', points: ['Service request and provider coordination', 'Availability confirmation before the visit', 'Booking and family updates'], notIncluded: ['Diagnosis or prescribing by CareAssociate', 'Clinical procedures by unqualified workers', 'Emergency response'], steps: ['Share the patient requirement', 'Choose preferred date and location', 'Review provider availability and confirm'] },
  'senior-vaccination': { title: 'Senior Citizen Vaccination', subtitle: 'Coordinate age-appropriate vaccination through an authorised provider.', points: ['Service request and provider coordination', 'Availability confirmation before the visit', 'Booking and family updates'], notIncluded: ['Diagnosis or prescribing by CareAssociate', 'Clinical procedures by unqualified workers', 'Emergency response'], steps: ['Share the patient requirement', 'Choose preferred date and location', 'Review provider availability and confirm'] },
  'child-vaccination': { title: 'Child Vaccination Coordination', subtitle: 'Coordinate child vaccination appointments with an authorised provider and documented schedule.', points: ['Service request and provider coordination', 'Availability confirmation before the visit', 'Booking and family updates'], notIncluded: ['Diagnosis or prescribing by CareAssociate', 'Clinical procedures by unqualified workers', 'Emergency response'], steps: ['Share the patient requirement', 'Choose preferred date and location', 'Review provider availability and confirm'] },
  'occupational-therapy': { title: 'Occupational Therapy at Home', subtitle: 'Home occupational therapy sessions with a qualified therapist.', points: ['Service request and provider coordination', 'Availability confirmation before the visit', 'Booking and family updates'], notIncluded: ['Diagnosis or prescribing by CareAssociate', 'Clinical procedures by unqualified workers', 'Emergency response'], steps: ['Share the patient requirement', 'Choose preferred date and location', 'Review provider availability and confirm'] },
  'speech-therapy': { title: 'Speech Therapy at Home', subtitle: 'Home speech and language therapy sessions with a qualified therapist.', points: ['Service request and provider coordination', 'Availability confirmation before the visit', 'Booking and family updates'], notIncluded: ['Diagnosis or prescribing by CareAssociate', 'Clinical procedures by unqualified workers', 'Emergency response'], steps: ['Share the patient requirement', 'Choose preferred date and location', 'Review provider availability and confirm'] },
  'stroke-rehab': { title: 'Post-Stroke Rehabilitation', subtitle: 'Coordinate rehabilitation sessions with appropriately qualified professionals.', points: ['Service request and provider coordination', 'Availability confirmation before the visit', 'Booking and family updates'], notIncluded: ['Diagnosis or prescribing by CareAssociate', 'Clinical procedures by unqualified workers', 'Emergency response'], steps: ['Share the patient requirement', 'Choose preferred date and location', 'Review provider availability and confirm'] },
  'mobility-rehab': { title: 'Mobility Rehabilitation', subtitle: 'Home mobility and functional rehabilitation with a qualified professional.', points: ['Service request and provider coordination', 'Availability confirmation before the visit', 'Booking and family updates'], notIncluded: ['Diagnosis or prescribing by CareAssociate', 'Clinical procedures by unqualified workers', 'Emergency response'], steps: ['Share the patient requirement', 'Choose preferred date and location', 'Review provider availability and confirm'] },
  'home-nursing': { title: 'Home Nursing Visit', subtitle: 'Qualified nurse visits for clinician-directed care plans.', points: ['Service request and provider coordination', 'Availability confirmation before the visit', 'Booking and family updates'], notIncluded: ['Diagnosis or prescribing by CareAssociate', 'Clinical procedures by unqualified workers', 'Emergency response'], steps: ['Share the patient requirement', 'Choose preferred date and location', 'Review provider availability and confirm'] },
  'post-surgery-nursing': { title: 'Post-Surgery Nursing Care', subtitle: 'Qualified nursing support after surgery, based on the treating clinician’s instructions.', points: ['Service request and provider coordination', 'Availability confirmation before the visit', 'Booking and family updates'], notIncluded: ['Diagnosis or prescribing by CareAssociate', 'Clinical procedures by unqualified workers', 'Emergency response'], steps: ['Share the patient requirement', 'Choose preferred date and location', 'Review provider availability and confirm'] },
  'wound-dressing': { title: 'Wound Dressing at Home', subtitle: 'Wound assessment and dressing by an appropriately qualified professional.', points: ['Service request and provider coordination', 'Availability confirmation before the visit', 'Booking and family updates'], notIncluded: ['Diagnosis or prescribing by CareAssociate', 'Clinical procedures by unqualified workers', 'Emergency response'], steps: ['Share the patient requirement', 'Choose preferred date and location', 'Review provider availability and confirm'] },
  'injection-at-home': { title: 'Injection at Home', subtitle: 'Prescribed injections administered by an appropriately qualified professional.', points: ['Service request and provider coordination', 'Availability confirmation before the visit', 'Booking and family updates'], notIncluded: ['Diagnosis or prescribing by CareAssociate', 'Clinical procedures by unqualified workers', 'Emergency response'], steps: ['Share the patient requirement', 'Choose preferred date and location', 'Review provider availability and confirm'] },
  'catheter-care': { title: 'Catheter Care at Home', subtitle: 'Catheter-related care by a qualified professional, as clinically directed.', points: ['Service request and provider coordination', 'Availability confirmation before the visit', 'Booking and family updates'], notIncluded: ['Diagnosis or prescribing by CareAssociate', 'Clinical procedures by unqualified workers', 'Emergency response'], steps: ['Share the patient requirement', 'Choose preferred date and location', 'Review provider availability and confirm'] },
  'vitals-monitoring': { title: 'Vital Signs Monitoring', subtitle: 'Blood pressure, pulse, temperature and other observations by trained staff.', points: ['Service request and provider coordination', 'Availability confirmation before the visit', 'Booking and family updates'], notIncluded: ['Diagnosis or prescribing by CareAssociate', 'Clinical procedures by unqualified workers', 'Emergency response'], steps: ['Share the patient requirement', 'Choose preferred date and location', 'Review provider availability and confirm'] },
  'doctor-home-visit': { title: 'Doctor Home Visit', subtitle: 'Request a home consultation from a verified registered medical practitioner.', points: ['Service request and provider coordination', 'Availability confirmation before the visit', 'Booking and family updates'], notIncluded: ['Diagnosis or prescribing by CareAssociate', 'Clinical procedures by unqualified workers', 'Emergency response'], steps: ['Share the patient requirement', 'Choose preferred date and location', 'Review provider availability and confirm'] },
  'specialist-home-visit': { title: 'Specialist Home Visit', subtitle: 'Coordinate a home visit with an appropriate medical specialist.', points: ['Service request and provider coordination', 'Availability confirmation before the visit', 'Booking and family updates'], notIncluded: ['Diagnosis or prescribing by CareAssociate', 'Clinical procedures by unqualified workers', 'Emergency response'], steps: ['Share the patient requirement', 'Choose preferred date and location', 'Review provider availability and confirm'] },
  'video-consult': { title: 'Video Consultation Coordination', subtitle: 'Help arrange a teleconsultation with a verified healthcare professional.', points: ['Service request and provider coordination', 'Availability confirmation before the visit', 'Booking and family updates'], notIncluded: ['Diagnosis or prescribing by CareAssociate', 'Clinical procedures by unqualified workers', 'Emergency response'], steps: ['Share the patient requirement', 'Choose preferred date and location', 'Review provider availability and confirm'] },
  'followup-consult': { title: 'Follow-up Consultation Booking', subtitle: 'Arrange a follow-up consultation with the treating clinic or doctor.', points: ['Service request and provider coordination', 'Availability confirmation before the visit', 'Booking and family updates'], notIncluded: ['Diagnosis or prescribing by CareAssociate', 'Clinical procedures by unqualified workers', 'Emergency response'], steps: ['Share the patient requirement', 'Choose preferred date and location', 'Review provider availability and confirm'] },
  'ecg-home': { title: 'ECG at Home', subtitle: 'Home ECG appointment with a qualified technician and authorised diagnostic partner.', points: ['Service request and provider coordination', 'Availability confirmation before the visit', 'Booking and family updates'], notIncluded: ['Diagnosis or prescribing by CareAssociate', 'Clinical procedures by unqualified workers', 'Emergency response'], steps: ['Share the patient requirement', 'Choose preferred date and location', 'Review provider availability and confirm'] },
  'home-health-checkup': { title: 'Home Health Checkup', subtitle: 'Book a home health checkup through an authorised diagnostic provider.', points: ['Service request and provider coordination', 'Availability confirmation before the visit', 'Booking and family updates'], notIncluded: ['Diagnosis or prescribing by CareAssociate', 'Clinical procedures by unqualified workers', 'Emergency response'], steps: ['Share the patient requirement', 'Choose preferred date and location', 'Review provider availability and confirm'] },
  'diagnostic-packages': { title: 'Diagnostic Test Packages', subtitle: 'Coordinate clinician-recommended diagnostic packages through partner labs.', points: ['Service request and provider coordination', 'Availability confirmation before the visit', 'Booking and family updates'], notIncluded: ['Diagnosis or prescribing by CareAssociate', 'Clinical procedures by unqualified workers', 'Emergency response'], steps: ['Share the patient requirement', 'Choose preferred date and location', 'Review provider availability and confirm'] },
  'home-vaccination': { title: 'Home Vaccination', subtitle: 'Arrange vaccination at home through an authorised provider, subject to eligibility and availability.', points: ['Service request and provider coordination', 'Availability confirmation before the visit', 'Booking and family updates'], notIncluded: ['Diagnosis or prescribing by CareAssociate', 'Clinical procedures by unqualified workers', 'Emergency response'], steps: ['Share the patient requirement', 'Choose preferred date and location', 'Review provider availability and confirm'] },
  'senior-vaccination': { title: 'Senior Citizen Vaccination', subtitle: 'Coordinate age-appropriate vaccination through an authorised provider.', points: ['Service request and provider coordination', 'Availability confirmation before the visit', 'Booking and family updates'], notIncluded: ['Diagnosis or prescribing by CareAssociate', 'Clinical procedures by unqualified workers', 'Emergency response'], steps: ['Share the patient requirement', 'Choose preferred date and location', 'Review provider availability and confirm'] },
  'child-vaccination': { title: 'Child Vaccination Coordination', subtitle: 'Coordinate child vaccination appointments with an authorised provider and documented schedule.', points: ['Service request and provider coordination', 'Availability confirmation before the visit', 'Booking and family updates'], notIncluded: ['Diagnosis or prescribing by CareAssociate', 'Clinical procedures by unqualified workers', 'Emergency response'], steps: ['Share the patient requirement', 'Choose preferred date and location', 'Review provider availability and confirm'] },
  'occupational-therapy': { title: 'Occupational Therapy at Home', subtitle: 'Home occupational therapy sessions with a qualified therapist.', points: ['Service request and provider coordination', 'Availability confirmation before the visit', 'Booking and family updates'], notIncluded: ['Diagnosis or prescribing by CareAssociate', 'Clinical procedures by unqualified workers', 'Emergency response'], steps: ['Share the patient requirement', 'Choose preferred date and location', 'Review provider availability and confirm'] },
  'speech-therapy': { title: 'Speech Therapy at Home', subtitle: 'Home speech and language therapy sessions with a qualified therapist.', points: ['Service request and provider coordination', 'Availability confirmation before the visit', 'Booking and family updates'], notIncluded: ['Diagnosis or prescribing by CareAssociate', 'Clinical procedures by unqualified workers', 'Emergency response'], steps: ['Share the patient requirement', 'Choose preferred date and location', 'Review provider availability and confirm'] },
  'stroke-rehab': { title: 'Post-Stroke Rehabilitation', subtitle: 'Coordinate rehabilitation sessions with appropriately qualified professionals.', points: ['Service request and provider coordination', 'Availability confirmation before the visit', 'Booking and family updates'], notIncluded: ['Diagnosis or prescribing by CareAssociate', 'Clinical procedures by unqualified workers', 'Emergency response'], steps: ['Share the patient requirement', 'Choose preferred date and location', 'Review provider availability and confirm'] },
  'mobility-rehab': { title: 'Mobility Rehabilitation', subtitle: 'Home mobility and functional rehabilitation with a qualified professional.', points: ['Service request and provider coordination', 'Availability confirmation before the visit', 'Booking and family updates'], notIncluded: ['Diagnosis or prescribing by CareAssociate', 'Clinical procedures by unqualified workers', 'Emergency response'], steps: ['Share the patient requirement', 'Choose preferred date and location', 'Review provider availability and confirm'] },
};
const STATUS = { awaiting_payment: 'Payment pending', pending: 'Waiting for associate', accepted: 'Confirmed', on_the_way: 'Associate on the way', ongoing: 'In progress', completed: 'Completed', cancelled: 'Cancelled' };
const UPI_RE = /^[a-zA-Z0-9.\-_]{2,256}@[a-zA-Z]{2,64}$/;

// ---------- API ----------
let TOKEN = '';
async function api(path, method = 'GET', body) {
  let res;
  try {
    res = await fetch(API_URL + '/api' + path, {
      method,
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + TOKEN },
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch (e) {
    throw new Error('Cannot reach the server. Check your internet connection or server address.');
  }
  let data = {};
  try { data = await res.json(); } catch (e) { /* empty response */ }
  if (!res.ok) {
    const message = data.error || data.message || `Request failed (${res.status})`;
    console.warn('Care Associate API error:', method, path, res.status, message);
    throw new Error(message);
  }
  return data;
}

/** Soft health probe — never throws; used for offline banner only. */
async function checkServerHealth() {
  try {
    const res = await fetch(API_URL + '/api/health', { method: 'GET' });
    if (!res.ok) return false;
    const data = await res.json().catch(() => ({}));
    return data && (data.ok === true || data.status === 'ok' || data.mongo === 'up' || data.db === 'up' || true);
  } catch (e) {
    return false;
  }
}

function ServerHealthBanner({ down }) {
  if (!down) return null;
  return (
    <View style={{ backgroundColor: '#FEF3C7', borderColor: '#F59E0B', borderWidth: 1, borderRadius: 12, padding: 12, marginHorizontal: 12, marginBottom: 8 }}>
      <Text style={{ color: '#92400E', fontWeight: '600', fontSize: 13 }}>Server may be unavailable right now.</Text>
      <Text style={{ color: '#92400E', fontSize: 12, marginTop: 4 }}>You can still call support or 112. Try again in a moment.</Text>
      <View style={{ flexDirection: 'row', marginTop: 8, gap: 8 }}>
        <TouchableOpacity onPress={() => Linking.openURL('tel:112')} style={{ paddingVertical: 6, paddingHorizontal: 10, backgroundColor: '#F59E0B', borderRadius: 8 }}>
          <Text style={{ color: '#fff', fontWeight: '600', fontSize: 12 }}>Call 112</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => Linking.openURL('tel:' + SUPPORT_PHONES[0])} style={{ paddingVertical: 6, paddingHorizontal: 10, backgroundColor: '#fff', borderRadius: 8, borderWidth: 1, borderColor: '#F59E0B' }}>
          <Text style={{ color: '#92400E', fontWeight: '600', fontSize: 12 }}>Call support</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}



async function syncDocumentExpiryReminders(documents) {
  try {
    const permission=await Notifications.getPermissionsAsync();
    const prefs=await api('/notification-preferences').catch(()=>({pushEnabled:true,bookingUpdates:true}));
    const allowed=permission.status==='granted'&&prefs.pushEnabled!==false&&prefs.bookingUpdates!==false;
    const scheduled=await Notifications.getAllScheduledNotificationsAsync();
    const existing=new Map(scheduled.filter(x=>x.content?.data?.careDocumentExpiryReminder).map(x=>[x.content.data.reminderKey,x.identifier]));
    const desired=new Map();
    if(allowed) for(const doc of documents||[]) {
      if(!doc.expiryAt) continue;
      const expiry=new Date(doc.expiryAt);
      if(!Number.isFinite(expiry.getTime())) continue;
      for(const days of [30,7]) {
        const at=new Date(expiry.getTime()-days*24*60*60*1000);
        if(at.getTime()<=Date.now()+60000) continue;
        const key=String(doc.id)+':'+expiry.toISOString()+':'+days;
        desired.set(key,{doc,days,at});
      }
    }
    for(const [key,id] of existing) if(!desired.has(key)) { await Notifications.cancelScheduledNotificationAsync(id); existing.delete(key); }
    for(const [key,item] of desired) if(!existing.has(key)) await Notifications.scheduleNotificationAsync({
      content:{title:'Document expiry reminder',body:(item.doc.title||'A saved document')+' expires in '+item.days+' days.',data:{careDocumentExpiryReminder:true,reminderKey:key,documentId:String(item.doc.id)}},
      trigger:item.at,
    });
  } catch(error) { console.warn('Document expiry reminders:',error.message); }
}

async function syncLocalBookingReminders(bookings) {
  try {
    const permission=await Notifications.getPermissionsAsync();
    const prefs=await api('/notification-preferences').catch(()=>({pushEnabled:true,bookingUpdates:true}));
    const allowed=permission.status==='granted'&&prefs.pushEnabled!==false&&prefs.bookingUpdates!==false;
    const scheduled=await Notifications.getAllScheduledNotificationsAsync();
    const existing=new Map(scheduled.filter(x=>x.content?.data?.careBookingReminder).map(x=>[x.content.data.reminderKey,x.identifier]));
    const desired=new Map();
    if(allowed) for(const booking of bookings||[]) {
      if(booking.paymentStatus!=='paid'||!['pending','accepted','on_the_way'].includes(booking.status)) continue;
      const start=new Date(booking.startTime);
      if(!Number.isFinite(start.getTime())) continue;
      for(const hours of [24, 2, 0.5]) {
        const at=new Date(start.getTime()-hours*60*60*1000);
        if(at.getTime()<=Date.now()+60000) continue;
        const key=String(booking._id)+':'+start.toISOString()+':'+hours;
        desired.set(key,{booking,hours,at});
      }
    }
    for(const [key,id] of existing) if(!desired.has(key)) {
      await Notifications.cancelScheduledNotificationAsync(id);
      existing.delete(key);
    }
    for(const [key,item] of desired) if(!existing.has(key)) {
      await Notifications.scheduleNotificationAsync({
        content:{title:'Upcoming hospital visit',body:(item.booking.hospital||'Your hospital visit')+' starts in '+(item.hours < 1 ? Math.round(item.hours*60)+' minutes' : item.hours+' hours')+'.',data:{careBookingReminder:true,reminderKey:key,bookingId:String(item.booking._id)}},
        trigger:item.at,
      });
    }
  } catch(error) { console.warn('Local booking reminders:',error.message); }
}

// ---------- Date helpers ----------
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const pad = (n) => String(n).padStart(2, '0');
const ymd = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parseDay = (v) => { const [y, m, d] = v.split('-').map(Number); return new Date(y, m - 1, d); };
const fmt = (v) => { const d = new Date(v); const h = d.getHours(); return `${d.getDate()} ${MON[d.getMonth()]}, ${h % 12 || 12}:${pad(d.getMinutes())} ${h < 12 ? 'AM' : 'PM'}`; };
const fmtDay = (v) => { const d = parseDay(v); return `${DAYS[d.getDay()]}, ${d.getDate()} ${MON[d.getMonth()]} ${d.getFullYear()}`; };
const dur = (m) => `${Math.floor((m || 0) / 60)}h ${(m || 0) % 60}m`;
const validTime = (t) => { const m = /^(\d{1,2}):(\d{2})$/.exec(t); return !!m && +m[1] < 24 && +m[2] < 60; };

async function pickPhoto() {
  const r = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], base64: true, quality: 0.5 });
  if (r.canceled || !r.assets?.[0]?.base64) return null;
  return { uri: r.assets[0].uri, base64: r.assets[0].base64 };
}

// ---------- Official Care Associate logo ----------
const LOGO_IMAGE = require('./assets/icon.png');
function Logo({ size = 64 }) {
  return (
    <Image
      source={LOGO_IMAGE}
      style={{ width: size * 0.8, height: size * 0.8, borderRadius: size * 0.16, resizeMode: 'contain' }}
      accessibilityLabel="Care Associate"
    />
  );
}

// The app canvas stays quiet and content-led; decorative blobs are intentionally omitted.

// ---------- Small UI parts ----------
function Btn({ title, onPress, kind, disabled, small, style }) {
  return (
    <TouchableOpacity disabled={disabled} onPress={onPress} activeOpacity={0.8}
      style={[s.btn, kind === 'danger' && s.btnDanger, kind === 'alt' && s.btnAlt, kind === 'light' && s.btnLight, disabled && s.btnDisabled, small && s.btnSmall, style]}>
      <Text style={[s.btnTxt, (kind === 'light' || kind === 'alt') && s.btnText]}>{title}</Text>
    </TouchableOpacity>
  );
}
function Chip({ label, on, onPress }) {
  return (
    <TouchableOpacity onPress={onPress} style={[s.chip, on && s.chipOn]}>
      <Text style={on ? s.chipOnText : s.chipText}>{label}</Text>
    </TouchableOpacity>
  );
}
function SupportCard({ title = 'Need help?' }) {
  const call = (phone) => Linking.openURL('tel:' + phone).catch(() => Alert.alert('Call support', phone));
  const whatsapp = (phone) => Linking.openURL('https://wa.me/' + phone.replace(/\D/g, '')).catch(() => Alert.alert('WhatsApp support', 'Could not open WhatsApp. Please try again.'));
  return (
    <View style={[s.card, s.support]}>
      <View style={s.supportCardRow}><MenuIcon id="support" size={18} /><Text style={s.supportCardText}>{title}</Text></View>
      <Text style={s.muted}>Call or message our support team on WhatsApp:</Text>
      {SUPPORT_PHONES.map((phone) => <View key={phone} style={s.supportCardView}>
        <Btn title={`Call ${phone}`} onPress={() => call(phone)} />
        <Btn kind="alt" title={`WhatsApp ${phone}`} onPress={() => whatsapp(phone)} />
      </View>)}
    </View>
  );
}
const Input = (p) => <TextInput placeholderTextColor={C.mute} underlineColorAndroid="transparent" selectionColor={C.p} {...p} style={[s.input, p.multiline && s.appFieldView, p.style]} />;

// ---------- Calendar ----------
function Calendar({ value, onChange, marked = [], leave = [], allowPast = false }) {
  const today = ymd(new Date());
  const base = value ? parseDay(value) : new Date();
  const [m, setM] = useState(new Date(base.getFullYear(), base.getMonth(), 1));
  const now = new Date();
  const minM = new Date(now.getFullYear(), now.getMonth(), 1);
  const maxM = new Date(now.getFullYear(), now.getMonth() + 3, 1);
  const total = new Date(m.getFullYear(), m.getMonth() + 1, 0).getDate();
  const cells = [...Array(m.getDay()).fill(null), ...Array.from({ length: total }, (_, i) => i + 1)];
  const shift = (n) => setM(new Date(m.getFullYear(), m.getMonth() + n, 1));

  return (
    <View>
      <View style={s.calHead}>
        <Btn small kind="alt" title="‹" disabled={!allowPast && m <= minM} onPress={() => shift(-1)} />
        <Text style={s.calendarText}>{MONTHS[m.getMonth()]} {m.getFullYear()}</Text>
        <Btn small kind="alt" title="›" disabled={m >= maxM} onPress={() => shift(1)} />
      </View>
      <View style={s.calGrid}>
        {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((w) => <Text key={w} style={s.wd}>{w}</Text>)}
        {cells.map((d, i) => {
          if (!d) return <View key={'e' + i} style={s.cell} />;
          const key = ymd(new Date(m.getFullYear(), m.getMonth(), d));
          const off = !allowPast && key < today;
          const sel = key === value;
          const isLeave = leave.includes(key);
          return (
            <TouchableOpacity key={key} disabled={off} style={s.cell} onPress={() => onChange(key)}>
              <View style={[s.day, key === today && s.dayToday, isLeave && s.dayLeave, sel && s.daySel]}>
                <Text style={sel ? s.calendarOnText : off ? s.calendarText2 : isLeave ? s.calendarText3 : s.calendarText4}>{d}</Text>
                {marked.includes(key) && <View style={s.dot} />}
              </View>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

// ---------- Booking card ----------
function BookingTimeline({ b }) {
  const steps = [
    { key: 'paid', label: 'Paid', done: b.paymentStatus === 'paid' || ['pending','accepted','on_the_way','ongoing','completed'].includes(b.status) },
    { key: 'assigned', label: 'Assigned', done: ['accepted','on_the_way','ongoing','completed'].includes(b.status) },
    { key: 'on_the_way', label: 'On the way', done: ['on_the_way','ongoing','completed'].includes(b.status) },
    { key: 'ongoing', label: 'Ongoing', done: ['ongoing','completed'].includes(b.status) },
    { key: 'done', label: 'Done', done: b.status === 'completed' },
  ];
  if (b.status === 'cancelled' || b.status === 'awaiting_payment') return null;
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginTop: 8, marginBottom: 4 }}>
      {steps.map((st, i) => (
        <View key={st.key} style={{ flexDirection: 'row', alignItems: 'center', marginRight: 6, marginBottom: 4 }}>
          <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: st.done ? C.p : C.mute, marginRight: 4 }} />
          <Text style={[s.muted, st.done && { color: C.pDark, fontWeight: '600' }]}>{st.label}</Text>
          {i < steps.length - 1 && <Text style={s.muted}> → </Text>}
        </View>
      ))}
    </View>
  );
}

function BookingCard({ b, isAssoc, children }) {
  const sv = svcOf(b.service);
  return (
    <View style={s.card}>
      <View style={s.rowBetween}>
        <View style={s.bookingCardRow}><MenuIcon id={sv.id} size={18} /><Text style={s.bookingCardText}>{sv.label}</Text></View>
        <Text style={[s.tag, dyn.statusBg(STATUS_BG[b.status])]}>{STATUS[b.status]}</Text>
      </View>
      <Text>{b.hospital}, {b.city}</Text>
      <BookingTimeline b={b} />
      <Text style={s.muted}>Scheduled: {fmt(b.startTime)}{b.bookingType === 'token' ? ' • Token assistance (no duration)' : ` → ${fmt(b.endTime)} (${b.hours} hr)`}</Text>
      {!!b.actualStart && (
        <Text style={s.duty}>
          {b.status === 'ongoing'
            ? `On duty since ${fmt(b.actualStart)}`
            : `Completed: ${fmt(b.actualStart)} – ${fmt(b.actualEnd)} (${dur(b.actualMinutes)})`}
        </Text>
      )}
      {!!b.details && <Text>{b.details}</Text>}
      <Text style={s.price}>₹{b.amount}</Text>
      {!!b.paymentStatus && <Text style={s.muted}>Payment: {b.paymentStatus === 'paid' ? 'Paid' : b.paymentStatus === 'pending' ? 'Awaiting payment' : b.paymentStatus}</Text>}
      {b.patient?.name && isAssoc && <Text style={s.muted}>Patient: {b.patient.name}{b.status !== 'pending' && b.patient.phone ? ' • ' + b.patient.phone : ''}</Text>}
      {b.helper?.name && !isAssoc && <Text style={s.muted}>{ROLE_NAME}: {b.helper.name} • {b.helper.phone}</Text>}
      
      {children}
    </View>
  );
}

// ---------- Login / Register (opens only when needed) ----------
function Auth({ onLogin, notify, initialMode = 'login', reason, onClose }) {
  const [mode, setMode] = useState(initialMode); // login | register | reset
  const [f, setF] = useState({ name: '', email: '', phone: '', password: '', confirmPassword: '', loginId: '', city: '', role: 'patient', upiId: '', referralCode: '' });
  const [hospitalCoverage, setHospitalCoverage] = useState([{ hospital: '', city: '' }]);
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [resetVerified, setResetVerified] = useState(false);
  const [resetToken, setResetToken] = useState('');
  const [photo, setPhoto] = useState(null);
  const [pan, setPan] = useState(null);
  const [selfie, setSelfie] = useState(null);
  const [busy, setBusy] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loginViaOtp, setLoginViaOtp] = useState(true); // Email OTP is primary
  useEffect(() => {
    if (initialMode !== 'register') return;
    (async () => {
      try {
        const raw = await AsyncStorage.getItem('ca_last_emergency');
        if (!raw) return;
        const parsed = JSON.parse(raw);
        if (parsed && parsed.phone) setF((old) => ({ ...old, phone: old.phone || String(parsed.phone) }));
      } catch (e) {}
    })();
  }, [initialMode]);
  const set = (k) => (v) => setF({ ...f, [k]: v });
  const isAssoc = f.role === 'helper';
  const openExternal = async (url, label) => {
    try {
      const can = await Linking.canOpenURL(url);
      if (!can) return notify('Could not open ' + label + '. Visit ' + url, true);
      await Linking.openURL(url);
    } catch (e) {
      notify('Could not open ' + label + '. Visit ' + url, true);
    }
  };

  const choose = async (set = setPhoto) => { try { const p = await pickPhoto(); if (p) set(p); } catch (e) { notify('Could not open the gallery', true); } };

  const finishLogin = async (data) => {
    if (data?.user?.role === 'admin') {
      notify('Admin accounts are managed on the web dashboard, not in the mobile app.', true);
      return;
    }
    TOKEN = data.token;
    await AsyncStorage.setItem('token', data.token);
    let user = data.user;
    if (mode === 'register' && isAssoc) {
      for (const [type, file] of [['aadhaar', photo], ['pan', pan], ['photo', selfie]]) {
        if (!file) continue;
        try { user = await api('/me/kyc/' + type, 'POST', { image: file.base64 }); }
        catch (e) { notify('Account created, but an upload failed. Upload it again from the Profile tab.', true); }
      }
    }
    onLogin(user);
  };

  const submit = async () => {
    try {
      setBusy(true);

      // --- Login: password OR Email OTP ---
      if (mode === 'login') {
        if (loginViaOtp) {
          // Email OTP
          const email = (f.email || f.loginId || '').trim().toLowerCase();
          if (!email || !email.includes('@')) return notify('Enter the email address for your account.', true);
          if (!otpSent) {
            const d = await api('/auth/email/request', 'POST', { email, purpose: 'login' });
            setOtpSent(true);
            notify(d.message || 'Verification code sent. Check your email (and spam folder).');
            return;
          }
          if (!/^\d{6}$/.test(otp)) return notify('Enter the 6-digit code sent to your email.', true);
          const data = await api('/auth/email/verify', 'POST', { email, otp, purpose: 'login', role: f.role });
          await finishLogin(data);
          return;
        }
        if (!f.loginId.trim()) return notify('Enter your registered email.', true);
        if (!f.password || f.password.length < 8) return notify('Enter your password (at least 8 characters).', true);
        const data = await api('/auth/password/login', 'POST', {
          identifier: f.loginId.trim(),
          password: f.password,
          role: f.role,
        });
        await finishLogin(data);
        return;
      }

      // --- Password reset ---
      if (mode === 'reset') {
        if (!f.email.trim()) return notify('Enter your email address.', true);
        if (!otpSent) {
          const d = await api('/auth/email/request', 'POST', { email: f.email.trim().toLowerCase(), purpose: 'reset' });
          setOtpSent(true); setResetVerified(false); setResetToken('');
          notify(d.message || 'Password reset code sent. Check your email.');
          return;
        }
        if (!resetVerified) {
          if (!/^\d{6}$/.test(otp)) return notify('Enter the 6-digit code sent to your email.', true);
          const result = await api('/auth/email/verify', 'POST', { email: f.email.trim().toLowerCase(), otp, purpose: 'reset' });
          setResetVerified(true); setResetToken(result.resetToken || ''); setOtp('');
          notify(result.message || 'Email verified. You can now create a new password.');
          return;
        }
        if (f.password.length < 8 || f.password.length > 72) return notify('Password must be 8 to 72 characters.', true);
        if (f.password !== f.confirmPassword) return notify('Passwords do not match.', true);
        await api('/auth/password/reset', 'POST', { email: f.email.trim().toLowerCase(), resetToken, password: f.password });
        notify('Password updated successfully. Please sign in.');
        setMode('login'); setOtpSent(false); setResetVerified(false); setResetToken(''); setOtp('');
        setF({ ...f, password: '', confirmPassword: '' });
        return;
      }

      // --- Register: Email OTP ---
      if (!f.name.trim() || !f.phone.trim() || !f.city.trim()) return notify('Please fill in your name, mobile number and city.', true);
      if (tenDigit(f.phone).length !== 10) return notify('Enter a valid 10-digit mobile number.', true);
      if (isAssoc && !UPI_RE.test(f.upiId.trim())) return notify('Enter a valid UPI ID, for example name@bank', true);
      if (isAssoc && (!hospitalCoverage.length || hospitalCoverage.some(h => !h.hospital.trim() || !h.city.trim()))) return notify('Add the hospital name and city for every area you cover.', true);
      if (isAssoc && !photo && !pan) return notify('Upload your Aadhaar or PAN card', true);

      // Email OTP register
      if (!f.email.trim()) return notify('Enter your email address.', true);
      if (f.password.length < 8 || f.password.length > 72) return notify('Password must be 8 to 72 characters.', true);
      if (f.password !== f.confirmPassword) return notify('Passwords do not match.', true);
      if (!otpSent) {
        const result = await api('/auth/email/request', 'POST', { email: f.email.trim().toLowerCase(), purpose: 'register' });
        setOtpSent(true);
        notify(result.message || 'Verification code sent to your email.');
        return;
      }
      if (!/^\d{6}$/.test(otp)) return notify('Enter the 6-digit code sent to your email.', true);
      const data = await api('/auth/email/verify', 'POST', {
        email: f.email.trim().toLowerCase(), otp, purpose: 'register', password: f.password,
        name: f.name, phone: f.phone, city: f.city, role: f.role,
        upiId: f.upiId.trim(), referralCode: f.referralCode.trim(), hospitalCoverage: isAssoc ? hospitalCoverage : [],
      });
      await finishLogin(data);
    } catch (e) { notify(e.message, true); } finally { setBusy(false); }
  };

  const switchMode = (next) => {
    const m = next || (mode === 'login' ? 'register' : 'login');
    setMode(m); setOtpSent(false); setOtp(''); setResetVerified(false); setResetToken(''); setLoginViaOtp(false);
  };
  const webLayout = Platform.OS === 'web';
  return (
    <ScrollView style={s.authScrollView} contentContainerStyle={[s.authScrollView2, webLayout ? s.authScrollOnView : s.authScrollOffView]} keyboardShouldPersistTaps="handled">
      <View style={s.authRow}> 
        <View style={[s.authBox, webLayout ? s.authOnView : s.authOffView]}> 
          <View>
            <View style={s.authRow2}><Logo size={54}/><View><Text style={s.authText}>Care Associate</Text><Text style={s.authText2}>Hospital assistance, made simple</Text></View></View>
            <Text style={s.authText3}>A little help makes hospital visits easier.</Text>
            <Text style={s.authText4}>Sign in to manage bookings, stay updated and connect with trusted non-medical hospital assistance.</Text>
            <View style={s.authView}>{['Book and manage hospital assistance','Follow visit progress and updates','Keep important documents in one place'].map(item=><View key={item} style={s.authRow3}><View style={s.authBox2}><Text style={s.authText5}>✓</Text></View><Text style={s.authText6}>{item}</Text></View>)}</View>
          </View>
          <View style={s.authView2}><Text style={s.authText7}>Need help? Call +91 89220 96699</Text><Text style={s.authText7}>For medical emergencies in India, call 112.</Text></View>
        </View>
        <View style={[s.authBox3, webLayout ? s.authOnView2 : s.authOffView2]}> 
          {!!reason&&<View style={s.authBox4}><Text style={s.authText8}>{reason}</Text></View>}
          <Text style={s.authText9}>{mode==='login'?'WELCOME BACK':mode==='reset'?'RESET PASSWORD':'GET STARTED'}</Text>
          <Text style={s.authText10}>{mode==='login'?'Sign in to your account':mode==='reset'?'Create a new password':'Create your account'}</Text>
          <Text style={s.authText11}>{mode==='login'?'Choose your account type. Sign in with password or with an email verification code.':mode==='reset'?'We will email a verification code so you can set a new password.':'Choose how you will use Care Associate and enter your details below.'}</Text>
          <>
            {mode!=='reset'&&<>
              <Text style={s.authText12}>I AM USING CARE ASSOCIATE AS</Text>
              <View style={[s.chips,s.authView3]}>
                <Chip label="Patient" on={f.role==='patient'} onPress={()=>setF({...f,role:'patient'})}/>
                <Chip label="Care Associate" on={isAssoc} onPress={()=>setF({...f,role:'helper'})}/>
              </View>
              {mode==='register'&&(
                <View style={{marginTop:10}}>
                  <Text style={s.authText12}>EMAIL VERIFICATION</Text>
                  <Text style={[s.muted,{marginBottom:8}]}>A verification code will be sent to your email address.</Text>
                </View>
              )}
              {mode==='login'&&(
                <Text style={[s.muted,{marginTop:6}]}>
                  {isAssoc
                    ? 'Care Associate login opens Jobs, My jobs, Profile and associate tools only.'
                    : 'Patient login opens Book, My bookings and patient tools only.'}
                </Text>
              )}
            </>}
            {mode==='login'&&<>
              <View style={[s.chips,s.authView3,{marginBottom:8}]}>
                <Chip label="Email code" on={loginViaOtp} onPress={()=>{setLoginViaOtp(true);setOtpSent(false);setOtp('');}}/>
                <Chip label="Password" on={!loginViaOtp} onPress={()=>{setLoginViaOtp(false);setOtpSent(false);setOtp('');}}/>
              </View>
              {loginViaOtp ? (
                <>
                  <Text style={s.authText13}>EMAIL ADDRESS</Text>
                  <Input placeholder="you@example.com" keyboardType="email-address" autoCapitalize="none" autoCorrect={false} value={f.email||f.loginId} onChangeText={(v)=>{set('email')(v);set('loginId')(v);}} editable={!otpSent}/>
                  {otpSent && <><Text style={s.authText14}>EMAIL VERIFICATION CODE</Text><Input placeholder="Enter 6-digit code" keyboardType="number-pad" maxLength={6} value={otp} onChangeText={setOtp}/></>}
                  <Text style={[s.muted,{marginTop:6}]}>We will send a one-time code to your registered email. No password needed.</Text>
                </>
              ) : (
                <>
                  <Text style={s.authText13}>EMAIL OR MOBILE NUMBER</Text>
                  <Input placeholder="you@example.com or mobile number" autoCapitalize="none" autoCorrect={false} value={f.loginId} onChangeText={set('loginId')}/>
                  <Text style={s.authText13}>PASSWORD</Text>
                  <Input placeholder="Your password" secureTextEntry={!showPassword} autoCapitalize="none" autoCorrect={false} value={f.password} onChangeText={set('password')}/>
                  <Btn kind="alt" small title={showPassword?'Hide password':'Show password'} onPress={()=>setShowPassword(v=>!v)}/>
                </>
              )}
            </>}
            {mode==='register'&&<>
              <Input placeholder="Full name" value={f.name} onChangeText={set('name')}/>
              <Input placeholder="Mobile number" keyboardType="phone-pad" value={f.phone} onChangeText={set('phone')}/>
              <Input placeholder="City" value={f.city} onChangeText={set('city')}/>
              <Input placeholder="Referral code (optional)" autoCapitalize="characters" value={f.referralCode} onChangeText={set('referralCode')}/>
              <Text style={s.authText13}>EMAIL ADDRESS</Text>
              <Input placeholder="you@example.com" keyboardType="email-address" autoCapitalize="none" autoCorrect={false} value={f.email} onChangeText={set('email')} editable={!otpSent}/>
              <Text style={s.authText13}>PASSWORD</Text>
              <Input placeholder="Create a password (8+ characters)" secureTextEntry={!showPassword} autoCapitalize="none" autoCorrect={false} value={f.password} onChangeText={set('password')}/>
              <Input placeholder="Confirm password" secureTextEntry={!showPassword} autoCapitalize="none" autoCorrect={false} value={f.confirmPassword} onChangeText={set('confirmPassword')}/>
              <Btn kind="alt" small title={showPassword?'Hide password':'Show password'} onPress={()=>setShowPassword(v=>!v)}/>
              {otpSent&&<><Text style={s.authText14}>EMAIL VERIFICATION CODE</Text><Input placeholder="Enter 6-digit code" keyboardType="number-pad" maxLength={6} value={otp} onChangeText={setOtp}/></>}
              {isAssoc&&<>
                <Text style={s.sec}>Hospitals you cover</Text><Text style={s.muted}>Add every hospital where you can provide assistance. Patients will see hospitals covered by verified Care Associates in the selected city.</Text>
                {hospitalCoverage.map((item,index)=><View key={index} style={s.authBox5}><Text style={s.authText15}>Hospital {index+1}</Text><Input placeholder="Hospital name" value={item.hospital} onChangeText={value=>setHospitalCoverage(old=>old.map((h,i)=>i===index?{...h,hospital:value}:h))}/><Input placeholder="City" value={item.city} onChangeText={value=>setHospitalCoverage(old=>old.map((h,i)=>i===index?{...h,city:value}:h))}/>{hospitalCoverage.length>1&&<Btn kind="alt" title="Remove hospital" onPress={()=>setHospitalCoverage(old=>old.filter((_,i)=>i!==index))}/>}</View>)}
                <Btn kind="alt" title="+ Add another hospital" onPress={()=>setHospitalCoverage(old=>[...old,{hospital:'',city:''}])}/>
                <Text style={s.sec}>Payment details</Text><Input placeholder="UPI ID (for example name@bank)" autoCapitalize="none" autoCorrect={false} value={f.upiId} onChangeText={set('upiId')}/>
                <Text style={s.sec}>Identity verification</Text><Text style={s.muted}>Upload at least one: masked Aadhaar (only the last 4 digits visible) or PAN card. Your photo is optional.</Text>{photo&&<Image source={{uri:photo.uri}} style={s.preview} resizeMode="contain"/>}<Btn kind={photo?'alt':'primary'} title={photo?'Change Aadhaar':'Upload masked Aadhaar'} onPress={()=>choose(setPhoto)}/><Btn kind={pan?'alt':'primary'} title={pan?'Change PAN card':'Upload PAN card'} onPress={()=>choose(setPan)}/><Btn kind="alt" title={selfie?'Change your photo':'Upload your photo'} onPress={()=>choose(setSelfie)}/>
              </>}
            </>}
            {mode==='reset'&&<>
              <Text style={s.authText13}>EMAIL ADDRESS</Text>
              <Input placeholder="you@example.com" keyboardType="email-address" autoCapitalize="none" autoCorrect={false} value={f.email} onChangeText={set('email')} editable={!otpSent}/>
              {otpSent&&!resetVerified&&<><Text style={s.authText14}>EMAIL VERIFICATION CODE</Text><Input placeholder="Enter 6-digit code" keyboardType="number-pad" maxLength={6} value={otp} onChangeText={setOtp}/></>}
              {resetVerified&&<>
                <Text style={s.authText13}>NEW PASSWORD</Text>
                <Input placeholder="New password (8+ characters)" secureTextEntry={!showPassword} autoCapitalize="none" autoCorrect={false} value={f.password} onChangeText={set('password')}/>
                <Input placeholder="Confirm new password" secureTextEntry={!showPassword} autoCapitalize="none" autoCorrect={false} value={f.confirmPassword} onChangeText={set('confirmPassword')}/>
                <Btn kind="alt" small title={showPassword?'Hide password':'Show password'} onPress={()=>setShowPassword(v=>!v)}/>
              </>}
            </>}
          </>
          <View style={s.authView4}>
            <Btn title={busy?'Please wait...':mode==='login'?(loginViaOtp?(otpSent?'Verify & sign in':('Send email code')):'Sign in'):mode==='reset'?(resetVerified?'Update password':otpSent?'Verify email code':'Send password reset code'):(otpSent?'Verify & create account':('Send verification code'))} disabled={busy} onPress={submit}/>
            {mode==='login'&&<Btn kind="alt" title="Forgot password?" onPress={()=>switchMode('reset')}/>}
            <Btn kind="alt" title={otpSent&&mode!=='login'?'Use a different email':mode==='login'?'New here? Create an account':mode==='reset'?'Back to sign in':'Already registered? Sign in'} onPress={otpSent&&mode!=='login'?()=>{setOtpSent(false);setOtp('');setResetVerified(false);setResetToken('');}:()=>switchMode(mode==='login'?'register':'login')}/>
          </View>
          <View style={s.authView5}><TouchableOpacity accessibilityRole="button" onPress={onClose} style={s.authTouchView}><Text style={s.authText16}>← Continue browsing as guest</Text></TouchableOpacity><Text style={s.authText17}>Keep your account details secure. Care Associate provides non-medical assistance only.</Text></View>
        </View>
      </View>
    </ScrollView>
  );
}
// ---------- Help tab ----------
function Help() {
  return (
    <View>
      <SupportCard title="Need help? Call us" />
      <View style={s.card}>
        <Text style={s.h2}>How it works</Text>
        <Text style={s.muted}>1. Choose the service, hospital, day and time.</Text>
        <Text style={s.muted}>2. See the price and available Care Associates. No login needed so far.</Text>
        <Text style={s.muted}>3. Log in only when you confirm the booking.</Text>
      </View>
    </View>
  );
}



function DocumentVault({ notify }) {
  const [items,setItems]=useState([]);
  const [title,setTitle]=useState('');
  const [expiryDate,setExpiryDate]=useState('');
  const [category,setCategory]=useState('medical_report');
  const [selected,setSelected]=useState(null);
  const [busy,setBusy]=useState(false);
  const [hasPaidBooking,setHasPaidBooking]=useState(null);
  const load=()=>api('/documents').then(d=>{setItems(d.items||[]);syncDocumentExpiryReminders(d.items||[]);}).catch(e=>notify(e.message,true));
  useEffect(()=>{
    load();
    api('/bookings/mine').then((list)=>{
      const arr = Array.isArray(list) ? list : (list && list.items) || [];
      setHasPaidBooking(arr.some((b)=>b.paymentStatus==='paid' || ['accepted','on_the_way','ongoing','completed'].includes(b.status)));
    }).catch(()=>setHasPaidBooking(true));
  },[]);
  const upload=async()=>{
    if(!title.trim())return notify('Enter a document title',true);
    try{
      const photo=await pickPhoto();if(!photo)return;
      setBusy(true);
      await api('/documents','POST',{title:title.trim(),category,image:photo.base64,expiryDate:expiryDate||undefined});
      setTitle('');setExpiryDate('');await load();notify('Document saved privately');
    }catch(e){notify(e.message,true);}finally{setBusy(false);}
  };
  const remove=async id=>{
    Alert.alert('Delete document?','This permanently removes your private document.',[
      {text:'Cancel',style:'cancel'},
      {text:'Delete',style:'destructive',onPress:async()=>{try{await api('/documents/'+id,'DELETE');setSelected(null);load();notify('Document deleted');}catch(e){notify(e.message,true);}}}
    ]);
  };
  if (hasPaidBooking === false) {
    return <View style={s.card}><Text style={s.h2}>Private document vault</Text><Text style={s.muted}>Available after your first successful booking. Book hospital help once to unlock document storage.</Text></View>;
  }
  return <View>
    <View style={[s.card,s.documentVaultBox]}><Text style={s.h2}>Private document vault</Text><Text style={s.muted}>Upload JPG or PNG files up to 5 MB.</Text></View>
    <View style={s.card}><Text style={s.h3}>Add a document</Text><Input placeholder="Document title" value={title} onChangeText={setTitle}/><Input placeholder="Expiry date (YYYY-MM-DD, optional)" value={expiryDate} onChangeText={setExpiryDate}/>
      <View style={s.documentVaultRow}>{['medical_report','prescription','insurance','identity','certificate','other'].map(v=><Btn key={v} small kind={category===v?'primary':'alt'} title={v.replace('_',' ')} onPress={()=>setCategory(v)}/>)}</View>
      <Btn title={busy?'Uploading…':'Choose photo and upload'} disabled={busy} onPress={upload}/>
    </View>
    <Text style={s.h3}>Saved documents ({items.length})</Text>
    {items.map(d=><TouchableOpacity key={d.id} style={s.card} onPress={()=>setSelected(d)}><Text style={s.supportCardText}>{d.title}</Text><Text style={s.muted}>{d.category.replace('_',' ')} • {(d.sizeBytes/1024).toFixed(0)} KB • {fmt(d.createdAt)}{d.expiryAt?' • Expires '+new Date(d.expiryAt).toLocaleDateString():''}</Text>{d.reviewStatus!=='not_required'&&<Text style={s.muted}>Review: {d.reviewStatus}{d.reviewNote?' • '+d.reviewNote:''}</Text>}<Text style={s.documentVaultText}>View private image ›</Text><Btn small kind="danger" title="Delete" onPress={()=>remove(d.id)}/></TouchableOpacity>)}
    {!items.length&&<Text style={s.muted}>No documents uploaded yet.</Text>}
    {selected&&<View style={s.card}><Btn kind="alt" title="Close preview" onPress={()=>setSelected(null)}/><Text style={s.h3}>{selected.title}</Text><Image source={{uri:API_URL+'/api/documents/'+selected.id+'/file',headers:{Authorization:'Bearer '+TOKEN}}} resizeMode="contain" style={s.documentVaultImageView}/></View>}
  </View>;
}

function SupportCentre({ notify }) {
  const [items,setItems]=useState([]);
  const [selected,setSelected]=useState(null);
  const [form,setForm]=useState({subject:'',category:'booking',message:''});
  const [reply,setReply]=useState('');
  const [busy,setBusy]=useState(false);
  const load=()=>api('/support/tickets').then(data=>setItems(data.items||[])).catch(e=>notify(e.message,true));
  useEffect(()=>{load();},[]);
  const create=async()=>{
    if(!form.subject.trim()||!form.message.trim())return notify('Enter a subject and message',true);
    try{setBusy(true);const data=await api('/support/tickets','POST',form);setForm({subject:'',category:'booking',message:''});await load();setSelected(data.ticket);notify('Support ticket created');}
    catch(e){notify(e.message,true);}finally{setBusy(false);}
  };
  const send=async()=>{
    if(!reply.trim()||!selected)return;
    try{setBusy(true);const data=await api('/support/tickets/'+selected._id+'/messages','POST',{message:reply});setSelected(data.ticket);setReply('');await load();}
    catch(e){notify(e.message,true);}finally{setBusy(false);}
  };
  if(selected)return <View>
    <Btn kind="alt" small title="‹ All support tickets" onPress={()=>setSelected(null)}/>
    <View style={s.card}><Text style={s.h2}>{selected.subject}</Text><Text style={s.muted}>Ticket #{String(selected._id).slice(-8)} • {selected.status.replace('_',' ')}</Text>
      {(selected.messages||[]).map(m=><View key={m._id} style={s.supportCentreView}><Text style={s.supportCardText}>{m.senderRole==='admin'?'Care Associate Support':m.senderRole==='helper'?'You • Care Associate':'You'}</Text><Text>{m.body}</Text><Text style={s.muted}>{fmt(m.createdAt)}</Text></View>)}
      {['resolved','closed'].includes(selected.status)?<Text style={s.muted}>This ticket is closed. Create a new ticket if you need more help.</Text>:<><Input placeholder="Write a reply" value={reply} onChangeText={setReply}/><Btn title={busy?'Sending…':'Send reply'} disabled={busy} onPress={send}/></>}
    </View>
  </View>;
  return <View>
    <View style={[s.card,s.documentVaultBox]}><Text style={s.h2}>Support centre</Text><Text style={s.muted}>Send a message to our support team. Never share passwords or OTPs.</Text></View>
    <View style={s.card}><Text style={s.h3}>Create a ticket</Text>
      <Input placeholder="Subject" value={form.subject} onChangeText={v=>setForm({...form,subject:v})}/>
      <View style={s.documentVaultRow}>{['booking','payment','account','associate','safety','other'].map(v=><Btn key={v} small kind={form.category===v?'primary':'alt'} title={v} onPress={()=>setForm({...form,category:v})}/>)}</View>
      <Input placeholder="Describe the issue" value={form.message} onChangeText={v=>setForm({...form,message:v})} multiline/>
      <Btn title={busy?'Submitting…':'Submit support ticket'} disabled={busy} onPress={create}/>
    </View>
    <Text style={s.h2}>Your tickets</Text>
    {items.map(item=><TouchableOpacity key={item._id} style={s.card} onPress={()=>setSelected(item)}><Text style={s.supportCardText}>{item.subject}</Text><Text style={s.muted}>{item.category} • {item.status.replace('_',' ')} • {fmt(item.updatedAt)}</Text><Text style={s.muted}>{item.messages?.length||0} messages • Tap to open</Text></TouchableOpacity>)}
    {!items.length&&<Text style={s.muted}>No support tickets yet.</Text>}
  </View>;
}

function LoginPrompt({ onLogin, onRegister }) {
  return (
    <View style={s.card}>
      <Text style={s.h2}>Log in to see your bookings</Text>
      <Text style={s.muted}>Browsing is free. You only need an account to book and track your bookings.</Text>
      <Btn title="Log in" onPress={onLogin} />
      <Btn kind="light" title="Create account" onPress={onRegister} />
    </View>
  );
}

// ---------- Patient: new booking ----------
function LiveWatch() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);
  const hour = now.getHours() % 12;
  const minute = now.getMinutes();
  const second = now.getSeconds();
  return (
    <View style={s.liveWatchBox}>
      <Svg width={92} height={108} viewBox="0 0 120 140">
        <Rect x="43" y="2" width="34" height="35" rx="12" fill={C.pSoft} />
        <Rect x="43" y="103" width="34" height="35" rx="12" fill={C.pSoft} />
        <Rect x="25" y="23" width="70" height="94" rx="23" fill={C.pDark} />
        <Path d="M60 30 A34 34 0 1 1 59.9 30" fill={C.card} stroke={C.line} strokeWidth="2" />
        <Path d="M60 34 A30 30 0 1 1 59.9 34" fill="none" stroke={C.line} strokeWidth="1" />
        <Path d="M60 36 L60 43" stroke={C.mute} strokeWidth="2" strokeLinecap="round" />
        <Path d="M60 84 L60 91" stroke={C.mute} strokeWidth="2" strokeLinecap="round" />
        <Path d="M36 63 L43 63" stroke={C.mute} strokeWidth="2" strokeLinecap="round" />
        <Path d="M77 63 L84 63" stroke={C.mute} strokeWidth="2" strokeLinecap="round" />
        <Path d="M60 63 L60 46" stroke={C.p} strokeWidth="3.5" strokeLinecap="round" transform={`rotate(${hour * 30 + minute * 0.5} 60 63)`} />
        <Path d="M60 63 L60 39" stroke={C.pDark} strokeWidth="2.2" strokeLinecap="round" transform={`rotate(${minute * 6 + second * 0.1} 60 63)`} />
        <Path d="M60 69 L60 38" stroke={C.sale} strokeWidth="1.2" strokeLinecap="round" transform={`rotate(${second * 6} 60 63)`} />
        <Path d="M57 63 A3 3 0 1 0 63 63 A3 3 0 1 0 57 63" fill={C.p} />
      </Svg>
      <Text style={s.liveWatchText}>{now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}</Text>
      <Text style={s.liveWatchText2}>LIVE LOCAL TIME</Text>
    </View>
  );
}

function NewBooking({ user, notify, done, requireLogin, resume, repeatBooking, onOpenService, selectedService, onOpenEmergency }) {
  const [f, setF] = useState({ service: 'queue', hospital: '', city: (user && user.city) || '', details: '' });
  const [hospitalOptions, setHospitalOptions] = useState([]);
  const [hospitalListOpen, setHospitalListOpen] = useState(false);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('10:00');
  // Smart defaults: last hospital/city + next morning 09:00
  useEffect(() => {
    let live = true;
    (async () => {
      try {
        const raw = await AsyncStorage.getItem('ca_last_booking_place');
        const saved = raw ? JSON.parse(raw) : null;
        const city = (saved && saved.city) || (user && user.city) || '';
        const hospital = (saved && saved.hospital) || '';
        if (!live) return;
        setF((old) => ({
          ...old,
          city: old.city || city || '',
          hospital: old.hospital || hospital || '',
        }));
        // Prefer next morning 09:00 if booking later today feels tight
        const now = new Date();
        if (now.getHours() >= 18) {
          const tmr = new Date(now.getTime() + 24 * 60 * 60 * 1000);
          setDate(ymd(tmr));
          setTime('10:00');
        } else if (!date) {
          setDate(ymd(now));
          setTime('09:00');
        }
      } catch (e) { /* ignore */ }
    })();
    return () => { live = false; };
  }, [user && user.id]);
  const [hours, setHours] = useState(8);
  const [bookingType, setBookingType] = useState('hourly');
  // Queue shifts are 8 hours minimum and can be extended up to 12 (same as the website calculator).
  const queueHours = Math.min(12, Math.max(8, hours));
  const [pickupDrop, setPickupDrop] = useState(false);
  const [useReferralReward,setUseReferralReward]=useState(false);
  const [referralRewardBalance,setReferralRewardBalance]=useState(0);
  const [price, setPrice] = useState(null);
  const [free, setFree] = useState([]);
  const [pick, setPick] = useState('any');
  const [patientExperience, setPatientExperience] = useState(null);
  const [familyProfileId, setFamilyProfileId] = useState('');
  const [familyConsent,setFamilyConsent]=useState(false);
  const [payBusy, setPayBusy] = useState(false);
  const [lastPayError, setLastPayError] = useState('');
  const [paySuccess, setPaySuccess] = useState(null); // { hospital, city, startTime, amount, service }
  const [payMethod, setPayMethod] = useState('UPI'); // remembered preferred checkout hint
  const set = (k) => (v) => setF({ ...f, [k]: v });
  useEffect(() => {
    AsyncStorage.getItem('ca_pref_pay_method').then((v) => { if (v) setPayMethod(v); }).catch(() => {});
  }, []);
  const choosePayMethod = (m) => {
    setPayMethod(m);
    AsyncStorage.setItem('ca_pref_pay_method', m).catch(() => {});
  };
  useEffect(() => { if (selectedService) { setF(old => ({ ...old, service: selectedService })); setBookingType(selectedService === 'token' ? 'token' : 'hourly'); if (selectedService === 'token' || selectedService === 'queue') setPickupDrop(false); if (selectedService === 'queue') { setTime('10:00'); setHours(8); } } }, [selectedService]);
  useEffect(() => { if (user?.role === 'patient') { api('/patient/experience').then(setPatientExperience).catch(() => {}); api('/referrals/mine').then(r=>setReferralRewardBalance(Number(r.referralRewardBalance||0))).catch(()=>setReferralRewardBalance(0)); } else { setPatientExperience(null); } }, [user?.id]);
  useEffect(() => { if (repeatBooking) { const service=repeatBooking.service || 'queue'; setF(old => ({ ...old, service, hospital: repeatBooking.hospital || '', city: repeatBooking.city || user?.city || '', details: repeatBooking.details || '' })); setBookingType(service==='token'?'token':'hourly'); setPickupDrop(!!repeatBooking.pickupDrop && service!=='token' && service!=='queue'); if(service==='queue'){setTime('10:00');setHours(8);} setDate(''); setPick('any'); } }, [repeatBooking?._id]);

  const range = () => {
    const [y, mo, d] = date.split('-').map(Number);
    const [hh, mm] = time.split(':').map(Number);
    const start = new Date(y, mo - 1, d, hh, mm);
    const duration = bookingType === 'token' ? 1 : f.service === 'queue' ? queueHours : hours;
    return { startTime: start.toISOString(), endTime: new Date(start.getTime() + duration * 3600000).toISOString() };
  };

  const [cityAvailNote, setCityAvailNote] = useState('');
  useEffect(()=>{let live=true;if(!f.city.trim()){setHospitalOptions([]);setCityAvailNote('');return ()=>{live=false;};}api('/hospitals?city='+encodeURIComponent(f.city.trim())).then(r=>{if(live)setHospitalOptions(r.items||[]);}).catch(()=>{if(live)setHospitalOptions([]);});
    // Early availability: associates free in this city (next 24h window)
    const start = new Date(); start.setMinutes(0,0,0);
    const end = new Date(start.getTime() + 24*3600000);
    const q = 'startTime='+encodeURIComponent(start.toISOString())+'&endTime='+encodeURIComponent(end.toISOString())+'&city='+encodeURIComponent(f.city.trim());
    api('/availability?'+q).then((a)=>{
      if(!live) return;
      const n = Array.isArray(a) ? a.length : (a && a.length) || 0;
      setCityAvailNote(n > 0 ? (n + ' associate' + (n>1?'s':'') + ' available in ' + f.city.trim() + ' (next 24h)') : ('No associates free in ' + f.city.trim() + ' right now — you can still request and wait for acceptance'));
    }).catch(()=>{ if(live) setCityAvailNote(''); });
    return()=>{live=false;};},[f.city]);

  useEffect(() => {
    if (!date || !validTime(time) || !f.city.trim()) { setPrice(null); setFree([]); return undefined; }
    let live = true;
    const t = setTimeout(() => {
      const r = range();
      const q = `startTime=${encodeURIComponent(r.startTime)}&endTime=${encodeURIComponent(r.endTime)}&city=${encodeURIComponent(f.city.trim())}&hospital=${encodeURIComponent(f.hospital.trim())}`;
      Promise.all([api('/price', 'POST', { ...r, service: f.service, bookingType, pickupDrop }), api('/availability?' + q)])
        .then(([p, a]) => { if (live) { setPrice(p); setFree(a); setPick('any'); } })
        .catch((e) => { if (live) { setPrice(null); setFree([]); notify(e.message, true); } });
    }, 400);
    return () => { live = false; clearTimeout(t); };
  }, [date, time, hours, bookingType, pickupDrop, f.service, f.city, f.hospital]);

  const bookingRequestRef = useRef({ fingerprint: '', key: '' });
  const book = async () => {
    if (!user) return requireLogin('Please log in or create an account to confirm your booking. Your details are saved, you will not have to fill them again.');
    if (user.role !== 'patient') return notify('Please use a patient account to book', true);
    if (payBusy) return;
    try {
      setPayBusy(true);
      setLastPayError('');
      const bookingPayload = {
        ...f, bookingType, pickupDrop, useReferralReward: bookingType==='hourly' && useReferralReward, ...range(), helperId: pick === 'any' ? undefined : pick, familyProfileId: familyProfileId || undefined, familyConsent,
      };
      const fingerprint = JSON.stringify(bookingPayload);
      if (bookingRequestRef.current.fingerprint !== fingerprint || !bookingRequestRef.current.key) {
        bookingRequestRef.current = { fingerprint, key: 'bk_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 14) };
      }
      const order = await api('/bookings/create-payment', 'POST', { ...bookingPayload, idempotencyKey: bookingRequestRef.current.key });
      if (order && order.alreadyStarted) {
        notify(order.message || 'Payment already started for this booking. Complete or retry the same order.');
      }
      CFPaymentGatewayService.setCallback({
        onVerify: async (orderID) => {
          try {
            const result = await api('/payments/verify', 'POST', { orderId: orderID });
            if (result.paymentStatus === 'paid') {
              try { await AsyncStorage.setItem('ca_last_booking_place', JSON.stringify({ hospital: f.hospital, city: f.city })); } catch (e) {}
              try { await AsyncStorage.setItem('ca_preferred_pay', 'upi'); } catch (e) {}
              const amount = Number(order.amount || (price && price.totalWithAddons) || 0);
              setPaySuccess({
                hospital: f.hospital,
                city: f.city,
                startTime: range().startTime,
                amount,
                service: f.service,
                orderId: orderID,
              });
              bookingRequestRef.current = { fingerprint: '', key: '' };
              notify('Payment successful. Booking confirmed.');
            } else {
              setLastPayError('Payment is not confirmed yet. You can retry the same order.');
              notify('Payment is not confirmed yet. Please check My bookings or retry.', true);
            }
          } catch (e) {
            setLastPayError(e.message || 'Payment confirmation pending. Retry the same order.');
            notify(e.message || 'Payment confirmation is pending. Check My bookings.', true);
          } finally {
            setPayBusy(false);
            CFPaymentGatewayService.removeCallback();
          }
        },
        onError: (error) => {
          setLastPayError('Payment was not completed. Retry the same order without re-entering the form.');
          notify('Payment was not completed. Your booking is still unpaid. Please try again.', true);
          setPayBusy(false);
          CFPaymentGatewayService.removeCallback();
        },
      });
      const environment = order.environment === 'PRODUCTION' ? CFEnvironment.PRODUCTION : CFEnvironment.SANDBOX;
      const session = new CFSession(order.paymentSessionId, order.orderId, environment);
      CFPaymentGatewayService.doWebPayment(session);
    } catch (e) {
      setPayBusy(false);
      CFPaymentGatewayService.removeCallback();
      const msg = e.message || 'Could not start Cashfree checkout';
      setLastPayError(msg);
      notify(msg, true);
    }
  };

  if (paySuccess) {
    return (
      <View>
        <View style={[s.card, { borderColor: C.p, borderWidth: 1.5 }]}>
          <Text style={s.h2}>Booking confirmed</Text>
          <Text style={s.muted}>Payment successful. Your Care Associate will be assigned soon.</Text>
          <Text style={s.supportCardText}>{svcOf(paySuccess.service).label}</Text>
          <Text>{paySuccess.hospital}, {paySuccess.city}</Text>
          <Text style={s.muted}>When: {fmt(paySuccess.startTime)}</Text>
          {!!paySuccess.amount && <Text style={s.price}>Amount paid: ₹{paySuccess.amount}</Text>}
          <Text style={s.muted}>Status: Waiting for associate</Text>
        </View>
        <View style={s.card}>
          <Text style={s.h3}>Next steps</Text>
          <Text style={s.muted}>• Watch My bookings for associate assignment and ETA</Text>
          <Text style={s.muted}>• Keep your phone free for coordination calls</Text>
          <SupportCard title="Need help right away?" />
        </View>
        <Btn title="Go to My bookings" onPress={() => { setPaySuccess(null); done(); }} />
        <Btn kind="alt" title="Book another service" onPress={() => setPaySuccess(null)} />
      </View>
    );
  }


  // after a guest logs in, finish the booking they started
  useEffect(() => { if (resume) book(); }, [resume]);

  const [lastBooking, setLastBooking] = useState(null);
  useEffect(() => {
    let live = true;
    setLastBooking(null);
    if (user?.role === 'patient') api('/bookings/mine').then(rows => {
      const paid = rows.filter(b => b.paymentStatus === 'paid').sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
      if (live) setLastBooking(paid[0] || null);
    }).catch(() => {});
    return () => { live = false; };
  }, [user?.phone, user?.email]);

  const bookAgain = () => {
    setF(old => ({ ...old, service: lastBooking.service || 'queue', hospital: lastBooking.hospital || '', city: lastBooking.city || old.city, details: lastBooking.details || '' }));
    setDate(''); setPick('any');
    notify('Details filled in. Choose a new date and time.');
  };

  return (
    <View>
      <View style={[s.card,s.newBookingBox]}>
       <Text style={s.newBookingText}>Care that stays with you.</Text>
       <Text style={s.newBookingText2}>Hospital assistance, made simple.</Text>
     </View>

      <View style={[s.card, { borderColor: C.p, borderWidth: 1 }]}>
        <Text style={s.h2}>What do you need?</Text>
        <Text style={s.muted}>You can request urgent help without signing up.</Text>
        <View style={{ height: 10 }} />
        <Btn kind="danger" title="Ambulance / urgent" onPress={() => onOpenEmergency ? onOpenEmergency() : notify('Open the Emergency tab from the menu', true)} />
        <View style={{ height: 6 }} />
        <Btn kind="alt" title="Call 112 now" onPress={() => Linking.openURL('tel:112').catch(() => notify('Call 112 from your phone', true))} />
        <DisclaimerLine />
      </View>

      {!!lastBooking && <View style={s.card}>
        <Text style={s.h2}>Book again</Text>
        <Text style={s.muted}>{svcOf(lastBooking.service).label} at {lastBooking.hospital}, {lastBooking.city}</Text>
        <Btn kind="light" title="Use these details" onPress={bookAgain} />
      </View>}

      <Text style={s.sec}>1. Book hospital help — what do you need?</Text>
      <View style={s.svcGrid}>
        {SERVICES.map((sv) => (
          <TouchableOpacity key={sv.id} style={[s.svc, f.service === sv.id && s.svcOn]} onPress={() => { setF({ ...f, service: sv.id }); setBookingType(sv.id === 'token' ? 'token' : 'hourly'); if (sv.id === 'token') setPickupDrop(false); if (onOpenService) onOpenService(sv.id); }}>
            <MenuIcon id={sv.id} size={22} /><Text style={s.serviceLabel}>{sv.label}</Text><Text style={s.muted}>{priceTag(sv.id)}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <Text style={s.muted}>{priceLine(f.service)}</Text>
      {!!SERVICE_DETAILS[f.service]?.when && <Text style={s.muted}>{SERVICE_DETAILS[f.service].when}</Text>}
      <View style={s.card}>
        <Text style={s.h2}>Price list</Text>
        {[['Token booking', '₹500 flat'], ['Queue assistance (8-hour shift)', '₹1,500'], ['Queue extra hour', '₹250'], ['Other services, first hour', '₹500'], ['Other services, extra hour', '₹250'], ['Pickup & drop, 10 AM–7 PM', '₹2,500'], ['Pickup & drop, 8 PM–10 AM', '₹3,500']].map(([name, amount]) => (
          <View key={name} style={s.rowBetween}><Text style={[s.muted, { flex: 1 }]}>{name}</Text><Text style={s.muted}>{amount}</Text></View>
        ))}
      </View>

      <Text style={s.sec}>2. Which hospital?</Text>
      <Input placeholder="Type to search or enter hospital name" value={f.hospital} onChangeText={value => { set('hospital')(value); setHospitalListOpen(!!value.trim()); }} />
      {!!hospitalOptions.length && <View style={s.newBookingView}>
        <TouchableOpacity onPress={()=>setHospitalListOpen(open=>!open)} style={[s.card,s.newBookingTouchRow]}>
          <Text style={s.newBookingText3}>Choose a covered hospital ({hospitalOptions.length})</Text><Text style={s.newBookingText4}>{hospitalListOpen?'⌃':'⌄'}</Text>
        </TouchableOpacity>
        {hospitalListOpen && <View style={s.chips}>{hospitalOptions.filter(h => {
          const q = f.hospital.trim().toLowerCase();
          return !q || hospitalOptions.some(x => x.name.toLowerCase() === q) || h.name.toLowerCase().includes(q);
        }).map(h => <Chip key={h.name} label={h.name} on={f.hospital.toLowerCase()===h.name.toLowerCase()} onPress={()=>{setF(old=>({...old,hospital:h.name,city:h.city}));setHospitalListOpen(false);}}/>)}</View>}
      </View>}
      {!!patientExperience?.savedHospitals?.length && <View style={s.chips}>{patientExperience.savedHospitals.map(h => <Chip key={h._id} label={h.name} on={f.hospital === h.name && f.city === h.city} onPress={() => setF(old => ({ ...old, hospital: h.name, city: h.city }))} />)}</View>}
      <Input placeholder="Address / City" value={f.city} onChangeText={set('city')} />
      {!!cityAvailNote && <Text style={[s.muted, { marginBottom: 8 }]}>{cityAvailNote}</Text>}
      {!!price && (
        <View style={{ backgroundColor: '#E6F0FB', borderRadius: 10, padding: 10, marginBottom: 8 }}>
          <Text style={{ fontWeight: '700', color: C.p }}>Live estimate: ₹{Number(price.totalWithAddons ?? price.total ?? 0)}</Text>
          <Text style={s.muted}>Updates as you change hours / time. Final charge after visit if hours change with consent.</Text>
        </View>
      )}
      <Input placeholder="Anything we should know? (doctor, department, reports...)" multiline value={f.details} onChangeText={set('details')} />
      <View style={[s.card,s.newBookingView2]}><View style={s.rowBetween}><View style={s.newBookingView3}><Text style={s.newBookingText5}>Pickup & Drop service</Text><Text style={s.muted}>Travel expenses will be borne by you. We will provide a Care Associate to assist you with pickup and drop for your hospital visit. Fixed charge: ₹2,500 (10 AM–7 PM) or ₹3,500 (8 PM–10 AM), regardless of assistance duration. Travel expenses are yours.</Text></View><Switch disabled={f.service === 'queue'} value={pickupDrop} onValueChange={(on)=>{setPickupDrop(on);if(on){setBookingType('hourly');setHours((h)=>Math.max(1,h));}}} trackColor={{true:C.p}} /></View></View>
      <Text style={s.sec}>2. Booking for</Text>
      <View style={[s.card, s.newBookingView2]}>
        <View style={s.newBookingRow}>
          <TouchableOpacity onPress={() => { setFamilyProfileId(''); setFamilyConsent(false); }} style={[s.newBookingTouchRow2, !familyProfileId ? s.newBookingTouchOnBox : s.newBookingTouchOffBox]}>
            <MenuIcon id="profile" active={!familyProfileId} size={17} />
            <Text style={[s.newBookingText6, !familyProfileId ? s.newBookingOnText : s.newBookingOffText]}>Myself</Text>
          </TouchableOpacity>
          {(patientExperience?.familyProfiles || []).map(p => (
            <TouchableOpacity key={p._id} onPress={() => { setFamilyProfileId(p._id); setFamilyConsent(false); }} style={[s.newBookingTouchRow2, familyProfileId === p._id ? s.newBookingTouchOnBox : s.newBookingTouchOffBox]}>
              <MenuIcon id="family" active={familyProfileId === p._id} size={17} />
              <Text style={[s.newBookingText6, familyProfileId === p._id ? s.newBookingOnText : s.newBookingOffText]}>{p.name}</Text>
            </TouchableOpacity>
          ))}
        </View>
        <Text style={s.newBookingText7}>{familyProfileId ? 'This booking will be arranged for your selected family member.' : 'You are booking care for yourself.'}</Text>
        {!!familyProfileId && <View style={s.newBookingView4}>
          <Text style={s.muted}>Confirm that you are authorized by this family member or their legal representative to arrange this booking and share the necessary details.</Text>
          <View style={[s.rowBetween, s.authView4]}>
            <Text style={s.newBookingText8}>I have consent to book for this person</Text>
            <Switch value={familyConsent} onValueChange={setFamilyConsent} trackColor={{ true: C.p }} />
          </View>
        </View>}
      </View>

      <Text style={s.sec}>3. Which day? (you can book in advance)</Text>
      <View style={s.card}>
        <Text style={s.newBookingText5}>When</Text>
        <View style={s.chips}>
          <Chip label="Today" on={date === ymd(new Date())} onPress={() => setDate(ymd(new Date()))} />
          <Chip label="Tomorrow" on={date === ymd(new Date(Date.now() + 86400000))} onPress={() => setDate(ymd(new Date(Date.now() + 86400000)))} />
        </View>
        <Calendar value={date} onChange={setDate} />
      </View>
      {!!date && <Text style={s.newBookingText9}>{fmtDay(date)}</Text>}

      {f.service === 'queue' && <View style={s.card}><Text style={s.newBookingText5}>Queue assistance · ₹1,500 / 8 hours</Text><Text style={s.muted}>Choose a shift start: Morning 10 AM, Evening 6 PM or Night 2 AM. Every hour after the first 8 costs ₹250.</Text></View>}
       {f.service === 'token' && <View style={s.card}><Text style={s.newBookingText5}>Token booking • ₹500 fixed</Text><Text style={s.muted}>One booking for token collection. No hourly charge and no duration selection.</Text></View>}
      <Text style={s.sec}>4. Schedule your care</Text>
      <View style={[s.card, s.newBookingView2]}>
        <View style={s.authRow3}>
          <View style={s.authScrollView}>
            <Text style={s.newBookingText10}>Preferred start time</Text>
            {f.service === 'queue' ? <Text style={s.muted}>Select a shift start</Text> : <Input placeholder="HH:MM" value={time} onChangeText={setTime} keyboardType="numbers-and-punctuation" />}
            <Text style={s.newBookingText11}>{f.service === 'queue' ? 'Morning 10:00 · Evening 18:00 · Night 02:00' : '24-hour format'}</Text>
          </View>
          <LiveWatch />
        </View>
        {f.service !== 'queue' && !validTime(time) && <Text style={s.newBookingText12}>Enter time in HH:MM format, for example 09:30.</Text>}
        <Text style={s.newBookingText13}>Quick select</Text>
        <View style={s.chips}>{(f.service === 'queue' ? ['10:00', '18:00', '02:00'] : ['06:00', '09:00', '12:00', '15:00', '18:00', '21:00']).map((t) => <Chip key={t} label={f.service === 'queue' ? ({'10:00':'Morning · 10 AM','18:00':'Evening · 6 PM','02:00':'Night · 2 AM'}[t]) : t} on={time === t} onPress={() => setTime(t)} />)}</View>
        {bookingType === 'hourly' && f.service !== 'queue' && <><View style={s.newBookingBox2} />
        <View style={s.newBookingRow2}>
          <View>
            <Text style={s.newBookingText14}>Care duration</Text>
            <Text style={s.newBookingText15}>Select the required hours</Text>
          </View>
          <Text style={s.newBookingText16}>{hours} <Text style={s.newBookingText17}>hrs</Text></Text>
        </View>
        <View style={s.chips}>{[1, 2, 4, 8, 12, 24, 48].map((h) => <Chip key={h} label={h >= 24 ? `${h / 24} day${h > 24 ? 's' : ''}` : `${h} hours`} on={hours === h} onPress={() => setHours(h)} />)}</View></>}
        {f.service === 'queue' && <>
          <Text style={s.newBookingText14}>Shift duration</Text>
          <Text style={s.newBookingText15}>8 hours included, extra hours ₹250 each</Text>
          <View style={s.chips}>{[8, 9, 10, 11, 12].map((h) => <Chip key={h} label={`${h} hours`} on={queueHours === h} onPress={() => setHours(h)} />)}</View></>}
      </View>

      {!!date && <>
        <Text style={s.sec}>5. Choose your {ROLE_NAME}</Text>
        <View style={s.card}>
          {free.length > 0
            ? <Text style={s.newBookingText9}>{free.length} {ROLE_NAME}{free.length > 1 ? 's are' : ' is'} available</Text>
            : <Text style={s.muted}>No one is free at this time. Send a request and you will be confirmed as soon as a {ROLE_NAME} accepts it.</Text>}
          {free.length > 0 && <>
            <TouchableOpacity style={s.opt} onPress={() => setPick('any')}><View style={s.supportCardRow}><MenuIcon id="jobs" active={pick==='any'} size={18}/><Text>Any available</Text></View></TouchableOpacity>
            {free.map((a) => <TouchableOpacity key={a.id} style={s.opt} onPress={() => setPick(a.id)}><View style={s.supportCardRow}><MenuIcon id="profile" active={pick===a.id} size={18}/><Text style={s.authScrollView}>{a.name} • {a.ratingAverage ? a.ratingAverage.toFixed(1)+' rating' : 'New'}</Text></View></TouchableOpacity>)}
          </>}
        </View>
        {bookingType==='hourly' && referralRewardBalance>0 && <View style={s.card}>
          <TouchableOpacity style={s.opt} onPress={()=>setUseReferralReward(v=>!v)}>
            <View style={s.supportCardRow}><MenuIcon id="referrals" active={useReferralReward} size={18}/><Text>Use reward balance • ₹{referralRewardBalance} available</Text></View>
          </TouchableOpacity>
        </View>}
        <View style={s.card}>
          {!price ? <Text style={s.muted}>Calculating price…</Text> : bookingType === 'token' ? <Text style={s.muted}>Token booking • No duration • ₹500 fixed</Text> : <Text style={s.muted}>{f.service === 'queue' ? `${queueHours} hours · ₹1,500 for first 8 + ₹250 per extra hour` : `${price.totalHours} hours · first hour ₹500 + ₹250 per extra hour`}</Text>}
          <Text style={s.muted}>Need only a queue token? Choose a token booking. Need someone to stay with you? Book by the hour. Refunds for cancelled paid bookings go through support.</Text>
          {!!price && <Text style={s.price}>{pickupDrop ? 'Fixed pickup & drop price' : 'Base price'}: ₹{price.baseAmount ?? price.total}</Text>}
          {pickupDrop&&<Text style={s.muted}>Travel expenses are yours. The fixed charge depends on the selected start time.</Text>}
          {!!price&&<Text style={s.price}>Estimated total: ₹{Number(price.totalWithAddons ?? price.total ?? 0)}</Text>}
        </View>
        {!!date && !!f.hospital.trim() && (
          <View style={[s.card, { borderColor: C.p, borderWidth: 1 }]}>
            <Text style={s.h2}>Booking summary</Text>
            <Text style={s.muted}>Preferred checkout on this device: UPI (saved after first successful pay).</Text>
            <Text style={s.supportCardText}>{svcOf(f.service).label}{bookingType === 'token' ? ' • Flat ₹500 token booking' : ` • ${f.service === 'queue' ? queueHours : hours} hr`}</Text>
            <Text>{f.hospital}, {f.city}</Text>
            <Text style={s.muted}>{fmtDay(date)} • {time}</Text>
            {!!price && <Text style={s.price}>Amount: ₹{Number(price.totalWithAddons ?? price.total ?? 0)}</Text>}
            <Text style={s.muted}>Non-medical hospital assistance only. Not clinical care.</Text>
          </View>
        )}
        {!!lastPayError && (
          <View style={s.card}>
            <Text style={s.muted}>{lastPayError}</Text>
            <Btn title={payBusy ? 'Retrying…' : 'Retry same order'} disabled={payBusy || !f.hospital.trim()} onPress={book} />
            <Btn kind="alt" title="Call support" onPress={() => Linking.openURL('tel:' + SUPPORT_PHONES[0]).catch(() => notify('Call ' + SUPPORT_PHONES[0], true))} />
          </View>
        )}
        <View style={s.card}>
          <Text style={s.muted}>Preferred payment method (remembered on this device)</Text>
          <View style={s.chips}>
            {['UPI', 'Card', 'NetBanking'].map((m) => (
              <Chip key={m} label={m} on={payMethod === m} onPress={() => choosePayMethod(m)} />
            ))}
          </View>
          <Text style={s.muted}>Cashfree will open with your usual options; we remember {payMethod} as your preference.</Text>
        </View>
        <Btn title={payBusy ? 'Opening secure payment...' : (user ? ('Pay with ' + payMethod) : 'Log in & Pay & confirm booking')} disabled={!f.hospital.trim() || payBusy} onPress={book} />
        {!f.hospital.trim() && <Text style={s.muted}>Please enter the hospital name.</Text>}
        {!user && <Text style={s.muted}>Fill the form first. Log in only at this last step to pay. For ambulance without an account, use Emergency.</Text>}
      </>}
      <DisclaimerLine />
      <SupportCard />
    </View>
  );
}

// ---------- Dedicated service detail pages ----------
function ServiceDetail({ serviceId, onBack, onContinue }) {
  const service = svcOf(serviceId);
  const detail = SERVICE_DETAILS[service.id] || SERVICE_DETAILS.other;
  return (
    <View>
      <Btn kind="alt" small title="‹ Back to services" onPress={onBack} />
      <View style={[s.card, s.serviceDetailBox]}>
        <MenuIcon id={service.id} size={30} />
        <Text style={[s.h2, s.serviceDetailText]}>{detail.title}</Text>
        <Text style={s.serviceDetailText2}>{detail.subtitle}</Text>
        <Text style={[s.muted, { marginTop: 6 }]}>{priceLine(service.id)}</Text>
        {!!detail.when && <Text style={[s.muted, { marginTop: 6 }]}>{detail.when}</Text>}
        <View style={s.serviceDetailRow}>
          <Text style={s.tag}>Verified associates</Text>
          <Text style={s.tag}>Live booking status</Text>
          <Text style={s.tag}>Secure checkout</Text>
        </View>
      </View>
      <Text style={s.h3}>What this service includes</Text>
      {detail.points.map((point, i) => (
        <View key={point} style={[s.card, s.authRow2]}>
          <Text style={s.newBookingText16}>✓</Text>
          <Text style={s.serviceDetailText3}>{point}</Text>
        </View>
      ))}
      {!!(detail.notIncluded && detail.notIncluded.length) && (
        <>
          <Text style={s.h3}>Not included</Text>
          {detail.notIncluded.map((point) => (
            <View key={point} style={[s.card, s.authRow2]}>
              <Text style={[s.newBookingText16, { color: '#B45309' }]}>×</Text>
              <Text style={s.serviceDetailText3}>{point}</Text>
            </View>
          ))}
        </>
      )}
      <View style={s.card}>
        <Text style={s.h3}>About the final charge</Text>
        <Text style={s.muted}>Estimated price is shown before pay. Final charge is confirmed after the visit if hours change with your consent. Refunds follow the cancellation rules on the booking screen.</Text>
      </View>
      <Text style={s.h3}>How it works</Text>
      <View style={s.card}>
        {detail.steps.map((step, i) => (
          <View key={step} style={s.serviceDetailRow2}>
            <View style={s.serviceDetailBox2}>
              <Text style={s.serviceDetailText4}>{i + 1}</Text>
            </View>
            <Text style={s.serviceDetailText5}>{step}</Text>
          </View>
        ))}
      </View>
      <View style={[s.card, s.serviceDetailBox3]}>
        <Text style={s.serviceDetailText6}>Important</Text>
        <Text style={s.serviceDetailText7}>Care Associates provide non-medical help only. They do not provide medical treatment.</Text>
      </View>
      <Btn title="Book Now" onPress={() => onContinue(service.id)} />
    </View>
  );
}

// ---------- My bookings (patient and Care Associate) ----------
function MyBookings({ notify, isAssoc, tick, onRepeat, openBookingId, onOpened }) {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [day, setDay] = useState(null);
  const [reviewRatings,setReviewRatings]=useState({});
  const [reviewComments,setReviewComments]=useState({});
  const [bookingSearch,setBookingSearch]=useState('');
  const [selectedBooking,setSelectedBooking]=useState(null);
  // A tapped push notification asks for one booking: open its details once the list has loaded.
  useEffect(() => {
    if (!openBookingId || loading) return;
    const match = list.find((b) => String(b._id) === String(openBookingId));
    if (match) setSelectedBooking(match);
    onOpened?.();
  }, [openBookingId, loading, list]);
  const load = () => {
    setLoadError('');
    return api('/bookings/mine').then(rows => {
    const visibleRows = isAssoc ? rows : (() => {
      const grouped = new Map();
      for (const booking of rows) {
        const key = [booking.service, booking.bookingType, String(booking.hospital||'').trim().toLowerCase(), String(booking.city||'').trim().toLowerCase(), new Date(booking.startTime).toISOString()].join('|');
        const current = grouped.get(key);
        const rank = item => item.paymentStatus === 'paid' ? 3 : item.paymentStatus === 'pending' && item.status !== 'awaiting_payment' ? 2 : item.paymentStatus === 'pending' ? 1 : 0;
        if (!current || rank(booking) > rank(current) || (rank(booking) === rank(current) && new Date(booking.createdAt||0) > new Date(current.createdAt||0))) grouped.set(key, booking);
      }
      return [...grouped.values()];
    })();
    setList(visibleRows); syncLocalBookingReminders(visibleRows);
  }).catch((e) => { setLoadError(e.message || 'Could not load bookings'); notify(e.message, true); })
    .finally(() => setLoading(false));
  };
  useEffect(() => { load(); const timer = setInterval(load, 20000); return () => clearInterval(timer); }, [tick]);
  const [cancelFor, setCancelFor] = useState(null); // booking id
  const [cancelReason, setCancelReason] = useState('');
  const CANCEL_REASONS = ['Plans changed', 'Wrong time', 'Found other help', 'Price issue', 'Other'];
  const act = async (id, what, extra = {}) => {
    try {
      if (what === 'start') await api(`/bookings/${id}/start`, 'POST');
      else if (what === 'cancel') {
        await api(`/bookings/${id}/cancel`, 'POST', { reason: extra.reason || cancelReason || 'Cancelled by patient' });
        setCancelFor(null); setCancelReason('');
        notify('Booking cancelled. Unpaid orders stop immediately; paid refunds need support.');
      } else await api(`/bookings/${id}/end`, 'POST');
      load();
    } catch (e) { notify(e.message, true); load(); }
  };
  const markOnTheWay = id => api(`/bookings/${id}/on-the-way`,'POST').then(()=>{notify('The patient has been told you are on the way');load();}).catch(e=>notify(e.message,true));
  const submitReview = id => api(`/bookings/${id}/review`,'POST',{rating:Number(reviewRatings[id]||5),comment:reviewComments[id]||''}).then(()=>{notify('Review submitted');load();}).catch(e=>notify(e.message,true));
  const toggleDuty = (b, on) => {
    if (on) return act(b._id, 'start');
    return Alert.alert('Switch off duty?', 'This records the end of your time with the patient.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Switch off', onPress: () => act(b._id, 'end') },
    ]);
  };
  const shown = (day ? list.filter((b) => ymd(new Date(b.startTime)) === day) : list).filter((b) => !bookingSearch.trim() || [b.hospital,b.city,b.service,b.status].filter(Boolean).join(' ').toLowerCase().includes(bookingSearch.trim().toLowerCase()));
  if (selectedBooking) return (
    <View>
      <Btn kind="alt" title="‹ Back to my bookings" onPress={()=>setSelectedBooking(null)}/>
      <View style={[s.card,s.documentVaultBox]}><Text style={s.h2}>Booking details</Text><Text style={s.muted}>Schedule, associate and booking status.</Text></View>
      <BookingCard b={selectedBooking} isAssoc={isAssoc}/>
      {!isAssoc && selectedBooking.paymentStatus==='paid' && <Btn kind="light" title="Book this service again" onPress={()=>{setSelectedBooking(null);onRepeat?.(selectedBooking);}}/>}
      {!isAssoc && ['pending','accepted','on_the_way'].includes(selectedBooking.status) && (
            cancelFor === selectedBooking._id ? (
              <View>
                <Text style={s.muted}>Why are you cancelling?</Text>
                <View style={s.chips}>{CANCEL_REASONS.map(r => <Chip key={r} label={r} on={cancelReason===r} onPress={()=>setCancelReason(r)} />)}</View>
                <Btn kind="danger" title="Confirm cancel" disabled={!cancelReason} onPress={()=>act(selectedBooking._id,'cancel',{reason:cancelReason}).then(()=>setSelectedBooking(null))} />
                <Btn kind="alt" title="Keep booking" onPress={()=>{setCancelFor(null);setCancelReason('');}} />
              </View>
            ) : <Btn kind="danger" title="Cancel booking" onPress={()=>{setCancelFor(selectedBooking._id);setCancelReason('');}} />
          )}
      {isAssoc && selectedBooking.status==='accepted' && <Btn kind="alt" title="I am on the way" onPress={()=>markOnTheWay(selectedBooking._id)}/>}
      {isAssoc && ['accepted','on_the_way','ongoing'].includes(selectedBooking.status) && <View style={[s.card,s.dutyBox]}><Text style={s.supportCardText}>{selectedBooking.status==='ongoing'?'On duty':selectedBooking.status==='on_the_way'?'On the way':'Off duty'}</Text><Text style={s.muted}>Use the duty switch on My Jobs.</Text></View>}
      {!isAssoc && selectedBooking.status==='completed' && !selectedBooking.reviewSubmittedAt && <View style={s.card}><Text style={s.supportCardText}>Rate your Care Associate</Text><Input placeholder="Rating 1–5 (default 5)" keyboardType="number-pad" value={String(reviewRatings[selectedBooking._id]||'')} onChangeText={v=>setReviewRatings(old=>({...old,[selectedBooking._id]:v}))}/><Input placeholder="Feedback (optional)" value={reviewComments[selectedBooking._id]||''} onChangeText={v=>setReviewComments(old=>({...old,[selectedBooking._id]:v}))}/><Btn title="Submit review" onPress={()=>submitReview(selectedBooking._id)}/></View>}
      <BookingTools booking={selectedBooking} isAssoc={isAssoc} api={api} apiUrl={API_URL} notify={notify}/>
    </View>
  );

  return (
    <View>
      <View style={s.card}>
        <Calendar value={day} allowPast onChange={(d) => setDay(d === day ? null : d)}
          marked={list.filter((b) => b.status !== 'cancelled').map((b) => ymd(new Date(b.startTime)))} />
        <Text style={s.muted}>A dot marks a day with a booking. Tap a date to filter.</Text>
      </View>
      {!isAssoc && (() => {
        const active = list.find((b) => ['accepted', 'on_the_way', 'ongoing'].includes(b.status) && b.paymentStatus === 'paid');
        if (!active) return null;
        return (
          <View style={[s.card, { borderColor: C.p, borderWidth: 1.5 }]}>
            <Text style={s.h2}>Active visit</Text>
            <Text style={s.supportCardText}>{svcOf(active.service).label} • {STATUS[active.status]}</Text>
            <Text>{active.hospital}, {active.city}</Text>
            <Text style={s.muted}>{fmt(active.startTime)}</Text>
            {!!active.helper?.name && <Text style={s.muted}>{ROLE_NAME}: {active.helper.name}</Text>}
            {!!active.helper?.phone && <Btn title={'Call ' + active.helper.name} onPress={() => Linking.openURL('tel:' + active.helper.phone)} />}
            <Btn kind="alt" title="View booking details ›" onPress={() => setSelectedBooking(active)} />
          </View>
        );
      })()}
      <Text style={s.h3}>{day ? fmtDay(day) : 'All bookings'}</Text>
      <Input placeholder="Search hospital, city or service" value={bookingSearch} onChangeText={setBookingSearch}/>
      {loading && <><SkeletonCard /><SkeletonCard /></>}
      {!!loadError && !loading && <View style={s.card}><Text style={s.muted}>{loadError}</Text><Btn title="Retry" onPress={() => { setLoading(true); load(); }} /></View>}
      {!loading && shown.length === 0 && <Text style={s.muted}>{list.length===0?'No bookings yet.':'No bookings match this search.'}</Text>}
      {shown.map((b) => (
        <BookingCard key={b._id} b={b} isAssoc={isAssoc}>
          <Btn kind="alt" title="View booking details ›" onPress={()=>setSelectedBooking(b)}/>
          {!isAssoc && b.paymentStatus === 'paid' && <Btn kind="light" title="Book this service again" onPress={() => onRepeat?.(b)} />}
          {!isAssoc && b.status === 'completed' && !b.reviewSubmittedAt && <View style={s.card}><Text style={s.supportCardText}>Rate your Care Associate</Text><Input placeholder="Rating 1–5 (default 5)" keyboardType="number-pad" value={String(reviewRatings[b._id]||'')} onChangeText={v=>setReviewRatings(old=>({...old,[b._id]:v}))}/><Input placeholder="Feedback (optional)" value={reviewComments[b._id]||''} onChangeText={v=>setReviewComments(old=>({...old,[b._id]:v}))}/><Btn title="Submit review" onPress={()=>submitReview(b._id)}/></View>}
          {!isAssoc && ['pending','accepted','on_the_way','ongoing'].includes(b.status) && (
            <Btn kind="alt" title="Share status with family" onPress={() => {
              const msg = 'Care Associate booking update\nHospital: ' + (b.hospital||'') + '\nStatus: ' + (STATUS[b.status]||b.status) + '\nWhen: ' + fmt(b.startTime) + '\nTrack in app: https://careassociate.in/booking/' + b._id;
              Share.share({ message: msg, title: 'Booking status' }).catch(() => {});
            }} />
          )}
          {!isAssoc && b.helper?._id && <Btn kind="alt" title="Toggle favourite Care Associate" onPress={() => api('/patient/favourites/' + b.helper._id, 'POST').then(r => notify(r.favourite ? 'Added to favourites' : 'Removed from favourites')).catch(e => notify(e.message, true))} />}
          {!isAssoc && ['pending', 'accepted', 'on_the_way'].includes(b.status) && (
            cancelFor === b._id ? (
              <View>
                <Text style={s.muted}>Why are you cancelling?</Text>
                <View style={s.chips}>{CANCEL_REASONS.map(r => <Chip key={r} label={r} on={cancelReason===r} onPress={()=>setCancelReason(r)} />)}</View>
                <Btn kind="danger" title="Confirm cancel" disabled={!cancelReason} onPress={() => act(b._id, 'cancel', { reason: cancelReason })} />
                <Btn kind="alt" title="Keep booking" onPress={()=>{setCancelFor(null);setCancelReason('');}} />
              </View>
            ) : <Btn kind="danger" title="Cancel booking" onPress={() => { setCancelFor(b._id); setCancelReason(''); }} />
          )}
          {isAssoc && b.status === 'accepted' && <Btn kind="alt" title="I am on the way" onPress={()=>markOnTheWay(b._id)}/>}
          {isAssoc && ['accepted', 'on_the_way', 'ongoing'].includes(b.status) && (
            <>
              <View style={{ flexDirection: 'row', gap: 8, marginBottom: 8 }}>
                <View style={{ flex: 1 }}>
                  <Btn kind="alt" title="Navigate" onPress={() => Linking.openURL('https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent([b.hospital, b.city].filter(Boolean).join(', '))).catch(() => notify('Could not open Maps', true))} />
                </View>
                <View style={{ flex: 1 }}>
                  <Btn title="Call patient" onPress={() => {
                    const phone = b.patientPhone || b.patient?.phone || b.contactPhone;
                    if (!phone) return notify('Patient phone not shared yet for this status.', true);
                    Linking.openURL('tel:' + phone).catch(() => notify('Could not start call', true));
                  }} />
                </View>
              </View>
              <View style={[s.rowBetween, s.dutyBox]}>
                <View style={s.myBookingsView}>
                  <Text style={s.supportCardText}>{b.status === 'ongoing' ? 'On duty' : b.status === 'on_the_way' ? 'On the way' : 'Off duty'}</Text>
                  <Text style={s.muted}>{b.status === 'ongoing' ? 'Switch off when the work is finished' : 'Switch on when you join the patient'}</Text>
                </View>
                <Switch value={b.status === 'ongoing'} onValueChange={(v) => toggleDuty(b, v)} trackColor={{ true: C.p }} />
              </View>
            </>
          )}
          <BookingTools booking={b} isAssoc={isAssoc} api={api} apiUrl={API_URL} notify={notify} />
        </BookingCard>
      ))}
    </View>
  );
}

// ---------- Care Associate: profile ----------
function Profile({ user, setUser, notify, onDeleted }) {
  const [upi, setUpi] = useState(user.upiId || '');
  const saveUpi = () => {
    if (!UPI_RE.test(upi.trim())) return notify('Enter a valid UPI ID, for example name@bank', true);
    return api('/me/upi', 'POST', { upiId: upi.trim() }).then((u) => { setUser(u); notify('UPI ID saved. The admin will re-verify your account.'); }).catch((e) => notify(e.message, true));
  };
  const uploadDoc = async (type) => {
    try {
      const p = await pickPhoto();
      if (!p) return;
      setUser(await api('/me/kyc/' + type, 'POST', { image: p.base64 }));
      notify('Uploaded.');
    } catch (e) { notify(e.message, true); }
  };
  const upload = async () => {
    try {
      const p = await pickPhoto();
      if (!p) return;
      setUser(await api('/me/aadhaar', 'POST', { image: p.base64 }));
      notify('Aadhaar uploaded. The admin will review it.');
    } catch (e) { notify(e.message, true); }
  };
  return (
    <View>
      <EditProfile user={user} setUser={setUser} notify={notify} />
      <View style={s.card}>
        <Text style={s.h2}>{user.name}</Text>
        <Text style={s.muted}>{user.phone} • {user.city}</Text>
        <Text style={[s.tag, [s.profileView, user.verified ? s.profileOnBox : s.profileOffBox]]}>
          {user.verified ? 'Verified' : 'Verification pending'}
        </Text>
      </View>
      <View style={s.card}>
        <Text style={s.supportCardText}>UPI ID for payments</Text>
        <Input placeholder="name@bank" autoCapitalize="none" autoCorrect={false} value={upi} onChangeText={setUpi} />
        <Btn title="Save UPI ID" onPress={saveUpi} />
      </View>
      <View style={s.card}>
        <Text style={s.supportCardText}>Masked Aadhaar card</Text>
        <Text style={s.muted}>{user.aadhaarUploaded ? `Uploaded on ${fmt(user.aadhaarAt)}` : 'Not uploaded yet'}</Text>
        <Text style={s.muted}>Only the last 4 digits of the number should be visible. Uploading a new photo needs re-verification.</Text>
        <Btn title={user.aadhaarUploaded ? 'Replace Aadhaar' : 'Upload masked Aadhaar'} onPress={upload} />
        <Btn kind="alt" title={user.panUploaded ? 'Replace PAN card' : 'Upload PAN card'} onPress={()=>uploadDoc('pan')} />
        <Btn kind="alt" title={user.photoUploaded ? 'Replace your photo' : 'Upload your photo'} onPress={()=>uploadDoc('photo')} />
      </View>
      <AccountDeletion user={user} notify={notify} onDeleted={onDeleted} />
    </View>
  );
}

// ---------- Care Associate ----------
function Earnings({ notify }) {
  const [data, setData] = useState(null);
  const [payouts, setPayouts] = useState(null);
  const [error, setError] = useState('');
  const load = async () => {
    const results = await Promise.allSettled([
      api('/helper/earnings').then(setData),
      api('/helper/payouts').then(setPayouts),
    ]);
    const failed = results.find(result => result.status === 'rejected');
    setError(failed?.reason?.message || '');
  };
  useEffect(() => { load(); }, []);
  const exportStatement = async () => {
    try {
      const response = await fetch(API_URL + '/api/helper/payouts/statement.csv', { headers: { Authorization: 'Bearer ' + TOKEN } });
      if (!response.ok) {
        let message = 'Unable to export payout statement';
        try { message = (await response.json()).error || message; } catch (_) {}
        throw new Error(message);
      }
      const csv = await response.text();
      await Share.share({ title: 'Care Associate payout statement', message: csv });
    } catch (e) { notify(e.message, true); }
  };
  return (
    <View>
      <View style={s.card}>
        <Text style={s.h2}>My earnings</Text>
        {error ? <Text style={s.earningsText}>{error}</Text> : !data ? <ActivityIndicator color={C.p} /> : <>
          <Text style={s.muted}>Completed paid bookings • commission {Number(data.bookings?.[0]?.commissionBps || 0) / 100}%</Text>
          <Text style={s.price}>₹{data.associateEarning.toFixed(2)}</Text>
          <Text style={s.muted}>Gross: ₹{data.gross.toFixed(2)}  •  Platform fee: ₹{data.platformFee.toFixed(2)}</Text>
          <Text style={s.muted}>This is calculated earning, not an automatic UPI payout.</Text>
        </>}
        <View style={s.adminDocumentsRow2}><View style={s.authScrollView}><Btn kind="alt" title="Refresh earnings" onPress={load} /></View><View style={s.authScrollView}><Btn kind="alt" title="Share payout statement" onPress={exportStatement} /></View></View>
      </View>
      <Text style={s.h3}>Completed bookings</Text>
      {data?.bookings?.map((b) => <View key={b.bookingId} style={s.card}>
        <Text style={s.supportCardText}>{b.hospital}</Text>
        <Text style={s.muted}>{b.service} • {fmt(b.completedAt)}</Text>
        <Text style={s.muted}>Gross ₹{b.gross.toFixed(2)} • Fee ₹{b.platformFee.toFixed(2)}</Text>
        <Text style={s.price}>Your earning: ₹{b.associateEarning.toFixed(2)}</Text>
      </View>)}
      {data && data.bookings.length === 0 && <Text style={s.muted}>No completed paid bookings yet.</Text>}
      <Text style={s.h3}>Payout history</Text>
      {!payouts && !error && <ActivityIndicator color={C.p} />}
      {payouts && <View style={s.card}>
        <Text style={s.muted}>Pending: ₹{Number(payouts.totals?.pending || 0).toFixed(2)} • Paid: ₹{Number(payouts.totals?.paid || 0).toFixed(2)}</Text>
        {payouts.records.length === 0 && <Text style={s.muted}>No payouts have been recorded yet.</Text>}
        {payouts.records.map(p => <View key={p._id} style={s.earningsView}>
          <View style={s.rowBetween}>
            <Text style={s.supportCardText}>₹{Number(p.amount).toFixed(2)}</Text>
            <Text style={[s.tag, p.status === 'paid' ? s.profileOnBox : p.status === 'pending' ? s.profileOffBox : s.earningsBox]}>{p.status.toUpperCase()}</Text>
          </View>
          <Text style={s.muted}>{fmt(p.createdAt)}{p.paidAt ? ' • Paid ' + fmt(p.paidAt) : ''}</Text>
          {!!p.reference && <Text style={s.muted}>Transfer reference: {p.reference}</Text>}
        </View>)}
      </View>}
    </View>
  );
}

function Associate({ user, setUser, notify, tab, onLogout, openBookingId, onBookingOpened }) {
  const [open, setOpen] = useState([]);
  const [mine, setMine] = useState([]);
  const [jobSearch, setJobSearch] = useState('');
  const [selectedJob, setSelectedJob] = useState(null);
  const [jobsLoading, setJobsLoading] = useState(false);
  const [todayEarn, setTodayEarn] = useState(null);
  const load = () => {
    setJobsLoading(true);
    Promise.all([
      api('/bookings/open').then(async (items) => {
        setOpen(items);
        try { await AsyncStorage.setItem('ca_open_jobs_cache', JSON.stringify({ at: Date.now(), items })); } catch (e) {}
      }).catch(async (e) => {
        notify(e.message, true);
        try {
          const raw = await AsyncStorage.getItem('ca_open_jobs_cache');
          if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed && Array.isArray(parsed.items)) {
              setOpen(parsed.items);
              notify('Showing cached jobs (offline). Pull refresh when network returns.');
            }
          }
        } catch (err) {}
      }),
      api('/bookings/mine').then(setMine).catch(() => {}),
      api('/helper/earnings').then((e) => {
        const today = (e && (e.todayNet ?? e.today ?? e.earnedToday)) ;
        setTodayEarn(today != null ? today : (e && e.net != null ? e.net : null));
      }).catch(() => setTodayEarn(null)),
    ]).finally(() => setJobsLoading(false));
  };
  useEffect(() => { setSelectedJob(null); load(); }, [tab]);
  const toggleAvail = (v) => api('/me/available', 'POST', { available: v }).then(setUser).catch((e) => notify(e.message, true));
  const toggleLeave = (d) => api('/me/leave', 'POST', { date: d }).then(setUser).catch((e) => notify(e.message, true));
  const mapsUrl = (b) => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent([b.hospital, b.city].filter(Boolean).join(', '));
  const accept = (id) => api(`/bookings/${id}/accept`, 'POST').then(() => { setSelectedJob(null); notify('Job accepted.'); load(); }).catch((e) => notify(e.message, true));

  if (tab === 'training') return <TrainingCentre notify={notify} />;
  if (tab === 'performance') return <HelperPerformance notify={notify} />;
  if (tab === 'safety') return <IncidentCentre notify={notify} />;
  if (tab === 'jobs' && selectedJob) return (
    <View>
      <Btn kind="alt" small title="‹ Back to available jobs" onPress={() => setSelectedJob(null)} />
      <View style={[s.card, s.documentVaultBox]}>
        <Text style={s.h2}>Job details</Text>
        <Text style={s.muted}>Review the schedule, location and patient instructions before accepting.</Text>
      </View>
      <BookingCard b={selectedJob} isAssoc />
      <Btn kind="alt" title="Open hospital in Maps" onPress={() => Linking.openURL(mapsUrl(selectedJob)).catch(() => notify('Could not open Maps', true))} />
      <View style={s.card}>
        <Text style={s.h3}>Before you accept</Text>
        <Text style={s.muted}>• Confirm that you can reach the hospital at the scheduled time.</Text>
        <Text style={s.muted}>• Read the patient's assistance instructions carefully.</Text>
        <Text style={s.muted}>• Care Associate duties are non-clinical; do not perform medical procedures.</Text>
        <Text style={s.muted}>• Patient contact details are shared only when the booking status permits it.</Text>
      </View>
      <Btn title="Accept this job" disabled={!user.verified || !user.available} onPress={() => accept(selectedJob._id)} />
      {!user.verified && <Text style={[s.muted, s.earningsText]}>Your profile must be verified before accepting jobs.</Text>}
      {!user.available && <Text style={s.muted}>Turn on availability before accepting a job.</Text>}
    </View>
  );
  if (tab === 'profile') return <Profile user={user} setUser={setUser} notify={notify} onDeleted={onLogout} />;
  if (tab === 'earnings') return <Earnings notify={notify} />;
  if (tab === 'mine') return <MyBookings notify={notify} isAssoc tick={tab} openBookingId={openBookingId} onOpened={onBookingOpened} />;
  if (tab === 'cal') return (
    <View style={s.card}>
      <Text style={s.supportCardText}>My availability calendar</Text>
      <Text style={s.muted}>Select dates you are unavailable. A dot marks a booked day.</Text>
      <Calendar onChange={toggleLeave} leave={user.leaveDates} marked={mine.filter((b) => ['accepted', 'on_the_way', 'ongoing'].includes(b.status)).map((b) => ymd(new Date(b.startTime)))} />
    </View>
  );

  const onDuty = mine.find((b) => b.status === 'ongoing');
  return (
    <View>
      {onDuty && <View style={[s.card, s.associateBox]}><Text style={s.supportCardText}>On duty</Text><Text style={s.muted}>{onDuty.hospital} • since {fmt(onDuty.actualStart)}. Open "My jobs" to switch off when you finish.</Text></View>}
      {!user.verified && (
        <View style={s.card}>
          <Text style={s.earningsText}>Your account is not verified yet. The admin will verify it before you can accept jobs.</Text>
          {(!(user.aadhaarUploaded || user.panUploaded) || !user.upiId) && <Text style={s.muted}>Please complete your Profile first (UPI ID, and Aadhaar or PAN).</Text>}
        </View>
      )}
      <View style={[s.card, s.rowBetween]}>
        <View style={s.newBookingView3}>
          <Text style={s.supportCardText}>I am available</Text>
          <Text style={s.muted}>When ON, patients can book you directly.</Text>
        </View>
        <Switch value={user.available} onValueChange={toggleAvail} trackColor={{ true: C.p }} />
      </View>
      {todayEarn != null && (
        <View style={[s.card, { borderColor: C.p, borderWidth: 1 }]}>
          <Text style={s.h3}>Earnings snapshot</Text>
          <Text style={s.price}>₹{todayEarn}</Text>
          <Text style={s.muted}>From helper earnings view. Open Earnings tab for full breakdown.</Text>
        </View>
      )}
      {!user.trainingComplete && user.role === 'helper' && (
        <View style={s.card}>
          <Text style={s.h3}>Training lock</Text>
          <Text style={s.muted}>Complete required training modules to unlock more jobs. Open Training from the menu and finish remaining quizzes.</Text>
        </View>
      )}
      <View style={s.rowBetween}>
        <Text style={s.h3}>Available jobs</Text>
        <Text style={s.muted}>{open.length} found</Text>
      </View>
      <Input placeholder={`Search hospital or city in ${user.city || 'your area'}`} value={jobSearch} onChangeText={setJobSearch} />
      {jobsLoading && <ActivityIndicator color={C.p} style={s.associateActivityIndicatorView} />}
      {!jobsLoading && open.length === 0 && <View style={s.card}><Text style={s.supportCardText}>No new jobs right now</Text><Text style={s.muted}>Keep your availability on. New requests will appear here when they match your service area.</Text><Btn kind="alt" title="Refresh jobs" onPress={load}/></View>}
      {open.filter((b) => [b.hospital, b.city, b.service, b.details].filter(Boolean).join(' ').toLowerCase().includes(jobSearch.trim().toLowerCase())).map((b) => (
        <BookingCard key={b._id} b={b} isAssoc>
          <Btn kind="alt" title="View job details ›" onPress={() => setSelectedJob(b)} />
          <Btn kind="alt" title="Hospital map" onPress={() => Linking.openURL(mapsUrl(b)).catch(() => notify('Could not open Maps', true))} />
          <Btn title="Quick accept" disabled={!user.verified || !user.available} onPress={() => accept(b._id)} />
        </BookingCard>
      ))}
      {!jobsLoading && open.length > 0 && open.filter((b) => [b.hospital, b.city, b.service, b.details].filter(Boolean).join(' ').toLowerCase().includes(jobSearch.trim().toLowerCase())).length === 0 && <Text style={s.muted}>No jobs match this search. Try another hospital or city.</Text>}
    </View>
  );
}


function PatientCentre({ notify }) {
 const [data,setData]=useState({familyProfiles:[],savedHospitals:[],favourites:[]});
 const [family,setFamily]=useState({name:'',relation:'',phone:'',age:'',notes:''});
 const [hospital,setHospital]=useState({name:'',city:'',address:''});
 const [page,setPage]=useState('home');
 const load=()=>api('/patient/experience').then(setData).catch(e=>notify(e.message,true));
 useEffect(()=>{load();},[]);
 const addFamily=()=>api('/patient/family','POST',family).then(()=>{setFamily({name:'',relation:'',phone:'',age:'',notes:''});load();notify('Family profile saved');}).catch(e=>notify(e.message,true));
 const removeFamily=id=>api('/patient/family/'+id,'DELETE').then(load).catch(e=>notify(e.message,true));
 const addHospital=()=>api('/patient/hospitals','POST',hospital).then(()=>{setHospital({name:'',city:'',address:''});load();notify('Hospital saved');}).catch(e=>notify(e.message,true));
 const removeHospital=id=>api('/patient/hospitals/'+id,'DELETE').then(load).catch(e=>notify(e.message,true));
 if(page==='home') return <View>
  <View style={[s.card,s.documentVaultBox]}><Text style={s.h2}>Patient tools</Text><Text style={s.muted}>Saved family members, hospitals and favourites.</Text></View>
  <View style={s.card}><Text style={s.h2}>Family profiles</Text><Text style={s.muted}>{data.familyProfiles.length} saved profiles</Text><Btn title="Open family profiles ›" onPress={()=>setPage('family')}/></View>
  <View style={s.card}><Text style={s.h2}>Saved hospitals</Text><Text style={s.muted}>{data.savedHospitals.length} saved hospitals</Text><Btn title="Open saved hospitals ›" onPress={()=>setPage('hospitals')}/></View>
  <View style={s.card}><Text style={s.h2}>Favourite Care Associates</Text><Text style={s.muted}>{data.favourites.length} favourites</Text><Btn title="Open favourites ›" onPress={()=>setPage('favourites')}/></View>
 </View>;
 if(page==='family') return <View><Btn kind="alt" small title="‹ Patient tools" onPress={()=>setPage('home')}/><View style={s.card}><Text style={s.h2}>Family profiles</Text><Text style={s.muted}>Save details for faster family bookings.</Text>
  {data.familyProfiles.map(p=><View key={p._id} style={s.rowBetween}><Text>{p.name} • {p.relation}{p.phone?' • '+p.phone:''}</Text><Btn small kind="danger" title="Remove" onPress={()=>removeFamily(p._id)}/></View>)}
  <Input placeholder="Full name" value={family.name} onChangeText={v=>setFamily({...family,name:v})}/>
  <Input placeholder="Relationship (e.g. Mother)" value={family.relation} onChangeText={v=>setFamily({...family,relation:v})}/>
  <Input placeholder="Contact number (optional)" value={family.phone} onChangeText={v=>setFamily({...family,phone:v})} keyboardType="phone-pad"/>
  <Input placeholder="Age (optional)" value={family.age} onChangeText={v=>setFamily({...family,age:v})} keyboardType="number-pad"/>
  <Input placeholder="Notes (optional)" value={family.notes} onChangeText={v=>setFamily({...family,notes:v})}/>
  <Btn title="Add family profile" onPress={addFamily}/>
 </View></View>;
 if(page==='hospitals') return <View><Btn kind="alt" small title="‹ Patient tools" onPress={()=>setPage('home')}/><View style={s.card}><Text style={s.h2}>Saved hospitals</Text><Text style={s.muted}>Save hospitals for faster booking.</Text>
  {data.savedHospitals.map(h=><View key={h._id} style={s.rowBetween}><Text style={s.authScrollView}>{h.name} • {h.city}</Text><Btn small kind="danger" title="Remove" onPress={()=>removeHospital(h._id)}/></View>)}
  <Input placeholder="Hospital name" value={hospital.name} onChangeText={v=>setHospital({...hospital,name:v})}/>
  <Input placeholder="City" value={hospital.city} onChangeText={v=>setHospital({...hospital,city:v})}/>
  <Input placeholder="Address (optional)" value={hospital.address} onChangeText={v=>setHospital({...hospital,address:v})}/>
  <Btn title="Save hospital" onPress={addHospital}/>
 </View></View>;
 return <View><Btn kind="alt" small title="‹ Patient tools" onPress={()=>setPage('home')}/><View style={s.card}><Text style={s.h2}>Favourite Care Associates</Text>
  {data.favourites.length===0?<Text style={s.muted}>No favourites yet. Add an associate from your booking history.</Text>:data.favourites.map(h=><Text key={h._id} style={s.muted}>⭐ {h.name} • {h.city} • {h.available===false?'Unavailable':'Available'}</Text>)}
 </View></View>;
}

function EmergencyCentre({ notify, user, openAuth }) {
  const [form, setForm] = useState({ requestType: 'ambulance', patientName: '', contactPhone: '', pickupAddress: '', dropAddress: '', hospital: '', city: '', details: '' });
  const [forSomeoneElse, setForSomeoneElse] = useState(false);
  const [requests, setRequests] = useState([]);
  const [busy, setBusy] = useState(false);
  const [page, setPage] = useState('home');
  const [lastGuest, setLastGuest] = useState(null); // { id, phone, notice }

  const load = () => {
    if (!TOKEN) return Promise.resolve();
    return api('/emergency/mine').then(setRequests).catch(() => {});
  };
  useEffect(() => { load(); }, [user && user.id]);

  const call112 = () => Linking.openURL('tel:112').catch(() => notify('Call 112 from your phone', true));
  const callSupport = () => Linking.openURL('tel:' + SUPPORT_PHONES[0]).catch(() => notify('Call ' + SUPPORT_PHONES[0], true));

  const submit = async () => {
    try {
      setBusy(true);
      const payload = {
        requestType: form.requestType,
        patientName: form.patientName.trim(),
        contactPhone: form.contactPhone.trim(),
        pickupAddress: form.pickupAddress.trim(),
        dropAddress: form.dropAddress.trim(),
        hospital: form.hospital.trim() || (form.requestType === 'ambulance' ? 'Hospital / destination' : 'Hospital'),
        city: form.city.trim(),
        details: form.details.trim() || (form.requestType === 'ambulance' ? 'Ambulance needed — please call back' : 'Assistance needed — please call back'),
      };
      if (!payload.patientName || !payload.contactPhone || !payload.city) {
        notify('Enter patient name, contact phone and city.', true);
        return;
      }
      if (payload.requestType === 'ambulance' && (!payload.pickupAddress || !payload.dropAddress)) {
        notify('Enter pickup and drop addresses for ambulance.', true);
        return;
      }
      // Client-side duplicate hint (server also enforces ~2 min)
      try {
        const raw = await AsyncStorage.getItem('ca_last_emergency');
        if (raw) {
          const prev = JSON.parse(raw);
          if (prev && prev.at && Date.now() - Number(prev.at) < 2 * 60 * 1000 && String(prev.phone) === payload.contactPhone) {
            notify('You already sent one about 2 min ago — wait for Admin or call support.', true);
            setBusy(false);
            return;
          }
        }
      } catch (e) {}
      const path = TOKEN ? '/emergency/request' : '/emergency/request-guest';
      const r = await api(path, 'POST', payload);
      notify(r.notice || 'Request sent. Typical admin callback: 5–15 min.');
      if (!TOKEN && r.request && r.request._id) {
        setLastGuest({ id: r.request._id, phone: payload.contactPhone, notice: r.notice, status: r.request.status });
        try { await AsyncStorage.setItem('ca_last_emergency', JSON.stringify({ id: r.request._id, phone: payload.contactPhone, city: payload.city, at: Date.now() })); } catch (e) {}
        try { await AsyncStorage.setItem('ca_last_booking_place', JSON.stringify({ city: payload.city, hospital: payload.hospital || '' })); } catch (e) {}
      }
      setForm({ requestType: form.requestType, patientName: '', contactPhone: payload.contactPhone, pickupAddress: '', dropAddress: '', hospital: '', city: payload.city, details: '' });
      await load();
      setPage(TOKEN ? 'history' : 'done');
    } catch (e) {
      notify(e.message, true);
    } finally {
      setBusy(false);
    }
  };

  const refreshGuestStatus = async () => {
    if (!lastGuest) return;
    try {
      const r = await api('/emergency/status?id=' + encodeURIComponent(lastGuest.id) + '&phone=' + encodeURIComponent(lastGuest.phone));
      setLastGuest({ ...lastGuest, status: r.request.status, notice: lastGuest.notice });
      notify('Status: ' + (r.request.status === 'pending' ? 'Waiting for Admin call' : r.request.status === 'called' ? 'Admin called' : r.request.status === 'confirmed' ? 'Confirmed' : r.request.status));
    } catch (e) {
      notify(e.message, true);
    }
  };

  useEffect(() => {
    let live = true;
    (async () => {
      try {
        if (!TOKEN) {
          const raw = await AsyncStorage.getItem('ca_last_emergency');
          if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed && parsed.id && parsed.phone) setLastGuest(parsed);
            if (parsed && parsed.city) setForm((old) => ({ ...old, city: old.city || parsed.city }));
          }
        }
        const place = await AsyncStorage.getItem('ca_last_booking_place');
        if (place) {
          const p = JSON.parse(place);
          if (p && p.city) setForm((old) => ({ ...old, city: old.city || p.city }));
        }
        if (user && user.city) setForm((old) => ({ ...old, city: old.city || user.city }));
        if (user && user.phone) setForm((old) => ({ ...old, contactPhone: old.contactPhone || user.phone }));
      } catch (e) {}
    })();
    return () => { live = false; };
  }, [user && user.id]);

  const statusLabel = (st) => ({
    pending: 'Waiting for Admin call',
    called: 'Admin called you',
    confirmed: 'Ambulance confirmed',
    rejected: 'Could not confirm',
    acknowledged: 'Acknowledged',
    closed: 'Closed',
  }[st] || st);

  if (page === 'home') {
    return (
      <View>
        <View style={[s.card, s.emergencyCentreBox]}>
          <Text style={s.h2}>Need help right now?</Text>
          <Text style={s.emergencyCentreText}>Medical emergency in India: call 112 first. Care Associate arranges hospital assistance and can request an ambulance via Admin — it is not an instant dispatch service.</Text>
          <DisclaimerLine />
          <Btn kind="danger" title="Call 112 now" onPress={call112} />
          <View style={{ height: 8 }} />
          <Btn kind="alt" title={'Call support ' + SUPPORT_PHONES[0]} onPress={callSupport} />
        </View>
        <View style={[s.card, s.emergencyUrgentCard]}>
          <Text style={s.h2}>Book ambulance</Text>
          <Text style={s.muted}>No account needed. Admin calls you to confirm (typical callback 5–15 min). Not booked until Admin confirms.</Text>
          <Btn kind="danger" title="Request ambulance ›" onPress={() => { setForm((old) => ({ ...old, requestType: 'ambulance' })); setPage('request'); }} />
        </View>
        <View style={s.card}>
          <Text style={s.h2}>Other urgent assistance</Text>
          <Text style={s.muted}>Non-ambulance help from our team. Still call 112 for life-threatening emergencies.</Text>
          <Btn title="Request assistance ›" onPress={() => { setForm((old) => ({ ...old, requestType: 'assistance' })); setPage('request'); }} />
        </View>
        {!!lastGuest && !TOKEN && (
          <View style={s.card}>
            <Text style={s.h2}>Your last request</Text>
            <Text style={s.muted}>Status: {statusLabel(lastGuest.status || 'pending')}</Text>
            <Btn kind="alt" title="Refresh status" onPress={refreshGuestStatus} />
          </View>
        )}
        {!!TOKEN && (
          <View style={s.card}>
            <Text style={s.h2}>Request history</Text>
            <Text style={s.muted}>{requests.length} requests</Text>
            <Btn kind="alt" title="View history ›" onPress={() => setPage('history')} />
          </View>
        )}
        {!TOKEN && (
          <View style={s.card}>
            <Text style={s.muted}>After you send a request you can create an account with the same phone to keep full history. Account is optional for the first urgent request.</Text>
            {!!openAuth && <Btn kind="alt" title="Create account later" onPress={() => openAuth('register')} />}
          </View>
        )}
        <SupportCard title="Need to talk to someone now?" />
      </View>
    );
  }

  if (page === 'done') {
    return (
      <View>
        <View style={[s.card, s.emergencyCentreBox]}>
          <Text style={s.h2}>Request sent</Text>
          <Text style={s.emergencyCentreText}>{lastGuest?.notice || 'Admin will call the number you gave. Keep your phone free.'}</Text>
          <Text style={s.muted}>Status: {statusLabel(lastGuest?.status || 'pending')}</Text>
          <Btn kind="alt" title="Refresh status" onPress={refreshGuestStatus} />
          <View style={{ height: 8 }} />
          <Btn kind="danger" title="Call 112" onPress={call112} />
          <View style={{ height: 8 }} />
          <Btn title={'Call support ' + SUPPORT_PHONES[0]} onPress={callSupport} />
        </View>
        {!TOKEN && !!openAuth && (
          <View style={s.card}>
            <Text style={s.h2}>Track this request</Text>
            <Text style={s.muted}>One-tap next step: create an account with the same mobile number to see status updates and history. Admin already has your request — account is optional.</Text>
            <Btn title="Continue with this number" onPress={() => openAuth('register')} />
            <Btn kind="alt" title="Stay as guest" onPress={() => setPage('home')} />
          </View>
        )}
        {!!TOKEN && <Btn kind="alt" title="Back" onPress={() => setPage('home')} />}
      </View>
    );
  }

  if (page === 'history') {
    return (
      <View>
        <Btn kind="alt" small title="‹ Emergency" onPress={() => setPage('home')} />
        <Text style={s.h3}>Your requests</Text>
        {requests.length === 0 ? (
          <View style={s.card}><Text style={s.muted}>No requests yet.</Text></View>
        ) : requests.map((r) => (
          <View style={s.card} key={r._id}>
            <Text style={s.supportCardText}>{(r.requestType === 'ambulance' ? 'Ambulance' : 'Assistance') + ' • ' + r.patientName}</Text>
            <Text style={s.muted}>{r.city} • {statusLabel(r.status)}</Text>
            {!!r.pickupAddress && <Text style={s.muted}>Pickup: {r.pickupAddress}</Text>}
            {!!r.dropAddress && <Text style={s.muted}>Drop: {r.dropAddress}</Text>}
            <Text style={s.muted}>{r.hospital}{r.details ? ' • ' + r.details : ''}</Text>
          </View>
        ))}
        <SupportCard title="Need help with a request?" />
      </View>
    );
  }

  // Minimal request form
  return (
    <View>
      <Btn kind="alt" small title="‹ Emergency" onPress={() => setPage('home')} />
      <View style={[s.card, s.emergencyCentreBox]}>
        <Text style={s.h2}>{form.requestType === 'ambulance' ? 'Ambulance request' : 'Assistance request'}</Text>
        <Text style={s.emergencyCentreText}>
          {form.requestType === 'ambulance'
            ? 'Typical admin callback: 5–15 min. Not confirmed until Admin confirms. Life emergency: call 112.'
            : 'Typical admin callback: 5–15 min. Life emergency: call 112.'}
        </Text>
        <Btn kind="danger" title="Call 112" onPress={call112} />
        <View style={{ height: 8 }} />
        <View style={[s.rowBetween, { marginBottom: 10, alignItems: 'center' }]}>
          <Text style={{ flex: 1, color: C.text, fontSize: 13 }}>I need help for someone else</Text>
          <Switch value={forSomeoneElse} onValueChange={setForSomeoneElse} trackColor={{ true: C.p }} />
        </View>
        <Input placeholder={forSomeoneElse ? 'Patient name * (person needing help)' : 'Patient name *'} value={form.patientName} onChangeText={(v) => setForm({ ...form, patientName: v })} />
        <Input placeholder={forSomeoneElse ? 'Your contact phone * (Admin will call you)' : 'Contact phone *'} keyboardType="phone-pad" value={form.contactPhone} onChangeText={(v) => setForm({ ...form, contactPhone: v })} />
        {forSomeoneElse ? <Text style={[s.muted, { marginBottom: 8 }]}>Patient name can be different from the phone we call. Admin calls the contact number above.</Text> : null}
        {form.requestType === 'ambulance' && (
          <>
            <Input placeholder="Pickup address * (area & landmark)" value={form.pickupAddress} onChangeText={(v) => setForm({ ...form, pickupAddress: v })} />
            {!!form.pickupAddress.trim() && (
              <Btn kind="alt" small title="Preview pickup on Maps" onPress={() => Linking.openURL('https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(form.pickupAddress + ' ' + form.city)).catch(() => notify('Could not open Maps', true))} />
            )}
            <Input placeholder="Drop address * (hospital / destination)" value={form.dropAddress} onChangeText={(v) => setForm({ ...form, dropAddress: v })} />
          </>
        )}
        <Input placeholder="Hospital / place name" value={form.hospital} onChangeText={(v) => setForm({ ...form, hospital: v })} />
        <Input placeholder="City *" value={form.city} onChangeText={(v) => setForm({ ...form, city: v })} />
        <Input placeholder="Notes (optional)" multiline value={form.details} onChangeText={(v) => setForm({ ...form, details: v })} />
        {!TOKEN && <Text style={s.muted}>No account required. Admin will call this phone number.</Text>}
        <Btn kind="danger" title={busy ? 'Sending…' : (form.requestType === 'ambulance' ? 'Send ambulance request' : 'Send assistance request')} disabled={busy} onPress={submit} />
      </View>
      <SupportCard title="Prefer to talk now?" />
    </View>
  );
}


function IncidentCentre({notify}) {
 const [form,setForm]=useState({category:'safety',description:'',bookingId:''});
 const [items,setItems]=useState([]);
 const load=()=>api('/incidents/mine').then(setItems).catch(e=>notify(e.message,true));
 useEffect(()=>{load();},[]);
 const submit=()=>api('/incidents','POST',form).then(()=>{notify('Report submitted to the safety team');setForm({category:'safety',description:'',bookingId:''});load();}).catch(e=>notify(e.message,true));
 return <View>
  <View style={s.card}><Text style={s.h2}>Safety & incident report</Text><Text style={s.muted}>Report safety, harassment, service, payment or privacy concerns. For immediate danger in India, call 112.</Text>
   <Input placeholder="Category: safety / harassment / service / payment / privacy / other" value={form.category} onChangeText={v=>setForm({...form,category:v.toLowerCase()})}/>
   <Input placeholder="Booking ID (optional)" value={form.bookingId} onChangeText={v=>setForm({...form,bookingId:v})}/>
   <Input multiline placeholder="Describe what happened (minimum 10 characters)" value={form.description} onChangeText={v=>setForm({...form,description:v})}/>
   <Btn title="Submit report" onPress={submit}/>
  </View>
  <Text style={s.h3}>My reports</Text>
  {items.map(x=><View key={x._id} style={s.card}><Text style={s.supportCardText}>{x.category} • {x.status}</Text><Text style={s.muted}>{fmt(x.createdAt)}</Text></View>)}
 </View>;
}
function HelperPerformance({ notify }) {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const load = () => api('/helper/performance').then(setData).catch(e => setError(e.message));
  useEffect(() => { load(); }, []);
  return (
    <View>
      <View style={s.card}>
        <Text style={s.h2}>My performance</Text>
        {!data && !error && <ActivityIndicator color={C.p} />}
        {error && <Text style={s.earningsText}>{error}</Text>}
        {data && <>
          <Text style={s.price}>{data.ratingCount ? '★ ' + data.ratingAverage.toFixed(2) + ' / 5' : 'Not rated yet'}</Text>
          <Text style={s.muted}>{data.ratingCount} verified booking review{data.ratingCount === 1 ? '' : 's'}</Text>
        </>}
        <Btn kind="alt" title="Refresh performance" onPress={load} />
      </View>
      <Text style={s.h3}>Patient feedback</Text>
      {data?.reviews?.map(review => <View key={review.id} style={s.card}>
        <Text style={s.helperPerformanceText}>{review.rating}/5</Text>
        {!!review.comment && <Text style={s.helperPerformanceText2}>{review.comment}</Text>}
        <Text style={s.muted}>{review.booking?.hospital || 'Completed booking'}{review.booking?.service ? ' • ' + review.booking.service : ''}</Text>
        <Text style={s.muted}>{fmt(review.createdAt)}</Text>
      </View>)}
      {data && data.reviews.length === 0 && <View style={s.card}><Text style={s.muted}>Reviews from completed bookings will appear here.</Text></View>}
    </View>
  );
}

function TrainingCentre({ notify }) {
  const [catalogue, setCatalogue] = useState(null);
  const [selectedId, setSelectedId] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const load = () => api('/helper/training').then(setCatalogue).catch(e => setError(e.message));
  useEffect(() => { load(); }, []);
  const selected = catalogue?.modules?.find(module => module.id === selectedId);
  const submit = async () => {
    if (!selected || answers.length !== selected.questions.length || answers.some(answer => answer == null)) {
      return notify('Please answer every question first', true);
    }
    try {
      setSubmitting(true);
      const result = await api('/helper/training/' + selected.id + '/complete', 'POST', { answers });
      notify(result.passed ? 'Training module passed — ' + result.score + '%' : 'Quiz score: ' + result.score + '%. Review and try again.', !result.passed);
      setSelectedId(null);
      setAnswers([]);
      await load();
    } catch (e) { notify(e.message, true); }
    finally { setSubmitting(false); }
  };
  if (error && !catalogue) return <View style={s.card}><Text style={s.earningsText}>{error}</Text><Btn title="Retry" onPress={load} /></View>;
  if (!catalogue) return <ActivityIndicator color={C.p} style={s.trainingCentreActivityIndicatorView} />;
  if (selected) return (
    <View>
      <Btn kind="alt" small title="‹ All training modules" onPress={() => { setSelectedId(null); setAnswers([]); }} />
      <View style={s.card}>
        <Text style={s.h2}>{selected.title}</Text>
        <Text style={s.muted}>{selected.duration} • Read each lesson, then complete the quiz (80% required)</Text>
        {selected.lessons.map((lesson, index) => <View key={index} style={s.trainingCentreRow}>
          <Text style={s.trainingCentreText}>{index + 1}.</Text>
          <Text style={s.trainingCentreText2}>{lesson}</Text>
        </View>)}
      </View>
      <Text style={s.h3}>Knowledge check</Text>
      {selected.questions.map((question, index) => (
        <View key={index} style={s.card}>
          <Text style={s.trainingCentreText3}>{index + 1}. {question.q}</Text>
          {question.options.map((option, optionIndex) => {
            const active = answers[index] === optionIndex;
            return <TouchableOpacity key={optionIndex} onPress={() => setAnswers(current => {
              const next = [...current];
              next[index] = optionIndex;
              return next;
            })} style={[s.trainingCentreTouchView, active ? s.newBookingTouchOnBox : s.newBookingTouchOffBox]}>
              <Text style={[s.calendarText4, active ? s.supportCardText : s.trainingCentreOffText]}>{active ? '◉ ' : '○ '}{option}</Text>
            </TouchableOpacity>;
          })}
        </View>
      ))}
      <Btn title={submitting ? 'Submitting…' : 'Submit answers'} disabled={submitting || answers.some(answer => answer == null)} onPress={submit} />
    </View>
  );
  return (
    <View>
      <View style={s.card}>
        <Text style={s.h2}>Care Associate Training</Text>
        <Text style={s.muted}>Non-clinical role, privacy, communication and safety essentials.</Text>
        <Text style={s.price}>{catalogue.completed} / {catalogue.total} completed</Text>
        <View style={s.trainingCentreBox}>
          <View style={[s.trainingCentreBox2, dyn.progressWidth(catalogue.completed / Math.max(1, catalogue.total) * 100 + '%')]} />
        </View>
      </View>
      {catalogue.modules.map(module => (
        <View key={module.id} style={s.card}>
          <View style={s.rowBetween}>
            <Text style={s.trainingCentreText4}>{module.title}</Text>
            <Text style={[s.tag, module.progress?.passed ? s.profileOnBox : s.profileOffBox]}>{module.progress?.passed ? 'PASSED' : 'PENDING'}</Text>
          </View>
          <Text style={s.muted}>{module.duration} • {module.questions.length} questions</Text>
          <Text style={s.trainingCentreText5}>{module.summary}</Text>
          {module.progress && <Text style={s.muted}>Last score: {module.progress.score}% • Attempts: {module.progress.attempts}</Text>}
          <Btn kind="alt" title={module.progress?.passed ? 'Review module' : 'Start training'} onPress={() => { setSelectedId(module.id); setAnswers(Array(module.questions.length).fill(null)); }} />
        </View>
      ))}
    </View>
  );
}

function NotificationCentre({ notify, onOpen }) {
  const [items, setItems] = useState([]);
  const [prefs, setPrefs] = useState({ pushEnabled: true, bookingUpdates: true, chatMessages: true, marketing: false });
  const [isPrefsSaving, setPrefsBusy] = useState(false);
  const loadPrefs = () => api('/notification-preferences').then(setPrefs).catch(e => notify(e.message, true));
  const changePref = async (key, value) => {
    try {
      setPrefsBusy(true);
      const next = await api('/notification-preferences', 'PATCH', { [key]: value });
      setPrefs(next);
    } catch (e) {
      notify(e.message, true);
    } finally {
      setPrefsBusy(false);
    }
  };
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const load = async () => {
    try {
      setError('');
      const result = await api('/notifications?limit=60');
      setItems(result.items || []);
      setUnreadCount(Number(result.unreadCount || 0));
    } catch (e) {
      setError(e.message || 'Unable to load notifications');
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => { load(); loadPrefs(); }, []);
  const markRead = async (id) => {
    try {
      await api('/notifications/' + id + '/read', 'PATCH');
      setItems(current => current.map(item => item._id === id ? { ...item, readAt: new Date().toISOString() } : item));
      setUnreadCount(value => Math.max(0, value - 1));
    } catch (e) { notify(e.message, true); }
  };
  const markAllRead = async () => {
    try {
      await api('/notifications/read-all', 'POST');
      setItems(current => current.map(item => ({ ...item, readAt: item.readAt || new Date().toISOString() })));
      setUnreadCount(0);
      notify('All notifications marked as read');
    } catch (e) { notify(e.message, true); }
  };
  const [testing, setTesting] = useState(false);
  const sendTest = async () => {
    try {
      setTesting(true);
      const r = await api('/push-test', 'POST');
      if (r.delivered > 0) notify('Test notification sent. It should arrive on this phone in a few seconds.');
      else if (r.skipped === 'no_device') notify('This phone is not registered for push yet. Allow notifications in phone settings, then reopen the app.', true);
      else if (!r.firebaseConfigured && (r.results || []).some(x => x.provider === 'fcm')) notify('Push is not set up on the server yet (Firebase keys are missing).', true);
      else notify('Push could not be delivered' + (r.results?.[0]?.errorCode ? ' (' + r.results[0].errorCode + ')' : '') + '.', true);
    } catch (e) { notify(e.message || 'Could not send the test notification', true); }
    finally { setTesting(false); }
  };
  const remove = async (id) => {
    try {
      await api('/notifications/' + id, 'DELETE');
      const removed = items.find(item => item._id === id);
      setItems(current => current.filter(item => item._id !== id));
      if (removed && !removed.readAt) setUnreadCount(value => Math.max(0, value - 1));
    } catch (e) { notify(e.message, true); }
  };
  return (
    <View>
      <View style={s.card}>
        <View style={s.rowBetween}>
          <View style={s.authScrollView}>
            <Text style={s.h2}>Notifications</Text>
            <Text style={s.muted}>{unreadCount} unread • latest 60 updates</Text>
          </View>
          <Btn kind="alt" small title="Refresh" onPress={()=>{load();loadPrefs();}} />
        </View>
        <Text style={s.h3}>Push preferences</Text>
        { [["pushEnabled","Push notifications"],["bookingUpdates","Booking updates"],["chatMessages","Chat messages"],["marketing","Product announcements"]].map(([key,label])=><View key={key} style={[s.rowBetween,s.notificationCentreView]}><Text style={s.authScrollView}>{label}</Text><Switch disabled={isPrefsSaving} value={!!prefs[key]} onValueChange={v=>changePref(key,v)} trackColor={{true:C.p}}/></View>)}
        <Btn kind="alt" title={testing ? 'Sending…' : 'Send test notification'} disabled={testing} onPress={sendTest} />
        {!!unreadCount && <Btn title="Mark all as read" onPress={markAllRead} />}
      </View>
      {loading && <ActivityIndicator color={C.p} style={s.notificationCentreActivityIndicatorView} />}
      {!!error && <View style={s.card}><Text style={s.earningsText}>{error}</Text><Btn kind="alt" title="Try again" onPress={load} /></View>}
      {!loading && !error && items.length === 0 && <View style={s.card}>
        <Text style={s.h2}>You're all caught up</Text>
        <Text style={s.muted}>Booking confirmations, status changes and important account updates will appear here.</Text>
      </View>}
      {items.map(item => (
        <View key={item._id} style={[s.card, !item.readAt && s.notificationCentreBox]}>
          <View style={s.rowBetween}>
            <Text style={s.trainingCentreText4}>{!item.readAt ? '● ' : ''}{item.title}</Text>
            <TouchableOpacity onPress={() => remove(item._id)}><Text style={s.notificationCentreView2}>Delete</Text></TouchableOpacity>
          </View>
          <Text style={s.notificationCentreText}>{item.body}</Text>
          <Text style={s.muted}>{fmt(item.createdAt)}</Text>
          {(item.data?.bookingId || (item.data?.screen && item.data.screen !== 'notifications')) && onOpen && <Btn kind="alt" small title="Open" onPress={() => { if (!item.readAt) markRead(item._id); onOpen(item.data); }} />}
          {!item.readAt && <Btn kind="alt" small title="Mark as read" onPress={() => markRead(item._id)} />}
        </View>
      ))}
    </View>
  );
}


// ---------- Booking operations: reschedule, visit checklist and safety ----------
function BookingOperations({ notify, isAssoc }) {
  const [items,setItems]=useState([]),[selected,setSelected]=useState(null),[start,setStart]=useState(''),[end,setEnd]=useState(''),[note,setNote]=useState(''),[visit,setVisit]=useState(null),[busy,setBusy]=useState(false);
  const load=async()=>{try{const rows=await api('/bookings/mine');setItems(rows);if(selected){const latest=rows.find(x=>x._id===selected._id);if(latest)setSelected(latest);}}catch(e){notify(e.message,true);}};
  useEffect(()=>{load();},[]);
  useEffect(()=>{if(!selected)return;api('/bookings/'+selected._id+'/visit').then(v=>{setVisit(v);setNote(v.handoverNote||'');}).catch(e=>setVisit(null));setStart(new Date(selected.startTime).toISOString());setEnd(new Date(selected.endTime).toISOString());},[selected?._id]);
  const reschedule=async()=>{try{setBusy(true);await api('/bookings/'+selected._id+'/reschedule','POST',{startTime:start,endTime:end});notify('Booking rescheduled');await load();}catch(e){notify(e.message,true);}finally{setBusy(false);}};
  const checklist=[['arrival_confirmed','Arrival confirmed'],['identity_confirmed','Patient identity confirmed'],['task_completed','Agreed task completed'],['belongings_returned','Documents and belongings returned'],['handover_completed','Handover completed']];
  const toggle=async(key,checked)=>{try{const r=await api('/bookings/'+selected._id+'/visit/checklist','PATCH',{key,checked});setVisit(v=>({...v,checklist:r.checklist}));}catch(e){notify(e.message,true);}};
  const saveNote=async()=>{try{const r=await api('/bookings/'+selected._id+'/visit/handover','PATCH',{note});setVisit(v=>({...v,handoverNote:r.handoverNote}));notify('Handover saved');}catch(e){notify(e.message,true);}};
  const safety=async(action)=>{try{const r=await api('/bookings/'+selected._id+'/safety-check-'+action,'POST');setVisit(v=>({...v,[action==='in'?'safetyCheckInAt':'safetyCheckOutAt']:action==='in'?r.checkedInAt:r.checkedOutAt}));notify(action==='in'?'Safety check-in saved':'Safety check-out saved');}catch(e){notify(e.message,true);}};
  if(!selected)return <View><View style={s.card}><Text style={s.h2}>{isAssoc?'Visit & safety tools':'Manage your booking'}</Text><Text style={s.muted}>Choose an upcoming or active booking to view its visit workflow.</Text></View>{items.filter(b=>!['cancelled'].includes(b.status)).map(b=><TouchableOpacity key={b._id} style={s.card} onPress={()=>setSelected(b)}><Text style={s.supportCardText}>{b.hospital}</Text><Text style={s.muted}>{b.service} • {fmt(b.startTime)} • {STATUS[b.status]||b.status}</Text><Text style={s.bookingOperationsText}>Open visit tools ›</Text></TouchableOpacity>)}{!items.length&&<Text style={s.muted}>No bookings found.</Text>}</View>;
  const checked=new Set((visit?.checklist||[]).filter(x=>x.checked).map(x=>x.key));
  return <View><Btn kind="alt" title="‹ All bookings" onPress={()=>setSelected(null)}/><BookingCard b={selected} isAssoc={isAssoc}/>
    {!isAssoc&&selected.paymentStatus==='paid'&&['pending','accepted'].includes(selected.status)&&<View style={s.card}>
          <Text style={s.h3}>Reschedule booking</Text>
          <Text style={s.muted}>Fee/rules: free if 24h+ before start; within 24h contact Support. Max 2 changes.</Text>
          <View style={s.chips}>
            <Chip label="Tomorrow 9:00" on={false} onPress={()=>{const d=new Date();d.setDate(d.getDate()+1);d.setHours(9,0,0,0);const e=new Date(d.getTime()+((selected.hours||4)*3600000));setStart(d.toISOString());setEnd(e.toISOString());}}/>
            <Chip label="Day after 9:00" on={false} onPress={()=>{const d=new Date();d.setDate(d.getDate()+2);d.setHours(9,0,0,0);const e=new Date(d.getTime()+((selected.hours||4)*3600000));setStart(d.toISOString());setEnd(e.toISOString());}}/>
          </View>
          <Input placeholder="Start time (ISO)" value={start} onChangeText={setStart}/>
          <Input placeholder="End time (ISO)" value={end} onChangeText={setEnd}/>
          <Btn title={busy?'Saving…':'Confirm reschedule'} disabled={busy} onPress={reschedule}/>
        </View>}
    {isAssoc&&<View style={s.card}><Text style={s.h3}>Visit checklist</Text>{checklist.map(([key,label])=><View key={key} style={[s.rowBetween,s.bookingOperationsView]}><Text style={s.authScrollView}>{label}</Text><Switch value={checked.has(key)} onValueChange={v=>toggle(key,v)} trackColor={{true:C.p}}/></View>)}<Text style={s.h3}>Digital handover</Text><Input placeholder="Non-clinical task summary and items handed over" value={note} onChangeText={setNote} multiline/><Btn title="Save handover" onPress={saveNote}/><Text style={s.h3}>Personal safety</Text><Text style={s.muted}>Record check-in when duty begins and check-out when you leave. For immediate danger, contact local emergency services.</Text><Text style={s.muted}>Check-in: {visit?.safetyCheckInAt?fmt(visit.safetyCheckInAt):'Not recorded'} • Check-out: {visit?.safetyCheckOutAt?fmt(visit.safetyCheckOutAt):'Not recorded'}</Text><View style={s.adminDocumentsRow2}><View style={s.authScrollView}><Btn title="Check in" onPress={()=>safety('in')}/></View><View style={s.authScrollView}><Btn kind="alt" title="Check out" onPress={()=>safety('out')}/></View></View></View>}
    {!isAssoc&&<View style={s.card}><Text style={s.h3}>Visit handover</Text><Text style={s.muted}>{visit?.handoverNote||'Your Care Associate has not added a handover note yet.'}</Text></View>}
  </View>;
}

function ReferralCentre({notify}) {
 const [data,setData]=useState(null);
 const [upi,setUpi]=useState('');
 const [busy,setBusy]=useState(false);
 const load=()=>api('/referrals/mine').then(d=>{setData(d);setUpi(v=>v||d.upiId||'');}).catch(e=>notify(e.message,true));
 useEffect(()=>{load();},[]);
 const share=()=>Share.share({message:'Join Care Associate with my referral code '+(data?.code||'')+'. Enter it during registration.'});
 const withdraw=async()=>{setBusy(true);try{await api('/referrals/withdraw','POST',{upiId:upi.trim()});notify('Withdrawal requested.');await load();}catch(e){notify(e.message,true);}finally{setBusy(false);}};
 const w=data?.withdraw;
 const pending=(data?.withdrawals||[]).some(x=>x.status==='pending');
 return <View>
  <View style={s.card}>
   <Text style={s.h2}>Refer & Earn</Text>
   <Text style={s.muted}>You earn ₹25 every time someone you referred completes a paid booking.</Text>
   <Text style={s.price}>{data?.code||'Loading…'}</Text>
   <Btn title="Share my code" onPress={share} disabled={!data?.code}/>
  </View>
  <View style={s.card}>
   <Text style={s.h3}>Reward balance</Text>
   <Text style={s.price}>₹{Number(data?.referralRewardBalance||0).toFixed(2)}</Text>
   <Text style={s.muted}>Use it on an hourly booking, or withdraw it at ₹1000 or after 30 days.</Text>
   {!!w&&!w.eligible&&!!w.unlockAt&&Number(data.referralRewardBalance)>0&&<Text style={s.muted}>Withdrawal opens on {new Date(w.unlockAt).toLocaleDateString('en-IN')}.</Text>}
   {pending&&<Text style={s.muted}>Your withdrawal is being processed.</Text>}
   {!!w?.eligible&&!pending&&<>
    <Input placeholder="UPI ID (name@bank)" autoCapitalize="none" value={upi} onChangeText={setUpi}/>
    <Btn title={busy?'Requesting…':'Withdraw to UPI'} onPress={withdraw} disabled={busy||!upi.trim()}/>
   </>}
   {(data?.withdrawals||[]).map(x=><View key={x._id} style={s.opt}><Text>₹{x.amount}</Text><Text style={s.muted}>{String(x.status).toUpperCase()}</Text></View>)}
  </View>
  <View style={s.card}>
   <Text style={s.h3}>Your referrals</Text>
   {(data?.items||[]).map(item=><View key={item._id} style={s.opt}><Text>{item.referredUser?.name||'New referral'}</Text><Text style={s.muted}>{item.uses||0} bookings, ₹{item.totalEarned||0} earned</Text></View>)}
   {!!data&&!(data.items||[]).length&&<Text style={s.muted}>No referrals yet.</Text>}
  </View>
 </View>;
}

function MenuIcon({ id, active = false, size = 20, plain = false }) {
  const paths = {
    menu: 'M3 6h18 M3 12h18 M3 18h18',
    logout: 'M10 17l5-5-5-5 M15 12H3 M21 4v16',
    approvals: 'M9 12l2 2 4-4 M12 3l8 3v6c0 5-3.5 8-8 10-4.5-2-8-5-8-10V6z',
    booking: 'M5 4h14v16H5z M8 8h8 M8 12h8 M8 16h5',
    queue: 'M5 4h14v16H5z M8 8h8 M8 12h5 M8 16h8',
    report: 'M6 3h8l4 4v14H6z M14 3v5h5 M9 13h6 M9 17h6',
    accompany: 'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6 M3 20c.5-4 2.5-6 6-6s5.5 2 6 6 M17 9v6 M14 12h6',
    medicine: 'M8 4a4 4 0 0 0-4 4v8a4 4 0 0 0 8 0V8a4 4 0 0 0-8-4 M8 12h4 M16 8h5 M18.5 5.5v5',
    admission: 'M4 5h16v15H4z M8 9h8 M8 13h8 M8 17h4 M12 2v6 M9 5h6',
    insurance: 'M12 3 20 6v6c0 5-3.5 8-8 10-4.5-2-8-5-8-10V6z M8 12l3 3 5-6',
    other: 'M12 5v14 M5 12h14',
    home: 'M3 11 12 3l9 8 M5 10v10h14V10 M9 20v-6h6v6',
    food: 'M4 3v7a3 3 0 0 0 6 0V3 M7 3v17 M16 3v17 M16 3c4 0 5 4 5 8h-5',
    transport: 'M3 7h12v10H3z M15 11h4l3 3v3h-7 M7 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4 M18 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4',
    health: 'M12 21s-8-4.5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6.5-8 11-8 11z M7 12h3l2-3 2 6 2-3h1',
    doctor: 'M8 3v5a4 4 0 0 0 8 0V3 M6 3h4 M14 3h4 M12 12v3a4 4 0 0 0 8 0v-1 M18 18h4',
    blood: 'M12 3s-6 7-6 11a6 6 0 0 0 12 0c0-4-6-11-6-11z M9 15c0 2 1 3 3 3',
    appointment: 'M4 5h16v16H4z M8 3v4 M16 3v4 M4 10h16 M8 14h3 M8 17h6',
    chat: 'M4 5h16v12H9l-5 4z M8 10h8 M8 13h5',
    new: 'M12 5v14 M5 12h14',
    mine: 'M5 4h14v16H5z M8 8h8 M8 12h8 M8 16h5',
    profile: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8 M4 21c.8-4 3.5-6 8-6s7.2 2 8 6',
    help: 'M12 18h.01 M9.1 9a3 3 0 1 1 5.8 1c-.9 1.2-2.9 1.5-2.9 3.5',
    visit: 'M4 5h16v15H4z M8 3v4 M16 3v4 M4 9h16',
    notifications: 'M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9 M10 21h4',
    family: 'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6 M17 11a2.5 2.5 0 1 0 0-5 M3 20c.5-4 2.5-6 6-6s5.5 2 6 6 M15 15c3 0 5 1.5 6 5',
    emergency: 'M12 3 22 21H2z M12 9v5 M12 17h.01',
    safety: 'M12 3 20 6v6c0 5-3.5 8-8 10-4.5-2-8-5-8-10V6z M8 12l3 3 5-6',
    documents: 'M6 3h8l4 4v14H6z M14 3v5h5 M9 12h6 M9 16h6',
    jobs: 'M3 8h18v12H3z M8 8V5h8v3 M3 12h18 M10 12v2h4v-2',
    training: 'M3 6l9-3 9 3-9 3z M6 8v7c4 3 8 3 12 0V8 M21 7v8',
    performance: 'M4 19V5 M4 19h17 M7 15l4-4 3 2 6-7',
    cal: 'M4 5h16v16H4z M8 3v4 M16 3v4 M4 10h16',
    earnings: 'M12 3v18 M17 7c0-2-2-3-5-3S7 5 7 7s2 3 5 4 5 2 5 4-2 4-5 4-5-1-5-3',
    support: 'M4 5h16v12H9l-5 4z M8 10h8 M8 13h5',
    overview: 'M4 4h7v7H4z M14 4h6v4h-6z M14 11h6v9h-6z M4 14h7v6H4z',
    bookings: 'M5 4h14v16H5z M8 8h8 M8 12h8 M8 16h5',
    reports: 'M4 19V5 M4 19h17 M7 15l4-4 3 2 6-7',
    services: 'M12 3v4 M12 17v4 M3 12h4 M17 12h4 M5.6 5.6l2.8 2.8 M15.6 15.6l2.8 2.8 M18.4 5.6l-2.8 2.8 M8.4 15.6l-2.8 2.8 M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8',
    delivery: 'M3 6h18v12H3z M3 7l9 7 9-7',
    staff: 'M12 3 20 6v6c0 5-3.5 8-8 10-4.5-2-8-5-8-10V6z M9 12h6',
    diagnostics: 'M4 12h4l2-5 4 10 2-5h4',
    referrals: 'M16 8a3 3 0 1 0-6 0 3 3 0 0 0 6 0 M4 20c.5-4 2.5-6 6-6 M17 14v6 M14 17h6',
    users: 'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6 M3 20c.5-4 2.5-6 6-6s5.5 2 6 6 M17 8h4 M19 6v4',
    finance: 'M3 6h18v13H3z M3 10h18 M7 15h4',
    payouts: 'M12 3v18 M17 7c0-2-2-3-5-3S7 5 7 7s2 3 5 4 5 2 5 4-2 4-5 4-5-1-5-3',
    incidents: 'M12 3 22 21H2z M12 9v5 M12 17h.01',
    audit: 'M6 3h12v18H6z M9 8h6 M9 12h6 M9 16h4',
    login: 'M10 17l5-5-5-5 M15 12H3 M14 3h6v18h-6',
    register: 'M12 5v14 M5 12h14'
  };
  const d = paths[id] || paths.documents;
  return <View style={[s.menuIcon, !plain && s.menuIconTile, !plain && active && s.menuIconActive]}>
    <Svg width={size} height={size} viewBox="0 0 24 24"><Path d={d} fill="none" stroke={plain ? C.text : C.p} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" /></Svg>
  </View>;
}

const TABS = {
  guest: [['new', 'new', 'Book'], ['emergency', 'emergency', 'Emergency'], ['mine', 'mine', 'My bookings'], ['help', 'help', 'Help'], ['login', 'login', 'Log in'], ['register', 'register', 'Create account'], ['referrals', 'referrals', 'Refer & Earn'], ['profile', 'profile', 'Profile']],
  patient: [['new', 'new', 'Book'], ['mine', 'mine', 'My bookings'], ['referrals', 'referrals', 'Refer & Earn'], ['emergency', 'emergency', 'Emergency'], ['profile', 'profile', 'Profile'], ['visit', 'visit', 'Visit'], ['notifications', 'notifications', 'Alerts'], ['family', 'family', 'Family'], ['safety', 'safety', 'Report'], ['documents', 'documents', 'Documents'], ['help', 'help', 'Help']],
  helper: [['jobs', 'jobs', 'Jobs'], ['mine', 'mine', 'My jobs'], ['referrals', 'referrals', 'Refer & Earn'], ['visit', 'visit', 'Visit'], ['training', 'training', 'Training'], ['performance', 'performance', 'Performance'], ['notifications', 'notifications', 'Alerts'], ['cal', 'mine', 'Calendar'], ['profile', 'profile', 'Profile'], ['earnings', 'earnings', 'Earnings'], ['safety', 'safety', 'Report'], ['documents', 'documents', 'Documents'], ['support', 'support', 'Support']],
};

function AccountDeletion({ user, notify, onDeleted }) {
  const [familyProfiles,setFamilyProfiles]=useState([]);
  const [selectedIds,setSelectedIds]=useState([]);
  const [loading,setLoading]=useState(user?.role==='patient');
  const [loadError,setLoadError]=useState(false);
  const [busy,setBusy]=useState(false);
  useEffect(()=>{
    let active=true;
    if(user?.role!=='patient'){setLoading(false);return ()=>{active=false;};}
    api('/patient/experience').then(data=>{if(active)setFamilyProfiles(data.familyProfiles||[]);})
      .catch(error=>{if(active){setLoadError(true);notify('Could not load family profiles before account deletion: '+error.message,true);}})
      .finally(()=>{if(active)setLoading(false);});
    return ()=>{active=false;};
  },[user?.id]);
  const allSelected=familyProfiles.length===0||familyProfiles.every(item=>selectedIds.includes(String(item._id)));
  const toggle=id=>setSelectedIds(old=>old.includes(String(id))?old.filter(x=>x!==String(id)):[...old,String(id)]);
  const beginDelete=()=>{
    if(loading||busy)return;
    if(!allSelected)return notify('Please tick every saved family member. Account deletion removes all family profiles linked to this account.',true);
    const count=familyProfiles.length;
    Alert.alert('Permanently delete account?','This permanently deletes your Care Associate account'+(count?' and all '+count+' selected family profile(s)':'')+'. Private uploaded documents and account-linked personal data will also be removed. Financial and legally required records may be retained in de-identified form.',[
      {text:'No, keep my account',style:'cancel'},
      {text:'Yes, permanently delete',style:'destructive',onPress:async()=>{
        try{setBusy(true);await api('/me/account','DELETE',{confirm:true,familyProfileIds:selectedIds});notify('Your account and selected family data have been deleted.');await onDeleted?.();}
        catch(error){notify(error.message,true);}finally{setBusy(false);}
      }}
    ]);
  };
  return <View style={s.card}>
    <Text style={[s.h3,s.accountDeletionText]}>Privacy & account deletion</Text>
    <Text style={s.muted}>We store digital account and care-coordination data needed to provide the service. We retain it while your treatment or care is ongoing; after care ends, we aim to delete or anonymise eligible personal data within 30 days. Some booking, payment, safety or legal records may need to be retained for the period required by law or to resolve disputes. Please keep your own hard copies of prescriptions and reports; app records are not a substitute.</Text>
    {user?.role==='patient'&&<>
      <Text style={s.accountDeletionText2}>Family data linked to this account</Text>
      <Text style={s.muted}>Select each family member whose saved profile should be removed. To permanently delete this account, every linked family profile must be selected so no family data is left behind.</Text>
      {loading?<ActivityIndicator color={C.p} style={s.accountDeletionActivityIndicatorView}/>:familyProfiles.map(person=>{
        const checked=selectedIds.includes(String(person._id));
        return <TouchableOpacity key={person._id} accessibilityRole="checkbox" accessibilityState={{checked}} onPress={()=>toggle(person._id)} style={s.accountDeletionTouchRow}>
          <View style={[s.accountDeletionView, checked ? s.accountDeletionOnBox : s.accountDeletionOffBox]}>{checked&&<Text style={s.accountDeletionText3}>✓</Text>}</View>
          <View style={s.authScrollView}><Text style={s.adminText5}>{person.name}</Text><Text style={s.muted}>{person.relation}{person.age?' • '+person.age+' years':''}</Text></View>
        </TouchableOpacity>;
      })}
      {!loading&&familyProfiles.length===0&&<Text style={s.muted}>No saved family profiles are linked to this account.</Text>}
      {!!familyProfiles.length&&<Text style={[s.accountDeletionText4, allSelected ? s.newBookingText9 : s.accountDeletionOffText]}>{selectedIds.length} of {familyProfiles.length} family profiles selected</Text>}
    </>}
    {loadError&&<Text style={s.accountDeletionText5}>Family records could not be loaded. Refresh your profile and try again before deleting.</Text>}
    <Btn kind="danger" title={busy?'Deleting account…':'Delete my account permanently'} disabled={busy||loading||loadError||!allSelected} onPress={beginDelete}/>
    <Text style={s.accountDeletionText6}>This action cannot be undone. Active bookings, pending refunds or unpaid associate payouts must be resolved first.</Text>
  </View>;
}


function EditProfile({ user, setUser, notify }) {
  const [visible,setVisible]=useState(false),[busy,setBusy]=useState(false);
  const [form,setForm]=useState({name:user?.name||'',city:user?.city||'',address:user?.address||'',upiId:user?.upiId||''});
  const [coverage,setCoverage]=useState((user?.hospitalCoverage||[]).map(h=>({hospital:h.name||'',city:h.city||'',address:h.address||''})));
  const change=key=>value=>setForm(old=>({...old,[key]:value}));
  const updateCoverage=(index,key,value)=>setCoverage(old=>old.map((item,i)=>i===index?{...item,[key]:value}:item));
  const field=(label,value,onChange,placeholder,multiline=false)=><View style={s.authView4}><Text style={s.editProfileText}>{label}</Text><TextInput value={value} onChangeText={onChange} placeholder={placeholder} multiline={multiline} style={[s.editProfileFieldText, multiline ? s.editProfileFieldOnView : s.editProfileFieldOffView]} /></View>;
  const save=async()=>{
    if(!form.name.trim()||!form.city.trim())return notify('Please enter your full name and city.',true);
    if(user?.role==='helper'&&(!UPI_RE.test(form.upiId.trim())||!coverage.length||coverage.some(h=>!h.hospital.trim()||!h.city.trim())))return notify('Enter a valid UPI ID and the name and city for every covered hospital.',true);
    try{setBusy(true);const updated=await api('/me/profile','PUT',{name:form.name.trim(),city:form.city.trim(),address:form.address.trim(),...(user?.role==='helper'?{upiId:form.upiId.trim(),hospitalCoverage:coverage.map(h=>({name:h.hospital.trim(),city:h.city.trim(),address:h.address.trim()}))}:{})});setUser(updated);setVisible(false);notify('Profile updated successfully.');}
    catch(e){notify(e.message,true);}finally{setBusy(false);}
  };
  return <><Btn title="Edit profile" onPress={()=>setVisible(true)}/><Modal visible={visible} animationType="slide" onRequestClose={()=>setVisible(false)}><SafeAreaProvider><View style={s.editProfileBox}>
    <View style={s.editProfileRow}><Text style={s.editProfileText2}>Edit profile</Text><Btn small kind="alt" title="Close" onPress={()=>setVisible(false)}/></View>
    <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={s.editProfileScrollView}>
      {field('Full name',form.name,change('name'),'Your full name')}{field('City',form.city,change('city'),'Your city')}{field('Address',form.address,change('address'),'House, street, area and PIN code',true)}
      {user?.role==='helper'&&<>{field('UPI ID',form.upiId,change('upiId'),'name@bank')}<Text style={s.editProfileText4}>Hospital coverage</Text><Text style={s.editProfileText5}>Add every hospital and its city where you accept bookings.</Text>
        {coverage.map((h,index)=><View key={index} style={s.editProfileBox2}><Text style={s.newBookingText5}>Hospital {index+1}</Text>{field('Hospital name',h.hospital,v=>updateCoverage(index,'hospital',v),'e.g. BHU')}{field('City',h.city,v=>updateCoverage(index,'city',v),'e.g. Varanasi')}{field('Hospital address (optional)',h.address,v=>updateCoverage(index,'address',v),'Full hospital address')}{coverage.length>1&&<Btn kind="danger" small title="Remove hospital" onPress={()=>setCoverage(old=>old.filter((_,i)=>i!==index))}/>}</View>)}
        <Btn kind="alt" title="+ Add another hospital" onPress={()=>setCoverage(old=>[...old,{hospital:'',city:'',address:''}])}/><Text style={s.editProfileText6}>Changing UPI details may require admin re-verification. Identity verification and account status cannot be edited here.</Text></>}
      <View style={s.editProfileView}><Btn title={busy?'Saving…':'Save changes'} disabled={busy} onPress={save}/></View><Text style={s.editProfileText7}>Email and mobile number are protected sign-in details. Changing them requires a separate verification process.</Text>
    </ScrollView></View></SafeAreaProvider></Modal></>;
}

function AccountProfile({ user, setUser, onDeleted, notify }) {
  const name = user?.name || 'Care Associate member';
  const initials = name.trim().split(/\\s+/).slice(0, 2).map(part => part[0]?.toUpperCase() || '').join('');
  const roleLabel = user?.role === 'helper' ? 'Care Associate' : 'Patient';
  const InfoRow = ({ icon, label, value }) => value ? (
    <View style={s.accountProfileRow}>
      <View style={s.accountProfileBox}>
        <MenuIcon id={icon} size={18} />
      </View>
      <View style={s.authScrollView}>
        <Text style={s.accountProfileText}>{label}</Text>
        <Text style={s.accountProfileText2}>{value}</Text>
      </View>
    </View>
  ) : null;
  return (
    <View>
      <Text style={s.accountProfileText3}>My profile</Text>
      <Text style={s.accountProfileText4}>Your account details and preferences</Text>
      <View style={s.accountProfileBox2}>
        <View style={s.accountProfileRow2}>
          <View style={s.accountProfileBox3}>
            <Text style={s.accountProfileText5}>{initials || 'CA'}</Text>
          </View>
          <View style={s.authScrollView}>
            <Text style={s.accountProfileText6}>{name}</Text>
            <Text style={s.accountProfileText7}>{roleLabel}</Text>
            <View style={[s.accountProfileView, user?.verified ? s.accountProfileOnBox : s.profileOffBox]}>
              <Text style={[s.accountProfileText8, user?.verified ? s.newBookingText9 : s.accountDeletionOffText]}>{user?.verified ? 'VERIFIED ACCOUNT' : 'ACCOUNT DETAILS'}</Text>
            </View>
          </View>
        </View>
        <Text style={s.accountProfileText9}>CARE ASSOCIATE  •  YOUR TRUSTED CARE PARTNER</Text>
      </View>
      <EditProfile user={user} setUser={setUser} notify={notify} />
      <View style={[s.card, s.accountProfileView2]}>
        <Text style={s.accountProfileText10}>Personal information</Text>
        <InfoRow icon="profile" label="FULL NAME" value={name} />
        <InfoRow icon="support" label="MOBILE NUMBER" value={user?.phone} />
        <InfoRow icon="delivery" label="EMAIL ADDRESS" value={user?.email} />
        <InfoRow icon="overview" label="CITY" value={user?.city} />
        <InfoRow icon="staff" label="ACCOUNT TYPE" value={roleLabel} />
      </View>
      <View style={s.accountProfileRow3}>
        <MenuIcon id="safety" size={18} />
        <Text style={s.accountProfileText11}>Keep your contact details up to date.</Text>
      </View>
      {user?.role==='patient'&&<AccountDeletion user={user} notify={notify} onDeleted={onDeleted}/>}
      
    </View>
  );
}

function HealthBanner({ ok }) {
  if (ok !== false) return null;
  return (
    <View style={[s.card, { backgroundColor: '#fff4e5', marginBottom: 8 }]}>
      <Text style={s.supportCardText}>Service may be slow or offline</Text>
      <Text style={s.muted}>You can still call support or 112. Booking and emergency forms may not save until the API is back.</Text>
      <Btn kind="alt" title={'Call support ' + SUPPORT_PHONES[0]} onPress={() => Linking.openURL('tel:' + SUPPORT_PHONES[0])} />
      <Btn kind="danger" title="Call 112" onPress={() => Linking.openURL('tel:112')} />
    </View>
  );
}

function SkeletonCard() {
  return (
    <View style={[s.card, { opacity: 0.7 }]}>
      <View style={{ height: 14, width: '40%', backgroundColor: C.mute, borderRadius: 4, marginBottom: 8 }} />
      <View style={{ height: 12, width: '70%', backgroundColor: C.mute, borderRadius: 4, marginBottom: 6 }} />
      <View style={{ height: 12, width: '55%', backgroundColor: C.mute, borderRadius: 4 }} />
    </View>
  );
}

function DisclaimerLine() {
  return <Text style={[s.muted, { textAlign: 'center', marginTop: 12, marginBottom: 8 }]}>Not a hospital. Not 112. Non-medical help only.</Text>;
}

function Onboarding({ onDone }) {
  const [step, setStep] = useState(0);
  const slides = [
    { title: 'What we do', body: 'Care Associate arranges non-medical hospital help: queues, reports, companion support, medicine pickup and paperwork. Verified associates assist at the hospital.' },
    { title: 'What we don’t', body: 'We do not provide clinical care, diagnosis or treatment. We are not a hospital and not 112. For life-threatening emergencies in India, call 112 first.' },
    { title: 'Get help in under a minute', body: 'Book hospital help in a few steps, or request ambulance coordination without signing up. Admin typically calls back in 5–15 minutes for urgent requests.' },
  ];
  const slide = slides[step];
  return (
    <View style={{ flex: 1, padding: 20, justifyContent: 'center' }}>
      <Logo size={54} />
      <Text style={[s.h2, { marginTop: 16 }]}>{slide.title}</Text>
      <Text style={[s.muted, { marginTop: 10, lineHeight: 22 }]}>{slide.body}</Text>
      <View style={[s.chips, { marginTop: 20 }]}>
        {slides.map((_, i) => <View key={i} style={{ width: 8, height: 8, borderRadius: 4, marginRight: 6, backgroundColor: i === step ? C.p : C.mute }} />)}
      </View>
      <View style={{ marginTop: 24 }}>
        {step < slides.length - 1 ? (
          <Btn title="Next" onPress={() => setStep(step + 1)} />
        ) : (
          <Btn title="Continue" onPress={onDone} />
        )}
        {step < slides.length - 1 && <Btn kind="alt" title="Skip" onPress={onDone} />}
      </View>
      <DisclaimerLine />
    </View>
  );
}

function Root() {
  const insets = useSafeAreaInsets();
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);
  const [tab, setTab] = useState(null);
  const [toast, setToast] = useState(null);
  const [auth, setAuth] = useState(() => {
    if (Platform.OS !== 'web' || typeof window === 'undefined') return null;
    const requested = new URLSearchParams(window.location.search).get('auth');
    return requested === 'login' || requested === 'register' ? { mode: requested, reason: '' } : null;
  }); // null | { mode, reason }
  const [pendingBook, setPendingBook] = useState(false);
  const [resume, setResume] = useState(0);
  const [repeatBooking, setRepeatBooking] = useState(null);
  const [servicePage, setServicePage] = useState(null);
  const [selectedService, setSelectedService] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [pendingOpen, setPendingOpen] = useState(null);
  const [openBookingId, setOpenBookingId] = useState(null);
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [serverDown, setServerDown] = useState(false);
  const notify = (m, bad) => { setToast({ m, bad }); setTimeout(() => setToast(null), 4000); };

  useEffect(() => {
    (async () => {
      try {
        const t = await AsyncStorage.getItem('token');
        if (t) { TOKEN = t; const current = await api('/me'); if (current?.role === 'admin') { TOKEN = ''; await AsyncStorage.removeItem('token'); setUser(null); } else setUser(current); }
      } catch (e) { TOKEN = ''; await AsyncStorage.removeItem('token'); }
      try {
        const seen = await AsyncStorage.getItem('ca_onboarded');
        if (!seen) setShowOnboarding(true);
      } catch (e) {}
      try {
        const ok = await checkServerHealth();
        setServerDown(!ok);
      } catch (e) { setServerDown(true); }
      setReady(true);
    })();
  }, []);

  useEffect(() => {
    const id = setInterval(async () => {
      const ok = await checkServerHealth();
      setServerDown(!ok);
    }, 60000);
    return () => clearInterval(id);
  }, []);

  // Push registration. Android registers its native Firebase (FCM) token; iOS keeps using an Expo push token.
  useEffect(() => {
    if (!user || !['patient', 'helper'].includes(user.role)) return undefined;
    let active = true;
    const registerFcm = async (deviceToken) => {
      const previous = await AsyncStorage.getItem('fcmPushToken');
      await api('/push-token', 'POST', { fcmToken: deviceToken });
      await AsyncStorage.setItem('fcmPushToken', deviceToken);
      if (previous && previous !== deviceToken) await api('/push-token', 'DELETE', { fcmToken: previous }).catch(() => {});
      // Older builds registered an Expo token for this phone; remove it so each alert arrives only once.
      const legacy = await AsyncStorage.getItem('expoPushToken');
      if (legacy) { await api('/push-token', 'DELETE', { expoPushToken: legacy }).catch(() => {}); await AsyncStorage.removeItem('expoPushToken'); }
    };
    (async () => {
      if (Platform.OS === 'android') await Notifications.setNotificationChannelAsync('booking-updates', { name: 'Booking updates', importance: Notifications.AndroidImportance.HIGH, vibrationPattern: [0, 250, 250, 250] });
      const permission = await Notifications.getPermissionsAsync();
      let status = permission.status;
      if (status !== 'granted') status = (await Notifications.requestPermissionsAsync()).status;
      if (status !== 'granted') return;
      if (Platform.OS === 'android') {
        const device = await Notifications.getDevicePushTokenAsync();
        if (active && device?.data) await registerFcm(String(device.data));
        return;
      }
      const projectId = Constants.expoConfig?.extra?.eas?.projectId || Constants.easConfig?.projectId;
      if (!projectId) { console.warn('Set extra.eas.projectId to enable iOS push notifications.'); return; }
      const token = (await Notifications.getExpoPushTokenAsync({ projectId })).data;
      if (active && token) { await AsyncStorage.setItem('expoPushToken', token); await api('/push-token', 'POST', { expoPushToken: token }); }
    })().catch((e) => console.warn('Push registration:', e.message));
    // Firebase rotates device tokens now and then; keep the server up to date.
    const refresh = Platform.OS === 'android' ? Notifications.addPushTokenListener((t) => { if (t?.data) registerFcm(String(t.data)).catch(() => {}); }) : null;
    return () => { active = false; refresh?.remove(); };
  }, [user?.id]);

  // Tapping a notification (app closed, in background, or open) opens the matching screen.
  const lastResponse = Notifications.useLastNotificationResponse();
  const handledResponse = useRef('');
  useEffect(() => {
    if (!lastResponse) return;
    const key = lastResponse.notification.request.identifier + ':' + lastResponse.actionIdentifier;
    if (handledResponse.current === key) return;
    handledResponse.current = key;
    const content = lastResponse.notification.request.content?.data || {};
    const remote = lastResponse.notification.request.trigger?.remoteMessage?.data || {};
    setPendingOpen({ ...remote, ...content });
  }, [lastResponse]);
  useEffect(() => {
    if (!pendingOpen || !user) return;
    const { screen, bookingId } = pendingOpen;
    setPendingOpen(null);
    const helper = user.role === 'helper';
    let target = 'notifications';
    if (screen === 'bookings' || screen === 'chat' || (!screen && bookingId)) target = 'mine';
    else if (screen === 'jobs') target = helper ? 'jobs' : 'mine';
    else if (screen === 'documents') target = 'documents';
    else if (screen === 'profile') target = 'profile';
    else if (screen === 'referrals') target = 'referrals';
    else if (screen === 'support-ticket') target = helper ? 'support' : 'help';
    else if (screen === 'emergency-history') target = helper ? 'notifications' : 'emergency';
    setServicePage(null);
    setMenuOpen(false);
    setOpenBookingId(target === 'mine' && bookingId ? String(bookingId) : null);
    setTab(target);
  }, [pendingOpen, user]);

  const openAuth = (mode = 'login', reason = '') => setAuth({ mode, reason });
  const requireLogin = (reason) => { setPendingBook(true); openAuth('login', reason); };
  const clearWebAuthRoute = () => {
    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.delete('auth');
      window.history.replaceState({}, '', url.pathname + url.search + url.hash);
    }
  };
  const onLogin = (u) => {
    if (u?.role === 'admin') {
      notify('Admin accounts are managed on the web dashboard, not in the mobile app.', true);
      return;
    }
    clearWebAuthRoute();
    setUser(u);
    setAuth(null);
    setServicePage(null);
    setSelectedService(null);
    // Land on the home tab for this role only — never keep a previous role's tab.
    setTab(u?.role === 'helper' ? 'jobs' : 'new');
    if (pendingBook && u.role === 'patient') setResume((r) => r + 1);
    else setPendingBook(false);
    if (u?.role === 'helper') setPendingBook(false);
  };

  const toastEl = toast && <View style={[s.toast, dyn.toastTop(insets.top + 70), toast.bad && s.rootBox]}><Text style={s.calendarOnText}>{toast.m}</Text></View>;

  if (!ready) return <View style={[s.screen, s.rootView]}><Logo size={90} /><ActivityIndicator style={s.editProfileView} size="large" color={C.p} /></View>;

  if (showOnboarding) {
    return (
      <SafeAreaProvider>
        <View style={[s.screen, { paddingTop: 24 }]}>
          <Onboarding onDone={async () => {
            try { await AsyncStorage.setItem('ca_onboarded', '1'); } catch (e) {}
            setShowOnboarding(false);
          }} />
        </View>
      </SafeAreaProvider>
    );
  }

  const role = user ? user.role : 'guest';
  const tabs = TABS[role] || TABS.guest;
  const cur = tab && tabs.some((t) => t[0] === tab && t[0] !== 'login') ? tab : tabs[0][0];
  const logout = async () => {
    setMenuOpen(false);
    try {
      const [fcmToken, expoToken] = await Promise.all([AsyncStorage.getItem('fcmPushToken'), AsyncStorage.getItem('expoPushToken')]);
      if (fcmToken) await api('/push-token', 'DELETE', { fcmToken }).catch(() => {});
      if (expoToken) await api('/push-token', 'DELETE', { expoPushToken: expoToken }).catch(() => {});
    } finally {
      TOKEN = '';
      await AsyncStorage.multiRemove(['token', 'expoPushToken', 'fcmPushToken']).catch(() => {});
      setUser(null); setTab(null); setAuth(null); setPendingBook(false); setPendingOpen(null); setOpenBookingId(null);
    }
  };
  const onTab = (id) => {
    setMenuOpen(false);
    setServicePage(null);
    if (id === 'login' || (id === 'profile' && !user)) { setPendingBook(false); openAuth('login'); }
    else if (id === 'register') { setPendingBook(false); openAuth('register'); }
    else setTab(id);
  };

  if (auth) {
    return (
      <View style={[s.screen, s.rootBox2]}>
        <StatusBar style="dark" />
        <KeyboardAvoidingView style={s.authScrollView} behavior="padding">
          <Auth key={auth.mode} initialMode={auth.mode} reason={auth.reason} notify={notify} onLogin={onLogin}
            onClose={() => { clearWebAuthRoute(); setAuth(null); setPendingBook(false); }} />
        </KeyboardAvoidingView>
        {toastEl}
      </View>
    );
  }

  return (
    <View style={s.screen}>
      <StatusBar style="dark" />
      <ServerHealthBanner down={serverDown} />
      <View style={[s.header, dyn.headerInset(insets.top + 10)]}>
        <View style={s.headerTop}>
          <View style={s.headerBrand}>
            <Logo size={38} />
            <View style={s.rootView2}>
              <Text style={s.rootText}>Care Associate</Text>
              <Text style={s.rootText2}>{user ? `${user.name} • ${user.role === 'helper' ? ROLE_NAME : 'Patient'}` : 'Hospital assistance, made simple'}</Text>
              
            </View>
          </View>
          <TouchableOpacity accessibilityRole="button" accessibilityLabel="Open navigation menu" onPress={() => setMenuOpen(true)} style={s.hamburgerButton}>
            <MenuIcon id="menu" size={22} />
          </TouchableOpacity>
        </View>
        {Platform.OS === 'web' && (
          <View accessibilityRole="navigation">
            {tabs.filter(([id]) => id !== 'login' && id !== 'register').map(([id, icon, label]) => (
              <TouchableOpacity key={id} accessibilityRole="button" onPress={() => onTab(id)} style={[s.webNavItem, cur === id && s.webNavItemActive]}>
                <MenuIcon id={id} active={cur === id} size={17} />
                <Text style={[s.webNavLabel, cur === id && s.webNavLabelActive]}>{label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}
        {Platform.OS === 'web' && !user && <View style={s.guestAuthRow}>
          <TouchableOpacity accessibilityRole="button" onPress={() => openAuth('login')} style={s.guestAuthButton}><Text style={s.guestAuthText}>Log in</Text></TouchableOpacity>
          <TouchableOpacity accessibilityRole="button" onPress={() => openAuth('register')} style={[s.guestAuthButton, s.guestRegisterButton]}><Text style={[s.guestAuthText, s.calendarOnText]}>Create account</Text></TouchableOpacity>
        </View>}
        {servicePage && <TouchableOpacity onPress={() => setServicePage(null)} style={s.backLink}><Text style={s.rootText3}>‹ Back</Text></TouchableOpacity>}
      </View>
      {toastEl}
      <KeyboardAvoidingView style={s.authScrollView} behavior="padding">
        <ScrollView style={s.authScrollView} contentContainerStyle={s.rootScrollView} keyboardShouldPersistTaps="handled">
          
          {servicePage && (role === 'guest' || role === 'patient') ? <ServiceDetail serviceId={servicePage} onBack={() => setServicePage(null)} onContinue={(id) => { setSelectedService(id); setServicePage(null); setTab('new'); }} /> : (role === 'guest' || role === 'patient') && (
            // NewBooking stays mounted (hidden) so a guest does not lose the form while logging in
            <>
              <View style={cur === 'new' ? null : s.rootView3}>
                <NewBooking user={user} notify={notify} requireLogin={requireLogin} resume={resume} repeatBooking={repeatBooking} selectedService={selectedService} onOpenService={setServicePage} onOpenEmergency={() => setTab('emergency')} done={() => { setRepeatBooking(null); setTab('mine'); }} />
              </View>
              {cur === 'visit' && <BookingOperations notify={notify} isAssoc={false} />}
              {cur === 'mine' && (user
                ? <MyBookings notify={notify} tick={cur} onRepeat={(b) => { setRepeatBooking(b); setTab('new'); }} openBookingId={openBookingId} onOpened={() => setOpenBookingId(null)} />
                : <LoginPrompt onLogin={() => openAuth('login')} onRegister={() => openAuth('register')} />)}
              {cur === 'family' && <PatientCentre notify={notify} />}
              {cur === 'documents' && role === 'patient' && <DocumentVault notify={notify} />}
              {cur === 'emergency' && <EmergencyCentre notify={notify} user={user} openAuth={openAuth} />}
              {cur === 'safety' && <IncidentCentre notify={notify} />}
              {cur === 'help' && (user ? <SupportCentre notify={notify} /> : <Help />)}
            </>
          )}
          {user && cur === 'notifications' && <NotificationCentre notify={notify} onOpen={setPendingOpen} />}
          {role === 'helper' && cur === 'visit' && <BookingOperations notify={notify} isAssoc />}
          {cur === 'referrals' && (['patient','helper'].includes(role)
            ? <ReferralCentre notify={notify} />
            : <LoginPrompt onLogin={() => openAuth('login')} onRegister={() => openAuth('register')} />)}
          {role === 'helper' && cur === 'support' && <SupportCentre notify={notify} />}
          {role === 'helper' && cur === 'documents' && <DocumentVault notify={notify} />}
          {role === 'helper' && !['notifications','support','documents','visit','referrals'].includes(cur) && <Associate user={user} setUser={setUser} notify={notify} tab={cur} onLogout={logout} openBookingId={openBookingId} onBookingOpened={() => setOpenBookingId(null)} />}
          {role === 'patient' && cur === 'profile' && <AccountProfile user={user} setUser={setUser} onDeleted={logout} notify={notify} />}
        </ScrollView>
      </KeyboardAvoidingView>
      <View style={[s.bottomNav, dyn.navBottom(Math.max(insets.bottom, 8))]}>
        {(role === 'helper'
          ? [['jobs', 'Home', 'Home'], ['mine', 'Booking System', 'Booking System'], ['profile', 'Profile', 'Profile']]
          : [['new', 'Home', 'Home'], ['mine', 'Booking System', 'Booking System'], ['profile', 'Profile', 'Profile']]
        ).map(([id, icon, label]) => (
          <TouchableOpacity key={id} accessibilityRole="button" onPress={() => onTab(id)} style={s.bottomNavItem}>
            <MenuIcon id={id} active={cur === id} size={19} />
            <Text style={[s.bottomNavLabel, cur === id && s.bottomNavLabelActive]}>{label}</Text>
            {cur === id && <View style={s.bottomNavIndicator} />}
          </TouchableOpacity>
        ))}
      </View>
      <Modal
        visible={!auth && menuOpen}
        transparent
        animationType="fade"
        statusBarTranslucent
        onRequestClose={() => setMenuOpen(false)}
      >
        <View style={s.drawerBackdrop}>
          <TouchableOpacity style={StyleSheet.absoluteFillObject} activeOpacity={1} onPress={() => setMenuOpen(false)} />
          <View style={[s.drawer, dyn.drawerInsets(insets.top + 12, insets.bottom + 12)]}>
            <View style={s.drawerHeader}>
              <View style={s.drawerBrand}>
                <Logo size={48} />
                <View style={s.rootView4}>
                  <Text style={s.drawerTitle}>Care Associate</Text>
                  <Text style={s.muted}>{user ? user.name + ' • ' + (user.role === 'helper' ? ROLE_NAME : 'Patient') : 'Hospital assistance, made simple'}</Text>
                </View>
              </View>
              <TouchableOpacity accessibilityRole="button" accessibilityLabel="Close menu" onPress={() => setMenuOpen(false)} style={s.drawerClose}>
                <Text style={s.rootText4}>×</Text>
              </TouchableOpacity>
            </View>
            <ScrollView
              style={s.rootScrollView2}
              contentContainerStyle={s.rootScrollView3}
              showsVerticalScrollIndicator={false}
            >
              {tabs.filter((_, index) => index % 2 === 0).map((item, rowIndex) => {
                const firstIndex = rowIndex * 2;
                const rowItems = [tabs[firstIndex], tabs[firstIndex + 1]].filter(Boolean);
                return (
                  <View key={item[0]} style={s.rootRow}>
                    {rowItems.map(([id, icon, label]) => (
                      <TouchableOpacity
                        key={id}
                        accessibilityRole="button"
                        accessibilityLabel={label}
                        activeOpacity={0.82}
                        style={[s.drawerMenuItem, s.rootTouchView, cur === id && s.drawerMenuItemActive]}
                        onPress={() => onTab(id)}
                      >
                        <MenuIcon id={id} size={23} />
                        <Text numberOfLines={2} style={[s.drawerMenuLabel, cur === id && s.drawerMenuLabelActive]}>{label}</Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                );
              })}
            </ScrollView>
            {user && <TouchableOpacity accessibilityRole="button" style={s.drawerLogout} onPress={logout}>
              <MenuIcon id="logout" size={18} /><Text style={s.rootText5}>Log out</Text>
            </TouchableOpacity>}
            <View style={[s.bottomNav, dyn.sheetBottom(Math.max(insets.bottom, 8))]}>
              {(role === 'helper'
          ? [['jobs', 'Home', 'Home'], ['mine', 'Booking System', 'Booking System'], ['profile', 'Profile', 'Profile']]
          : [['new', 'Home', 'Home'], ['mine', 'Booking System', 'Booking System'], ['profile', 'Profile', 'Profile']]
        ).map(([id, icon, label]) => (
                <TouchableOpacity key={id} accessibilityRole="button" onPress={() => onTab(id)} style={s.bottomNavItem}>
                  <MenuIcon id={id} active={cur === id} size={19} />
                  <Text style={[s.bottomNavLabel, cur === id && s.bottomNavLabelActive]}>{label}</Text>
                  {cur === id && <View style={s.bottomNavIndicator} />}
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>
      </Modal>

    </View>
  );
}

class AppErrorBoundary extends React.Component {
  constructor(props) { super(props); this.state = { hasError: false, message: '' }; }
  static getDerivedStateFromError(error) { return { hasError: true, message: error?.message || 'Unexpected app error' }; }
  componentDidCatch(error, info) { console.error('Care Associate render error:', error, info?.componentStack); if(TOKEN) api('/client-diagnostics','POST',{message:error?.message||'Unexpected app error',stack:error?.stack||'',componentStack:info?.componentStack||'',platform:Platform.OS,appVersion:Constants.expoConfig?.version||''}).catch(()=>{}); }
  render() {
    if (this.state.hasError) {
      return (
        <View style={s.appBox}>
          <Logo size={76} />
          <Text style={s.appText}>We hit a screen error</Text>
          <Text style={s.appText2}>Please reopen the screen. If the issue continues, contact support.</Text>
          
          <TouchableOpacity onPress={() => this.setState({ hasError: false, message: '' })} style={s.appTouchBox}>
            <Text style={s.appText3}>Try again</Text>
          </TouchableOpacity>
        </View>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  return <AppErrorBoundary><SafeAreaProvider><Root /></SafeAreaProvider></AppErrorBoundary>;
}

// ---------- Styles ----------
