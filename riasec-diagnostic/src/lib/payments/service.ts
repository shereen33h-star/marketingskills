import { randomBytes } from "crypto";
import { prisma } from "@/lib/db";
import { getDiagnosisPriceIls, getPaymentProvider } from "./index";

export async function getOrCreatePayment(resultId: string) {
  const existing = await prisma.payment.findUnique({ where: { resultId } });
  if (existing) return existing;

  const provider = getPaymentProvider();
  return prisma.payment.create({
    data: {
      resultId,
      token: randomBytes(24).toString("hex"),
      amount: getDiagnosisPriceIls(),
      currency: "ILS",
      status: "pending",
      provider: provider.name,
    },
  });
}

export async function isResultPaid(resultId: string): Promise<boolean> {
  const payment = await prisma.payment.findUnique({ where: { resultId } });
  return payment?.status === "success";
}

interface RecordOutcomeInput {
  paymentId: string;
  token: string;
  success: boolean;
  providerTxnId?: string;
  rawPayload: Record<string, string>;
}

/** מעדכן תשלום לפי תוצאת ספק הסליקה, רק אם ה-token תואם (מונע זיוף קריאה) */
export async function recordPaymentOutcome({
  paymentId,
  token,
  success,
  providerTxnId,
  rawPayload,
}: RecordOutcomeInput): Promise<{ ok: boolean; reason?: string }> {
  const payment = await prisma.payment.findUnique({ where: { id: paymentId } });
  if (!payment) return { ok: false, reason: "payment not found" };
  if (payment.token !== token) return { ok: false, reason: "token mismatch" };

  // תשלום שכבר סומן כמוצלח נשאר מוצלח - לא נדרוס אותו בגלל קריאה חוזרת/מאוחרת
  if (payment.status === "success") return { ok: true };

  await prisma.payment.update({
    where: { id: paymentId },
    data: {
      status: success ? "success" : "failed",
      providerTxnId: providerTxnId ?? payment.providerTxnId,
      providerRawJson: JSON.stringify(rawPayload),
    },
  });

  return { ok: true };
}
