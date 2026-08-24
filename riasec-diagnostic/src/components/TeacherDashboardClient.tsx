"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { RIASEC_META, RIASEC_ORDER, RiasecKey } from "@/lib/riasec";

export interface StudentRow {
  resultId: string;
  studentId: string;
  fullName: string;
  className: string;
  hollandCode: string;
  createdAt: string;
  attentionCheckFailed: boolean;
  isTie: boolean;
}

export default function TeacherDashboardClient({ students }: { students: StudentRow[] }) {
  const [search, setSearch] = useState("");
  const [classFilter, setClassFilter] = useState("all");
  const [rows, setRows] = useState(students);
  const [pendingDelete, setPendingDelete] = useState<string | null>(null);

  const classes = useMemo(
    () => Array.from(new Set(rows.map((r) => r.className))).sort(),
    [rows]
  );

  const filtered = useMemo(() => {
    return rows.filter((r) => {
      const matchesClass = classFilter === "all" || r.className === classFilter;
      const matchesSearch =
        !search.trim() || r.fullName.toLowerCase().includes(search.trim().toLowerCase());
      return matchesClass && matchesSearch;
    });
  }, [rows, classFilter, search]);

  const letterCounts = useMemo(() => {
    const counts: Record<RiasecKey, number> = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };
    for (const r of filtered) {
      for (const letter of r.hollandCode.split("") as RiasecKey[]) {
        counts[letter] += 1;
      }
    }
    return counts;
  }, [filtered]);

  const maxCount = Math.max(1, ...Object.values(letterCounts));

  async function handleDelete(studentId: string) {
    setPendingDelete(studentId);
    try {
      const res = await fetch(`/api/teacher/student/${studentId}`, { method: "DELETE" });
      if (res.ok) {
        setRows((prev) => prev.filter((r) => r.studentId !== studentId));
      }
    } finally {
      setPendingDelete(null);
    }
  }

  return (
    <div className="space-y-8">
      <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
        <h2 className="font-bold text-lg text-slate-900 mb-4">
          התפלגות תחומי עניין {classFilter !== "all" ? `- כיתה ${classFilter}` : "- כל התלמידים"}
        </h2>
        <div className="space-y-2">
          {RIASEC_ORDER.map((key) => (
            <div key={key} className="flex items-center gap-3">
              <span className="w-32 text-sm text-slate-600 shrink-0">{RIASEC_META[key].name}</span>
              <div className="flex-1 bg-slate-100 rounded-full h-3 overflow-hidden">
                <div
                  className="h-3 rounded-full"
                  style={{
                    width: `${(letterCounts[key] / maxCount) * 100}%`,
                    backgroundColor: RIASEC_META[key].color,
                  }}
                />
              </div>
              <span className="w-8 text-sm text-slate-500 text-left">{letterCounts[key]}</span>
            </div>
          ))}
        </div>
        <p className="text-xs text-slate-400 mt-3">
          המספר מציין כמה תלמידים כללו את הקטגוריה בשלושת התחומים המובילים שלהם.
        </p>
      </section>

      <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <input
            className="focus-ring flex-1 rounded-lg border border-slate-300 px-3 py-2"
            placeholder="חיפוש לפי שם..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            className="focus-ring rounded-lg border border-slate-300 px-3 py-2"
            value={classFilter}
            onChange={(e) => setClassFilter(e.target.value)}
          >
            <option value="all">כל הכיתות</option>
            {classes.map((c) => (
              <option key={c} value={c}>
                כיתה {c}
              </option>
            ))}
          </select>
          <a
            href="/api/teacher/export"
            className="focus-ring bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium rounded-lg px-4 py-2 flex items-center justify-center whitespace-nowrap"
          >
            ייצוא ל-CSV ⬇️
          </a>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-right">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500">
                <th className="py-2 px-2 font-medium">שם</th>
                <th className="py-2 px-2 font-medium">כיתה</th>
                <th className="py-2 px-2 font-medium">קוד הולנד</th>
                <th className="py-2 px-2 font-medium">תאריך</th>
                <th className="py-2 px-2 font-medium">התראות</th>
                <th className="py-2 px-2 font-medium">פעולות</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((r) => (
                <tr key={r.resultId} className="border-b border-slate-100 hover:bg-slate-50">
                  <td className="py-2 px-2 font-medium text-slate-800">{r.fullName}</td>
                  <td className="py-2 px-2 text-slate-600">{r.className}</td>
                  <td className="py-2 px-2">
                    <span className="font-bold text-brand-700">{r.hollandCode}</span>
                  </td>
                  <td className="py-2 px-2 text-slate-500">
                    {new Date(r.createdAt).toLocaleDateString("he-IL")}
                  </td>
                  <td className="py-2 px-2">
                    {r.attentionCheckFailed && (
                      <span className="inline-block bg-amber-100 text-amber-800 text-xs rounded-full px-2 py-0.5 ml-1">
                        ⚠️ ייתכן שנדרש מענה חוזר
                      </span>
                    )}
                    {r.isTie && (
                      <span className="inline-block bg-slate-100 text-slate-600 text-xs rounded-full px-2 py-0.5">
                        תיקו
                      </span>
                    )}
                  </td>
                  <td className="py-2 px-2 flex gap-3">
                    <Link href={`/results/${r.resultId}`} className="text-brand-600 hover:underline">
                      צפייה
                    </Link>
                    <button
                      onClick={() => handleDelete(r.studentId)}
                      disabled={pendingDelete === r.studentId}
                      className="text-red-500 hover:underline disabled:opacity-50"
                    >
                      איפוס
                    </button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="text-center py-8 text-slate-400">
                    לא נמצאו תלמידים התואמים את החיפוש
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
