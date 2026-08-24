"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";

const POLL_INTERVAL_MS = 1500;
const MAX_ATTEMPTS = 12; // ~18 שניות

export default function PaymentSuccessPage() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const searchParams = useSearchParams();
  const paymentId = searchParams.get("paymentId");
  const [attempts, setAttempts] = useState(0);
  const [timedOut, setTimedOut] = useState(false);

  useEffect(() => {
    if (!paymentId) return;
    if (attempts >= MAX_ATTEMPTS) {
      setTimedOut(true);
      return;
    }

    const timer = setTimeout(async () => {
      try {
        const res = await fetch(`/api/payments/status/${paymentId}`);
        const data = await res.json();
        if (data.status === "success") {
          router.push(`/results/${params.id}`);
          return;
        }
      } catch {
        // ננסה שוב בסבב הבא
      }
      setAttempts((a) => a + 1);
    }, POLL_INTERVAL_MS);

    return () => clearTimeout(timer);
  }, [attempts, paymentId, params.id, router]);

  return (
    <main className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-sm w-full card p-8 text-center space-y-4">
        {!timedOut ? (
          <>
            <div className="text-4xl">⏳</div>
            <h1 className="font-display text-xl font-bold text-ink">מאשר/ת את התשלום...</h1>
            <p className="text-sm text-ink-dim">
              רגע אחד, אנחנו מוודאים מול ספק הסליקה שהתשלום התקבל בהצלחה.
            </p>
          </>
        ) : (
          <>
            <div className="text-4xl">🤔</div>
            <h1 className="font-display text-xl font-bold text-ink">אישור התשלום מתעכב</h1>
            <p className="text-sm text-ink-dim">
              התשלום עשוי להיות עדיין בעיבוד. אפשר לנסות לרענן בעוד רגע, או
              ללחוץ כאן לצפייה בתוצאה.
            </p>
            <a
              href={`/results/${params.id}`}
              className="focus-ring inline-block bg-gold text-[#1a1305] font-bold rounded-xl px-6 py-3 mt-2"
            >
              לצפייה בתוצאה
            </a>
          </>
        )}
      </div>
    </main>
  );
}
