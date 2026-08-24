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
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold text-slate-900">בנק השאלות</h1>
          <Link href="/teacher/dashboard" className="text-sm text-brand-600 hover:underline">
            חזרה לפאנל המורה
          </Link>
        </div>

        <div className="bg-brand-50 border border-brand-100 rounded-xl p-4 text-sm text-slate-700 leading-relaxed">
          בנק השאלות שמור כקובץ קריא בנתיב <code className="bg-white px-1 rounded">data/questions.json</code>.
          כדי להוסיף, לערוך או למחוק שאלה - פשוט לערוך את הקובץ הזה בעורך טקסט
          (יש בו הסבר עצמי בשדה <code className="bg-white px-1 rounded">_readme</code>). כל שאלה
          צריכה <code className="bg-white px-1 rounded">id</code> ייחודי, ו-<code className="bg-white px-1 rounded">category</code> אחד
          מתוך R / I / A / S / E / C (או <code className="bg-white px-1 rounded">null</code> לשאלת בקרה). אין צורך להריץ שום דבר -
          השינויים ייכנסו לתוקף מיד בטעינה הבאה של האתר.
        </div>

        {Array.from(byCategory.entries()).map(([category, qs]) => (
          <section key={category} className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5">
            <h2 className="font-bold text-slate-900 mb-3">
              {category === "ATTENTION"
                ? "שאלות בקרת תשומת-לב"
                : RIASEC_META[category as RiasecKey].name}{" "}
              <span className="text-slate-400 font-normal text-sm">({qs.length})</span>
            </h2>
            <ol className="space-y-1 text-sm text-slate-600 list-decimal pr-5">
              {qs.map((q) => (
                <li key={q.id}>
                  <span className="text-slate-400 text-xs ml-1">[{q.id}]</span> {q.text}
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>
    </main>
  );
}
