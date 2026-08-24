"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function TeacherLoginPage() {
  const router = useRouter();
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/teacher/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error ?? "שגיאה בהתחברות");
        setLoading(false);
        return;
      }

      router.push("/teacher/dashboard");
      router.refresh();
    } catch {
      setError("בעיית תקשורת עם השרת");
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center px-4">
      <form onSubmit={handleSubmit} className="max-w-sm w-full card p-8 space-y-4 text-right">
        <div className="eyebrow text-center mb-1">פאנל מורה</div>
        <h1 className="font-display text-xl font-bold text-ink text-center mb-2">כניסת מורים</h1>
        <div>
          <label htmlFor="code" className="block text-xs text-ink-dim mb-1.5">
            קוד גישה
          </label>
          <input
            id="code"
            type="password"
            className="focus-ring w-full rounded-lg border border-border-light bg-bg text-ink px-3.5 py-3 text-sm"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            autoFocus
          />
        </div>
        {error && <p className="text-riasec-R text-sm">{error}</p>}
        <button
          type="submit"
          disabled={loading}
          className="focus-ring w-full bg-gold hover:-translate-y-0.5 text-[#1a1305] font-bold rounded-xl px-6 py-3.5 disabled:opacity-60 transition-transform"
        >
          {loading ? "מתחבר/ת..." : "כניסה"}
        </button>
      </form>
    </main>
  );
}
