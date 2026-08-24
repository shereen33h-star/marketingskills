export function getAppBaseUrl(): string {
  return process.env.APP_BASE_URL?.replace(/\/$/, "") ?? "http://localhost:3000";
}

export function getDiagnosisPriceIls(): number {
  const raw = process.env.DIAGNOSIS_PRICE_ILS;
  const parsed = raw ? Number(raw) : NaN;
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 150;
}

/**
 * כתובות ה-callback שאנחנו שולחים לספק הסליקה נושאות את ה-token בעצמן (query param
 * שאנחנו יצרנו ושמרנו ב-DB) - כך שאנחנו לא תלויים בשדות "מותאמים אישית" של הספק
 * כדי לדעת לאיזה תשלום שייכת הקריאה החוזרת.
 */
export function buildCallbackUrls(paymentId: string, token: string) {
  const base = getAppBaseUrl();
  const qs = `paymentId=${encodeURIComponent(paymentId)}&token=${encodeURIComponent(token)}`;
  return {
    successUrl: `${base}/pay/${paymentId}/success?${qs}`,
    failUrl: `${base}/pay/${paymentId}/fail?${qs}`,
    notifyUrl: `${base}/api/payments/notify?${qs}`,
  };
}
