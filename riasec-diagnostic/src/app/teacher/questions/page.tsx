import { redirect } from "next/navigation";
import Link from "next/link";
import { isTeacherAuthed } from "@/lib/teacherAuth";
import { getAllQuestions } from "@/lib/questions";
import { DIMENSIONS } from "@/lib/dimensions";

export default function TeacherQuestionsPage() {
  if (!isTeacherAuthed()) {
    redirect("/teacher/login");
  }

  const questions = getAllQuestions();

  return (
    <main className="min-h-screen px-4 py-10">
      <div className="max-w-3xl mx-auto space-y-6 text-right">
        <div className="flex justify-between items-center">
          <div>
            <div className="eyebrow mb-1">פאנל מורה</div>
            <h1 className="font-display text-2xl font-bold text-ink">בנק השאלות</h1>
          </div>
          <Link href="/teacher/dashboard" className="text-sm text-gold hover:text-gold-dim">
            חזרה לפאנל המורה
          </Link>
        </div>

        <div className="bg-gold/10 border border-gold/30 rounded-xl p-4 text-sm text-ink-dim leading-relaxed">
          בנק השאלות מיובא במלואו מקובץ מקור חיצוני (30 שאלות בחירה יחידה,
          עברית וערבית, עם ניקוד רב-ממדי) ונשמר בנתיב{" "}
          <code className="bg-bg px-1 rounded text-ink">data/questions.json</code>. קובץ המקור
          מוגדר כ&rdquo;מקור אמת&rdquo; - כדי לשמור על תקפות הניקוד, אין להוסיף או לשנות תוכן שאלות/תשובות
          בלי לתאם עם בעל/ת התוכן. סדר האפשרויות מוצג מעורבב באופן אקראי לכל תלמיד/ה (התוכן והניקוד
          תמיד נשארים צמודים זה לזה).
        </div>

        {questions.map((q) => (
          <section key={q.id} className="card p-6">
            <h2
              className="font-display font-bold text-ink mb-1"
              style={{ color: DIMENSIONS[q.dimensionCode]?.color }}
            >
              {DIMENSIONS[q.dimensionCode]?.he ?? q.dimensionName}{" "}
              <span className="text-ink-dim font-normal text-xs">[{q.id}]</span>
            </h2>
            <p className="text-ink mb-3">{q.text.he}</p>
            <ol className="space-y-1.5 text-sm text-ink-dim list-[upper-alpha] pr-5">
              {q.options.map((opt) => (
                <li key={opt.key}>
                  {opt.text.he}{" "}
                  <span className="text-xs text-ink-dim/50">
                    ({opt.scoring.map((s) => `${s.dim}+${s.delta}`).join(", ")})
                  </span>
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>
    </main>
  );
}
