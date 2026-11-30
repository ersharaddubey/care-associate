let callbacks = {};
let sdkPromise;
function loadSdk() {
  if (window.Cashfree) return Promise.resolve();
  sdkPromise = sdkPromise || new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = 'https://sdk.cashfree.com/js/v3/cashfree.js';
    s.onload = resolve;
    s.onerror = () => { sdkPromise = null; reject(new Error('Could not load Cashfree checkout')); };
    document.head.appendChild(s);
  });
  return sdkPromise;
}
export const CFPaymentGatewayService = {
  setCallback(cb) { callbacks = cb || {}; },
  removeCallback() { callbacks = {}; },
  async doWebPayment(session) {
    const { onVerify, onError } = callbacks;
    try {
      await loadSdk();
      const cashfree = window.Cashfree({ mode: session.environment === 'PRODUCTION' ? 'production' : 'sandbox' });
      const result = await cashfree.checkout({ paymentSessionId: session.payment_session_id, redirectTarget: '_modal' });
      if (result?.error) onError?.(result.error, session.order_id);
      else onVerify?.(session.order_id);
    } catch (e) {
      onError?.({ message: e.message }, session.order_id);
    }
  },
};