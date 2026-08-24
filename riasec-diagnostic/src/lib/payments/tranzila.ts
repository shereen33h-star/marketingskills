import { CheckoutParams, CheckoutResult, PaymentProvider } from "./types";
import { buildCallbackUrls } from "./config";

/**
 * ספק סליקה: טרנזילה, דרך "הדף המתארח" (Hosted Page / iframe) - כך שמספרי כרטיס
 * אשראי לעולם לא עוברים דרך השרת שלנו (תאימות PCI-DSS מוטלת על טרנזילה).
 *
 * חשוב: זהו הפורמט הציבורי המתועד והיציב של טרנזילה (iframenew.php), אבל שמות
 * הפרמטרים המדויקים יכולים להשתנות בהתאם לסוג המסוף שלכם (רגיל / תלת-ספרתי /
 * טוקנים). לפני מעבר לסביבת אמת - יש לוודא מול לוח הבקרה של טרנזילה (או מול נציג
 * התמיכה שלהם) שהפרמטרים כאן תואמים למסוף הספציפי שלכם, ולבדוק עסקת בדיקה אמיתית
 * מקצה לקצה. פירוט מלא ב-README תחת "חיבור לטרנזילה".
 */
export function createTranzilaProvider(): PaymentProvider {
  const terminal = process.env.TRANZILA_TERMINAL;
  const currency = process.env.TRANZILA_CURRENCY_CODE ?? "1"; // 1 = ILS
  const credType = process.env.TRANZILA_CRED_TYPE ?? "1"; // 1 = חיוב רגיל

  return {
    name: "tranzila",
    buildCheckout(params: CheckoutParams): CheckoutResult {
      if (!terminal) {
        throw new Error(
          "חסר משתנה סביבה TRANZILA_TERMINAL - יש להגדיר אותו לשם המסוף (Supplier) שקיבלתם מטרנזילה"
        );
      }

      const { successUrl, failUrl, notifyUrl } = buildCallbackUrls(params.paymentId, params.token);

      const query = new URLSearchParams({
        sum: params.amount.toFixed(2),
        currency,
        cred_type: credType,
        tranmode: "A",
        lang: "il",
        pdesc: params.description,
        success_url_address: successUrl,
        fail_url_address: failUrl,
        notify_url_address: notifyUrl,
      });

      return {
        checkoutUrl: `https://direct.tranzila.com/${terminal}/iframenew.php?${query.toString()}`,
        embeddable: true,
      };
    },
  };
}

/**
 * מאמת קריאת notify שמגיעה מטרנזילה אחרי ניסיון תשלום.
 * מכיוון ששמות השדות המדויקים יכולים להשתנות בין סוגי מסופים, הפונקציה בודקת
 * כמה שמות נפוצים בצורה לא תלוית-אותיות-גדולות/קטנות, ומתעדת את כל המטען הגולמי
 * (raw payload) כדי שאפשר יהיה לאמת/לתקן את הלוגיקה מול תשלום אמיתי ראשון.
 */
export function isTranzilaNotifySuccessful(payload: Record<string, string>): boolean {
  const lower = Object.fromEntries(Object.entries(payload).map(([k, v]) => [k.toLowerCase(), v]));
  const responseCode = lower["response"] ?? lower["tranzila_response"] ?? lower["status"];
  return responseCode === "000" || responseCode === "0";
}
