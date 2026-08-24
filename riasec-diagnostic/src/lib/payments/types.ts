export interface CheckoutParams {
  paymentId: string;
  token: string;
  amount: number;
  currency: string;
  description: string;
}

export interface CheckoutResult {
  /** כתובת שאליה יש להפנות/להטמיע (iframe) את המשתמש כדי לשלם */
  checkoutUrl: string;
  /** true אם מדובר בכתובת שניתן להטמיע ב-iframe (כמו הדף המתארח של טרנזילה) */
  embeddable: boolean;
}

export interface PaymentProvider {
  name: string;
  buildCheckout(params: CheckoutParams): CheckoutResult;
}
