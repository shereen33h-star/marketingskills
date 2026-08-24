import { NextRequest, NextResponse } from "next/server";
import { recordPaymentOutcome } from "@/lib/payments/service";
import { isTranzilaNotifySuccessful } from "@/lib/payments/tranzila";

/**
 * נקודת ה-notify (server-to-server) שטרנזילה קוראת לה אחרי ניסיון תשלום. זהו מקור
 * האמת היחיד לסימון תשלום כמוצלח - הפניית הדפדפן ל-success_url היא רק חוויית
 * משתמש, ולא נסמכת עליה לבדה כדי לפתוח את התוצאה. יש להגדיר את הכתובת הזו
 * (שנבנית אוטומטית לפי APP_BASE_URL) כ-Notify URL בהגדרות המסוף בטרנזילה.
 */
async function handle(req: NextRequest) {
  const payload: Record<string, string> = {};
  req.nextUrl.searchParams.forEach((value, key) => {
    payload[key] = value;
  });

  const contentType = req.headers.get("content-type") ?? "";
  try {
    if (contentType.includes("application/json")) {
      const body = await req.json();
      Object.assign(payload, body);
    } else if (contentType.includes("form")) {
      const form = await req.formData();
      form.forEach((value, key) => {
        payload[key] = String(value);
      });
    }
  } catch {
    // מטען ריק/לא תקין - ממשיכים עם מה שיש לנו מה-query string
  }

  const paymentId = payload.paymentId;
  const token = payload.token;

  if (!paymentId || !token) {
    return new NextResponse("missing paymentId/token", { status: 400 });
  }

  const success = isTranzilaNotifySuccessful(payload);

  const outcome = await recordPaymentOutcome({
    paymentId,
    token,
    success,
    providerTxnId: payload.index ?? payload.ConfirmationCode ?? payload.TranzilaTK,
    rawPayload: payload,
  });

  if (!outcome.ok) {
    return new NextResponse(outcome.reason ?? "error", { status: 400 });
  }

  return new NextResponse("OK", { status: 200 });
}

export const GET = handle;
export const POST = handle;
