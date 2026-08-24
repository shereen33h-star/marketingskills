import { notFound, redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { getOrCreatePayment, isResultPaid } from "@/lib/payments/service";
import { getPaymentProvider } from "@/lib/payments";

export default async function PayPage({ params }: { params: { id: string } }) {
  const result = await prisma.quizResult.findUnique({
    where: { id: params.id },
    include: { student: true },
  });
  if (!result) notFound();

  if (await isResultPaid(params.id)) {
    redirect(`/results/${params.id}`);
  }

  const payment = await getOrCreatePayment(params.id);
  const provider = getPaymentProvider();
  const checkout = provider.buildCheckout({
    paymentId: payment.id,
    token: payment.token,
    amount: payment.amount,
    currency: payment.currency,
    description: `אבחון RIASEC - ${result.student.fullName}`,
  });

  return (
    <main className="min-h-screen px-4 py-10">
      <div className="max-w-lg mx-auto space-y-6 text-right">
        <div className="card p-8">
          <div className="eyebrow mb-2">שלב אחרון</div>
          <h1 className="font-display text-2xl font-bold text-ink mb-3">
            השאלון הושלם! נשאר רק תשלום
          </h1>
          <p className="text-ink-dim text-sm leading-relaxed mb-5">
            כדי לצפות בתוצאה המלאה - הגרף, ההסבר האישי והמלצות מסלולי הלימוד -
            ולהוריד אותה כקובץ PDF, יש להשלים תשלום חד-פעמי.
          </p>
          <div className="flex items-center justify-between bg-bg/60 border border-border rounded-xl px-5 py-4 mb-2">
            <span className="text-ink-dim text-sm">עלות האבחון</span>
            <span className="font-display font-black text-2xl text-gold">
              {payment.amount.toFixed(2)} ₪
            </span>
          </div>
          <p className="text-xs text-ink-dim/70">
            {result.student.fullName} · כיתה {result.student.className}
          </p>
        </div>

        <div className="card p-6">
          {checkout.embeddable ? (
            <iframe
              src={checkout.checkoutUrl}
              title="תשלום מאובטח"
              className="w-full rounded-xl border border-border-light"
              style={{ height: 560 }}
            />
          ) : (
            <a
              href={checkout.checkoutUrl}
              className="focus-ring block text-center bg-gold hover:-translate-y-0.5 text-[#1a1305] font-bold rounded-xl px-6 py-3.5 transition-transform"
            >
              המשך/י לתשלום מאובטח ⟵
            </a>
          )}
        </div>

        <p className="text-center text-xs text-ink-dim/60">
          התשלום מאובטח ומעובד ישירות מול ספק הסליקה - פרטי כרטיס האשראי אינם
          עוברים או נשמרים בשרתים שלנו.
        </p>
      </div>
    </main>
  );
}
