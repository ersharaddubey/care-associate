import { Linking as RNWLinking } from 'react-native-web';
export * from 'react-native-web';
export const Alert = {
  alert(title, message, buttons) {
    const text = [title, message].filter(Boolean).join('\\n\\n');
    const list = Array.isArray(buttons) ? buttons : [];
    if (list.length <= 1) { window.alert(text); list[0]?.onPress?.(); return; }
    const cancel = list.find((b) => b.style === 'cancel');
    const action = list.find((b) => b !== cancel) || list[0];
    if (window.confirm(text)) action.onPress?.(); else cancel?.onPress?.();
  },
};
export const Linking = {
  ...RNWLinking,
  openURL(url) {
    if (/^(tel|mailto|sms):/i.test(url)) { window.location.href = url; return Promise.resolve(); }
    window.open(url, '_blank', 'noopener'); return Promise.resolve();
  },
};
export const TurboModuleRegistry = { get: () => null, getEnforcing: () => ({}) };
export const codegenNativeComponent = () => () => null;