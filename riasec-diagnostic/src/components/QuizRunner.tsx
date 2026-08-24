"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { LIKERT_OPTIONS } from "@/lib/riasec";

interface QuestionDef {
  id: string;
  category: string | null;
  type: "likert" | "attention";
  text: string;
}

interface Props {
  questions: QuestionDef[];
}

type Step = "intro" | "quiz" | "submitting";

export default function QuizRunner({ questions }: Props) {
  const router = useRouter();
  const [step, setStep] = useState<Step>("intro");
  const [fullName, setFullName] = useState("");
  const [className, setClassName] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);

  const progress = useMemo(
    () => Math.round((Object.keys(answers).length / questions.length) * 100),
    [answers, questions.length]
  );

  function startQuiz() {
    if (!fullName.trim() || !className.trim()) {
      setFormError("נא למלא שם מלא וכיתה כדי להתחיל");
      return;
    }
    setFormError(null);
    setStep("quiz");
  }

  function selectAnswer(value: number) {
    const question = questions[current];
    const next = { ...answers, [question.id]: value };
    setAnswers(next);

    if (current < questions.length - 1) {
      setTimeout(() => setCurrent((c) => c + 1), 150);
    }
  }

  function goBack() {
    if (current > 0) setCurrent((c) => c - 1);
  }

  async function submitQuiz() {
    setSubmitError(null);
    setStep("submitting");

    const payload = {
      fullName: fullName.trim(),
      className: className.trim(),
      answers: Object.entries(answers).map(([questionId, value]) => ({ questionId, value })),
    };

    try {
      const res = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok) {
        setSubmitError(data.error ?? "אירעה שגיאה. נסה/י שוב.");
        setStep("quiz");
        return;
      }

      router.push(`/results/${data.resultId}`);
    } catch {
      setSubmitError("בעיית תקשורת עם השרת. בדוק/י את החיבור ונסה/י שוב.");
      setStep("quiz");
    }
  }

  if (step === "intro") {
    return (
      <div className="max-w-md w-full mx-auto bg-white rounded-2xl shadow-sm border border-slate-200 p-6 space-y-4">
        <h2 className="text-xl font-bold text-slate-900">קצת פרטים לפני שמתחילים</h2>
        <p className="text-sm text-slate-500">
          אנחנו שומרים רק שם וכיתה - כדי שהמורה שלך יוכל/תוכל לראות את התוצאה.
        </p>
        <div className="space-y-3 text-right">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="fullName">
              שם מלא
            </label>
            <input
              id="fullName"
              className="focus-ring w-full rounded-lg border border-slate-300 px-3 py-2"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="לדוגמה: נועה כהן"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="className">
              כיתה
            </label>
            <input
              id="className"
              className="focus-ring w-full rounded-lg border border-slate-300 px-3 py-2"
              value={className}
              onChange={(e) => setClassName(e.target.value)}
              placeholder="לדוגמה: י'3"
            />
          </div>
        </div>
        {formError && <p className="text-red-600 text-sm">{formError}</p>}
        <button
          onClick={startQuiz}
          className="focus-ring w-full bg-brand-600 hover:bg-brand-700 text-white font-semibold rounded-xl px-6 py-3 transition-colors"
        >
          המשך/י לשאלון
        </button>
      </div>
    );
  }

  const question = questions[current];
  const selectedValue = answers[question?.id];
  const answeredCount = Object.keys(answers).length;
  const allAnswered = answeredCount === questions.length;

  return (
    <div className="max-w-xl w-full mx-auto space-y-6">
      <div>
        <div className="flex justify-between text-sm text-slate-500 mb-1">
          <span>
            שאלה {current + 1} מתוך {questions.length}
          </span>
          <span>{progress}% הושלם</span>
        </div>
        <div className="w-full bg-slate-200 rounded-full h-2" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
          <div
            className="bg-brand-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 min-h-[200px] flex flex-col justify-between">
        <p className="text-lg font-medium text-slate-900 mb-6">
          עד כמה היית נהנה/ת מ...
          <br />
          <span className="text-xl font-bold">{question.text}</span>
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {LIKERT_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              onClick={() => selectAnswer(opt.value)}
              className={`focus-ring rounded-xl border-2 px-4 py-3 text-right transition-colors ${
                selectedValue === opt.value
                  ? "border-brand-600 bg-brand-50 text-brand-700 font-semibold"
                  : "border-slate-200 hover:border-brand-300 hover:bg-slate-50"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex justify-between items-center">
        <button
          onClick={goBack}
          disabled={current === 0}
          className="focus-ring px-4 py-2 text-slate-500 disabled:opacity-30 hover:text-slate-800"
        >
          → שאלה קודמת
        </button>

        {current === questions.length - 1 && allAnswered && (
          <button
            onClick={submitQuiz}
            disabled={step === "submitting"}
            className="focus-ring bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl px-6 py-3 disabled:opacity-60"
          >
            {step === "submitting" ? "שולח..." : "סיימתי - הצג/י את התוצאה שלי ✓"}
          </button>
        )}

        {current < questions.length - 1 && selectedValue !== undefined && (
          <button
            onClick={() => setCurrent((c) => c + 1)}
            className="focus-ring px-4 py-2 text-brand-600 hover:text-brand-800 font-medium"
          >
            שאלה הבאה ←
          </button>
        )}
      </div>

      {submitError && (
        <p className="text-red-600 text-sm text-center bg-red-50 border border-red-200 rounded-lg p-3">
          {submitError}
        </p>
      )}
    </div>
  );
}
