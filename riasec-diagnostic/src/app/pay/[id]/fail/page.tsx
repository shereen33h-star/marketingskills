"use client";

import { useParams } from "next/navigation";

export default function PaymentFailPage() {
  const params = useParams<{ id: string }>();

  return (
    <main className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-sm w-full card p-8 text-center space-y-4">
        <div className="text-4xl">😕</div>
        <h1 className="font-display text-xl font-bold text-ink">התשלום לא הושלם</h1>
        <p className="text-sm text-ink-dim">
          ייתכן שהעסקה בוטלה או נדחתה. אפשר לנסות שוב - שום דבר לא חויב.
        </p>
        <a
          href={`/pay/${params.id}`}
          className="focus-ring inline-block bg-gold text-[#1a1305] font-bold rounded-xl px-6 py-3 mt-2"
        >
          ניסיון תשלום נוסף
        </a>
      </div>
    </main>
  );
}
