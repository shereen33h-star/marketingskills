import { NextRequest, NextResponse } from "next/server";
import { recordPaymentOutcome } from "@/lib/payments/service";

/** נתיב בדיקה בלבד - זמין רק כש-PAYMENT_PROVIDER אינו "tranzila", כדי שלא ישמש כפתח עוקף-תשלום בסביבת אמת */
export async function POST(req: NextRequest) {
  if (process.env.PAYMENT_PROVIDER === "tranzila") {
    return NextResponse.json({ error: "מצב בדיקה אינו זמין בסביבה זו" }, { status: 403 });
  }

  const body = await req.json().catch(() => null);
  if (!body?.paymentId || !body?.token) {
    return NextResponse.json({ error: "בקשה לא תקינה" }, { status: 400 });
  }

  const outcome = await recordPaymentOutcome({
    paymentId: body.paymentId,
    token: body.token,
    success: true,
    providerTxnId: `mock-${Date.now()}`,
    rawPayload: { mock: "true" },
  });

  if (!outcome.ok) {
    return NextResponse.json({ error: outcome.reason }, { status: 400 });
  }

  return NextResponse.json({ ok: true });
}
