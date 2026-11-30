export const CFEnvironment = { SANDBOX: 'SANDBOX', PRODUCTION: 'PRODUCTION' };
export class CFSession {
  constructor(paymentSessionId, orderId, environment) {
    this.payment_session_id = paymentSessionId;
    this.order_id = orderId;
    this.environment = environment;
  }
}