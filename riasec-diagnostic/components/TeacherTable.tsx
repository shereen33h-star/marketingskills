"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

export type TeacherRow = {
  id: string;
  fullName: string;
  className: string;
  createdAt: string;
  hollandCode: string;
  attentionFlag: boolean;
};

export default function TeacherTable({ rows }: { rows: TeacherRow[] }) {
  const [query, setQuery] = useState("");
  const [classFilter, setClassFilter] = useState("all");

  const classes = useMemo(
    () => Array.from(new Set(rows.map((r) => r.className))).sort(),
    [rows]
  );

  const filtered = rows.filter((r) => {
    const matchesQuery =
      !query || r.fullName.toLowerCase().includes(query.toLowerCase());
    const matchesClass = classFilter === "all" || r.className === classFilter;
    return matchesQuery && matchesClass;
  });

  return (
    <div>
      <div className="flex flex-wrap gap-3 mb-5">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="חיפוש לפי שם..."
          className="rounded-xl border border-black/10 px-4 py-2.5 text-sm min-w-[180px]"
        />
        <select
          value={classFilter}
          onChange={(e) => setClassFilter(e.target.value)}
          className="rounded-xl border border-black/10 px-4 py-2.5 text-sm"
        >
          <option value="all">כל הכיתות</option>
          {classes.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <a
          href="/api/teacher/export"
          className="rounded-xl bg-c text-white px-4 py-2.5 text-sm font-bold hover:brightness-95 transition"
        >
          ⬇ ייצוא ל-CSV
        </a>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="text-brand-ink/60 border-b border-black/10">
              <th className="text-right py-2 pl-4">שם</th>
              <th className="text-right py-2 pl-4">כיתה</th>
              <th className="text-right py-2 pl-4">תאריך</th>
              <th className="text-right py-2 pl-4">קוד הולנד</th>
              <th className="text-right py-2 pl-4">דגל</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {filtered.map((r) => (
              <tr key={r.id} className="border-b border-black/5">
                <td className="py-2.5 pl-4 font-semibold">{r.fullName}</td>
                <td className="py-2.5 pl-4">{r.className}</td>
                <td className="py-2.5 pl-4 text-brand-ink/60">{r.createdAt}</td>
                <td className="py-2.5 pl-4 font-bold">{r.hollandCode}</td>
                <td className="py-2.5 pl-4">
                  {r.attentionFlag && (
                    <span className="text-amber-600" title="ייתכן שנדרש מענה חוזר">
                      ⚠️
                    </span>
                  )}
                </td>
                <td className="py-2.5">
                  <Link
                    href={`/results/${r.id}`}
                    className="text-i font-bold hover:underline"
                  >
                    צפייה
                  </Link>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={6} className="py-8 text-center text-brand-ink/50">
                  לא נמצאו תוצאות תואמות.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
