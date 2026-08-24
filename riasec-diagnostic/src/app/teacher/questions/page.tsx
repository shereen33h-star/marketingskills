import { redirect } from "next/navigation";
import Link from "next/link";
import { isTeacherAuthed } from "@/lib/teacherAuth";
import { getAllQuestions } from "@/lib/scoring";
import { RIASEC_META, RiasecKey } from "@/lib/riasec";

export default function TeacherQuestionsPage() {
  if (!isTeacherAuthed()) {
    redirect("/teacher/login");
  }

  const questions = getAllQuestions();
  const byCategory = new Map<string, typeof questions>();
  for (const q of questions) {
    const key = q.category ?? "ATTENTION";
    if (!byCategory.has(key)) byCategory.set(key, []);
    byCategory.get(key)!.push(q);
  }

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
          בנק השאלות שמור כקובץ קריא בנתיב{" "}
          <code className="bg-bg px-1 rounded text-ink">data/questions.json</code>. כדי להוסיף,
          לערוך או למחוק שאלה - פשוט לערוך את הקובץ הזה בעורך טקסט (יש בו הסבר עצמי בשדה{" "}
          <code className="bg-bg px-1 rounded text-ink">_readme</code>). כל שאלה צריכה{" "}
          <code className="bg-bg px-1 rounded text-ink">id</code> ייחודי, ו-
          <code className="bg-bg px-1 rounded text-ink">category</code> אחד מתוך R / I / A / S / E
          / C (או <code className="bg-bg px-1 rounded text-ink">null</code> לשאלת בקרה). אין צורך
          להריץ שום דבר - השינויים ייכנסו לתוקף מיד בטעינה הבאה של האתר.
        </div>

        {Array.from(byCategory.entries()).map(([category, qs]) => (
          <section key={category} className="card p-6">
            <h2
              className="font-display font-bold text-ink mb-3"
              style={category !== "ATTENTION" ? { color: RIASEC_META[category as RiasecKey].color } : undefined}
            >
              {category === "ATTENTION" ? "שאלות בקרת תשומת-לב" : RIASEC_META[category as RiasecKey].name}{" "}
              <span className="text-ink-dim font-normal text-sm">({qs.length})</span>
            </h2>
            <ol className="space-y-1.5 text-sm text-ink-dim list-decimal pr-5">
              {qs.map((q) => (
                <li key={q.id}>
                  <span className="text-ink-dim/50 text-xs ml-1">[{q.id}]</span> {q.text}
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>
    </main>
  );
}
