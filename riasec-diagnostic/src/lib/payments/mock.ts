import { CheckoutParams, CheckoutResult, PaymentProvider } from "./types";

/**
 * ספק סליקה מדומה - לבדיקות מקומיות בלבד (PAYMENT_PROVIDER=mock, ברירת המחדל).
 * במקום לפנות לטרנזילה האמיתית, מפנה לדף פנימי עם כפתור "שלם עכשיו (מצב בדיקה)"
 * שמדמה תשלום מוצלח מיידית. אסור להשתמש בזה בסביבת אמת.
 */
export function createMockProvider(): PaymentProvider {
  return {
    name: "mock",
    buildCheckout(params: CheckoutParams): CheckoutResult {
      const query = new URLSearchParams({ paymentId: params.paymentId, token: params.token });
      return {
        checkoutUrl: `/pay/${params.paymentId}/mock?${query.toString()}`,
        embeddable: false,
      };
    },
  };
}
