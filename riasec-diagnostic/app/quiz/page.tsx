"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { getQuestionBank, ANSWER_SCALE } from "@/lib/questions";

type Step = "intro" | "quiz" | "submitting";

export default function QuizPage() {
  const router = useRouter();
  const bank = useMemo(() => getQuestionBank(), []);

  const [step, setStep] = useState<Step>("intro");
  const [fullName, setFullName] = useState("");
  const [className, setClassName] = useState("");
  const [introError, setIntroError] = useState<string | null>(null);

  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);

  const progress = Math.round((Object.keys(answers).length / bank.length) * 100);
  const question = bank[current];

  function startQuiz(e: React.FormEvent) {
    e.preventDefault();
    if (!fullName.trim()) {
      setIntroError("נא להזין שם מלא.");
      return;
    }
    if (!className.trim()) {
      setIntroError("נא להזין כיתה (למשל: י1, יא3).");
      return;
    }
    setIntroError(null);
    setStep("quiz");
  }

  function selectAnswer(value: number) {
    const nextAnswers = { ...answers, [question.code]: value };
    setAnswers(nextAnswers);

    if (current < bank.length - 1) {
      // מעבר אוטומטי לשאלה הבאה - כניסה חלקה בלי צורך בלחיצת "הבא" נוספת
      setTimeout(() => setCurrent((c) => c + 1), 150);
    } else {
      submitAll(nextAnswers);
    }
  }

  function goBack() {
    if (current > 0) setCurrent((c) => c - 1);
  }

  async function submitAll(finalAnswers: Record<string, number>) {
    setStep("submitting");
    setSubmitError(null);
    try {
      const res = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          className,
          answers: bank.map((q) => ({ code: q.code, value: finalAnswers[q.code] })),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setSubmitError(data.error ?? "משהו השתבש בשליחת השאלון. נסה/י שוב.");
        setStep("quiz");
        return;
      }
      router.push(`/results/${data.resultId}`);
    } catch {
      setSubmitError("לא הצלחנו להתחבר לשרת. בדוק/י את החיבור ונסה/י שוב.");
      setStep("quiz");
    }
  }

  if (step === "intro") {
    return (
      <main className="max-w-xl mx-auto px-6 py-16 md:py-24">
        <div className="bg-white rounded-3xl shadow-sm border border-black/5 p-8 md:p-10">
          <div className="text-sm font-bold text-e mb-2">מצפן קריירה</div>
          <h1 className="text-3xl md:text-4xl font-extrabold mb-3">
            בואו נתחיל את האבחון
          </h1>
          <p className="text-brand-ink/70 leading-7 mb-8">
            השאלון כולל {bank.length} שאלות קצרות על דברים שאהבת/לא אהבת לעשות. אין
            תשובות נכונות או לא נכונות - רק ענה/עני על פי מה שבאמת מרגש אותך. זה
            ייקח בערך 10-12 דקות.
          </p>

          <form onSubmit={startQuiz} className="space-y-5">
            <div>
              <label className="block text-sm font-bold mb-1.5" htmlFor="fullName">
                שם מלא
              </label>
              <input
                id="fullName"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full rounded-2xl border border-black/10 px-4 py-3 text-lg focus:border-i outline-none"
                placeholder="לדוגמה: נועה כהן"
                autoComplete="off"
              />
            </div>
            <div>
              <label className="block text-sm font-bold mb-1.5" htmlFor="className">
                כיתה
              </label>
              <input
                id="className"
                value={className}
                onChange={(e) => setClassName(e.target.value)}
                className="w-full rounded-2xl border border-black/10 px-4 py-3 text-lg focus:border-i outline-none"
                placeholder="לדוגמה: י1"
                autoComplete="off"
              />
            </div>

            {introError && (
              <p className="text-red-600 text-sm font-semibold" role="alert">
                {introError}
              </p>
            )}

            <button
              type="submit"
              className="w-full rounded-2xl bg-e text-white font-extrabold text-lg py-4 hover:brightness-95 transition"
            >
              בואו נתחיל!
            </button>
          </form>

          <p className="text-xs text-brand-ink/50 mt-6 leading-6">
            שים/י לב: זהו כלי לחקר עצמי של תחומי עניין ואינו אבחון פסיכולוגי או
            הבטחה להצלחה במקצוע כלשהו. אנחנו שומרים רק את השם והכיתה שלך, בלי מידע
            אישי נוסף.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="max-w-2xl mx-auto px-6 py-10 md:py-16">
      <div className="mb-6">
        <div className="flex justify-between text-sm font-bold text-brand-ink/60 mb-2">
          <span>
            שאלה {current + 1} מתוך {bank.length}
          </span>
          <span>{progress}%</span>
        </div>
        <div className="h-2.5 rounded-full progress-track overflow-hidden">
          <div
            className="h-full rounded-full bg-e transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-black/5 p-8 md:p-10 min-h-[280px] flex flex-col justify-between">
        <h2 className="text-2xl md:text-3xl font-bold leading-snug mb-8">
          {question.text}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {ANSWER_SCALE.map((opt) => {
            const selected = answers[question.code] === opt.value;
            return (
              <button
                key={opt.value}
                onClick={() => selectAnswer(opt.value)}
                className={`rounded-2xl border-2 px-5 py-4 text-base md:text-lg font-semibold transition text-right ${
                  selected
                    ? "border-e bg-e/10"
                    : "border-black/10 hover:border-e/50 hover:bg-e/5"
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex justify-between items-center mt-6">
        <button
          onClick={goBack}
          disabled={current === 0}
          className="text-sm font-bold text-brand-ink/60 disabled:opacity-30 hover:text-brand-ink"
        >
          → חזרה לשאלה הקודמת
        </button>
        {step === "submitting" && (
          <span className="text-sm font-bold text-e">שולח תשובות...</span>
        )}
      </div>

      {submitError && (
        <p className="text-red-600 text-sm font-semibold mt-4" role="alert">
          {submitError}
        </p>
      )}
    </main>
  );
}
