// Single theme file for the whole app (React Native equivalent of one theme.css).
// Véora-inspired lavender fashion palette: soft purple actions, deep navy ink,
// pale lilac canvas, large soft blobs, premium rounded cards & pill buttons.
import { StyleSheet } from 'react-native';

const C = {
  // Brand (matched to Véora-style soft fashion UI)
  p: '#6F4FD6',          // primary purple (buttons, active states)
  pDark: '#28224E',      // deep navy-plum (hero panels, toast, titles)
  accent: '#8B6FE8',     // bright accent
  lilac: '#BBA6F5',      // light purple on dark surfaces
  pSoft: '#EFE9FF',      // soft lavender tint (chips, tags, icon tiles)
  pLine: '#DDD4FB',
  // Surfaces – airy, almost-white with soft lilac
  bg: '#F7F6FE',         // app canvas
  card: '#FFFFFF',
  ice: '#F2F0FC',        // input / tile fill
  line: '#E6E1F5',
  blob: '#E6DEFA',       // background pattern
  blobDeep: '#D8CCF7',
  // Text
  text: '#1A1535',
  textSoft: '#4A4468',
  mute: '#6E688C',
  faint: '#9C96B8',
  disabled: '#CDC7E0',
  onDarkMute: '#D5CBF5',
  lineOnDark: '#4F427F',
  // Status
  err: '#D9534F',
  danger: '#B91C1C',
  dangerDeep: '#991B1B',
  errSoft: '#FEE2E2',
  ok: '#15803D',
  success: '#16A075',
  okSoft: '#DCFCE7',
  warn: '#B45309',
  warnDeep: '#8A5A00',
  warnSoft: '#FEF3C7',
  warnLine: '#F5D99A',
  orange: '#9A3412',
  orangeSoft: '#FFF1E6',
  orangeLine: '#FED7AA',
  sale: '#D9532F',
  amber: '#F5B83D',
  amberSoft: '#FDF1D6',
  cyanSoft: '#CFFAFE',
  violetSoft: '#E8E0FD',
  // Effects
  shadow: '#28224E',
  glassWhite: 'rgba(255,255,255,0.75)',
  glassTint: 'rgba(239,233,255,0.55)',
  scrim: 'rgba(24,18,50,0.42)',
  overlay: 'rgba(247,246,254,0.98)',
};

const STATUS_BG = {
  awaiting_payment: C.orangeSoft, pending: C.warnSoft, accepted: C.pSoft, on_the_way: C.cyanSoft,
  ongoing: C.violetSoft, completed: C.okSoft, cancelled: C.errSoft,
};

const shadow = {
  shadowColor: C.shadow,
  shadowOpacity: 0.06,
  shadowRadius: 16,
  shadowOffset: { width: 0, height: 6 },
  elevation: 2,
};

const glass = {
  backgroundColor: C.card,
  borderWidth: 1,
  borderColor: C.line,
  ...shadow,
};

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: C.bg },
  header: {
    backgroundColor: C.card,
    paddingHorizontal: 18,
    paddingTop: 8,
    paddingBottom: 14,
    flexDirection: 'column',
    alignItems: 'stretch',
    borderBottomLeftRadius: 26,
    borderBottomRightRadius: 26,
    borderBottomWidth: 1,
    borderColor: C.line,
    ...shadow,
    elevation: 3,
  },
  // Background pattern: large soft lavender blobs (Véora-style airy fashion feel)
  backdrop: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, overflow: 'hidden' },
  blobTop: { position: 'absolute', width: 380, height: 380, borderRadius: 190, backgroundColor: C.blob, top: -20, right: -160, opacity: 0.9 },
  blobTopSmall: { position: 'absolute', width: 150, height: 150, borderRadius: 75, backgroundColor: C.blobDeep, top: 180, right: -50, opacity: 0.55 },
  blobMiddle: { position: 'absolute', width: 280, height: 280, borderRadius: 140, backgroundColor: C.blob, top: '46%', left: -160, opacity: 0.75 },
  blobBottom: { position: 'absolute', width: 340, height: 340, borderRadius: 170, backgroundColor: C.blob, bottom: -130, right: -100, opacity: 0.65 },
