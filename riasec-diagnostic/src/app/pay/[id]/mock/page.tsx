"use client";

import { useState } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";

export default function MockCheckoutPage() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const paymentId = searchParams.get("paymentId") ?? "";
  const token = searchParams.get("token") ?? "";

  async function pay(success: boolean) {
    setError(null);
    if (!success) {
      router.push(`/pay/${params.id}/fail`);
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/payments/mock-complete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ paymentId, token }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data.error ?? "שגיאה בביצוע התשלום המדומה");
        setLoading(false);
        return;
      }
      router.push(`/pay/${params.id}/success?paymentId=${paymentId}&token=${token}`);
    } catch {
      setError("בעיית תקשורת עם השרת");
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-sm w-full card p-8 space-y-4 text-right">
        <div className="eyebrow mb-1">מצב בדיקה (Mock)</div>
        <h1 className="font-display text-xl font-bold text-ink">דף תשלום מדומה</h1>
        <p className="text-sm text-ink-dim leading-relaxed">
          זהו דף בדיקה בלבד שמדמה מסך תשלום של ספק סליקה אמיתי, לצורך פיתוח
          מקומי. לא מתבצע חיוב בפועל.
        </p>
        {error && <p className="text-riasec-R text-sm">{error}</p>}
        <div className="space-y-2.5">
          <button
            onClick={() => pay(true)}
            disabled={loading}
            className="focus-ring w-full bg-gold hover:-translate-y-0.5 text-[#1a1305] font-bold rounded-xl px-6 py-3.5 disabled:opacity-60 transition-transform"
          >
            {loading ? "מעבד..." : "שלם עכשיו (מצב בדיקה) ✓"}
          </button>
          <button
            onClick={() => pay(false)}
            disabled={loading}
            className="focus-ring w-full border border-border-light text-ink-dim rounded-xl px-6 py-3 disabled:opacity-60"
          >
            דמה תשלום שנכשל
          </button>
        </div>
      </div>
    </main>
  );
}
