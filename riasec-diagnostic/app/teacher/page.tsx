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
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/teacher/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code }),
      });
      if (!res.ok) {
        const data = await res.json();
        setError(data.error ?? "קוד גישה שגוי.");
        setLoading(false);
        return;
      }
      router.push("/teacher/dashboard");
    } catch {
      setError("לא הצלחנו להתחבר לשרת. נסה/י שוב.");
      setLoading(false);
    }
  }

  return (
    <main className="max-w-md mx-auto px-6 py-20">
      <div className="bg-white rounded-3xl shadow-sm border border-black/5 p-8">
        <h1 className="text-2xl font-extrabold mb-2">כניסת מורה/ת</h1>
        <p className="text-brand-ink/60 mb-6 text-sm">
          הזן/י את קוד הגישה שקיבלת כדי לצפות בתוצאות הכיתה.
        </p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="password"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="קוד גישה"
            className="w-full rounded-2xl border border-black/10 px-4 py-3 text-lg outline-none focus:border-i"
            autoComplete="off"
          />
          {error && (
            <p className="text-red-600 text-sm font-semibold" role="alert">
              {error}
            </p>
          )}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-2xl bg-c text-white font-extrabold text-lg py-3.5 hover:brightness-95 transition disabled:opacity-60"
          >
            {loading ? "בודק/ת..." : "כניסה"}
          </button>
        </form>
      </div>
    </main>
  );
}
