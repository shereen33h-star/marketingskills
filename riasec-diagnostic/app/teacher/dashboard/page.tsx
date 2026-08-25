import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { isTeacherAuthenticated } from "@/lib/teacherAuth";
import { CATEGORY_META, CATEGORY_ORDER } from "@/lib/categories";
import TeacherTable, { TeacherRow } from "@/components/TeacherTable";

export const dynamic = "force-dynamic";

export default async function TeacherDashboardPage() {
  if (!isTeacherAuthenticated()) {
    redirect("/teacher");
  }

  const results = await prisma.result.findMany({
    include: { student: true },
    orderBy: { createdAt: "desc" },
  });

  const rows: TeacherRow[] = results.map((r) => ({
    id: r.id,
    fullName: r.student.fullName,
    className: r.student.className,
    createdAt: r.createdAt.toLocaleDateString("he-IL"),
    hollandCode: r.hollandCode,
    attentionFlag: r.attentionFlag,
  }));

  // התפלגות קטגוריות: כל תלמיד/ה תורם/ת נקודה לכל אחת משלוש הקטגוריות
  // המובילות שלו/ה, כדי לראות את הרכב הכיתה על פני שש הקטגוריות.
  const distribution = Object.fromEntries(CATEGORY_ORDER.map((c) => [c, 0])) as Record<
    string,
    number
  >;
  for (const r of results) {
    for (const letter of r.hollandCode.split("")) {
      if (distribution[letter] != null) distribution[letter] += 1;
    }
  }
  const maxCount = Math.max(1, ...Object.values(distribution));

  return (
    <main className="max-w-5xl mx-auto px-6 py-10 md:py-14">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl md:text-3xl font-extrabold">פאנל מורה/ת</h1>
        <div className="text-xs text-brand-ink/45">
          הכניסה תפוג אוטומטית אחרי 8 שעות
        </div>
      </div>

      <section className="bg-white rounded-3xl shadow-sm border border-black/5 p-6 md:p-8 mb-8">
        <h2 className="text-lg font-extrabold mb-4">
          התפלגות תחומי עניין בכיתות ({results.length} תלמידים ותלמידות)
        </h2>
        <div className="space-y-3">
          {CATEGORY_ORDER.map((letter) => (
            <div key={letter} className="flex items-center gap-3">
              <div className="w-32 text-sm font-bold">{CATEGORY_META[letter].short}</div>
              <div className="flex-1 h-3 rounded-full bg-black/5 overflow-hidden">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${(distribution[letter] / maxCount) * 100}%`,
                    backgroundColor: CATEGORY_META[letter].color,
                  }}
                />
              </div>
              <div className="w-8 text-sm text-brand-ink/60 text-left">
                {distribution[letter]}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white rounded-3xl shadow-sm border border-black/5 p-6 md:p-8">
        <h2 className="text-lg font-extrabold mb-4">כל התלמידים והתלמידות</h2>
        <TeacherTable rows={rows} />
      </section>
    </main>
  );
}
