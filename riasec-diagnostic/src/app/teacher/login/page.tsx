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
      <form
        onSubmit={handleSubmit}
        className="max-w-sm w-full bg-white rounded-2xl shadow-sm border border-slate-200 p-6 space-y-4"
      >
        <h1 className="text-xl font-bold text-slate-900 text-center">כניסת מורים</h1>
        <div>
          <label htmlFor="code" className="block text-sm font-medium text-slate-700 mb-1">
            קוד גישה
          </label>
          <input
            id="code"
            type="password"
            className="focus-ring w-full rounded-lg border border-slate-300 px-3 py-2"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            autoFocus
          />
        </div>
        {error && <p className="text-red-600 text-sm">{error}</p>}
        <button
          type="submit"
          disabled={loading}
          className="focus-ring w-full bg-brand-600 hover:bg-brand-700 text-white font-semibold rounded-xl px-6 py-3 disabled:opacity-60"
        >
          {loading ? "מתחבר/ת..." : "כניסה"}
        </button>
      </form>
    </main>
  );
}
