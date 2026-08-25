"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { LIKERT_OPTIONS, RIASEC_META, RIASEC_ORDER, RiasecKey } from "@/lib/riasec";

interface QuestionDef {
  id: string;
  category: RiasecKey | null;
  type: "likert" | "attention";
  text: string;
}

interface Props {
  questions: QuestionDef[];
}

type Step = "quiz" | "details" | "submitting";

export default function QuizRunner({ questions }: Props) {
  const router = useRouter();
  const [step, setStep] = useState<Step>("quiz");
  const [fullName, setFullName] = useState("");
  const [className, setClassName] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);

  const overallProgress = useMemo(
    () => Math.round((Object.keys(answers).length / questions.length) * 100),
    [answers, questions.length]
  );

  const categoryProgress = useMemo(() => {
    const totals: Record<RiasecKey, { done: number; total: number }> = {
      R: { done: 0, total: 0 },
      I: { done: 0, total: 0 },
      A: { done: 0, total: 0 },
      S: { done: 0, total: 0 },
      E: { done: 0, total: 0 },
      C: { done: 0, total: 0 },
    };
    questions.forEach((q) => {
      if (!q.category) return;
      totals[q.category].total += 1;
      if (answers[q.id] !== undefined) totals[q.category].done += 1;
    });
    return totals;
  }, [questions, answers]);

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

  function goToDetails() {
    setStep("details");
  }

  async function submitQuiz() {
    if (!fullName.trim() || !className.trim()) {
      setFormError("נא למלא שם מלא וכיתה כדי לקבל את התוצאה");
      return;
    }
    setFormError(null);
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
        setStep("details");
        return;
      }

      router.push(`/results/${data.resultId}`);
    } catch {
      setSubmitError("בעיית תקשורת עם השרת. בדוק/י את החיבור ונסה/י שוב.");
      setStep("details");
    }
  }

  if (step === "details" || step === "submitting") {
    return (
      <div className="max-w-md w-full mx-auto card p-8 space-y-4 text-right">
        <h2 className="font-display text-xl font-bold text-ink">כמעט סיימת!</h2>
        <p className="text-sm text-ink-dim">
          אנחנו שומרים רק שם וכיתה - כדי שהמורה שלך יוכל/תוכל לראות את התוצאה.
        </p>
        <div className="space-y-4">
          <div>
            <label className="block text-xs text-ink-dim mb-1.5" htmlFor="fullName">
              שם מלא
            </label>
            <input
              id="fullName"
              className="focus-ring w-full rounded-lg border border-border-light bg-bg text-ink px-3.5 py-3 text-sm"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="לדוגמה: נועה כהן"
            />
          </div>
          <div>
            <label className="block text-xs text-ink-dim mb-1.5" htmlFor="className">
              כיתה
            </label>
            <input
              id="className"
              className="focus-ring w-full rounded-lg border border-border-light bg-bg text-ink px-3.5 py-3 text-sm"
              value={className}
              onChange={(e) => setClassName(e.target.value)}
              placeholder="לדוגמה: י'3"
            />
          </div>
        </div>
        {formError && <p className="text-riasec-R text-sm">{formError}</p>}
        {submitError && <p className="text-riasec-R text-sm">{submitError}</p>}
        <div className="flex gap-3">
          <button
            onClick={() => setStep("quiz")}
            disabled={step === "submitting"}
            className="focus-ring px-4 py-3 text-ink-dim border border-border-light rounded-xl disabled:opacity-40"
          >
            → חזרה לשאלות
          </button>
          <button
            onClick={submitQuiz}
            disabled={step === "submitting"}
            className="focus-ring flex-1 bg-gold hover:-translate-y-0.5 text-[#1a1305] font-bold rounded-xl px-6 py-3.5 disabled:opacity-60 transition-transform"
          >
            {step === "submitting" ? "שולח..." : "הצג/י את התוצאה שלי ✓"}
          </button>
        </div>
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
        <div className="flex justify-between text-xs text-ink-dim mb-2">
          <span>
            שאלה {current + 1} מתוך {questions.length}
          </span>
          <span>{overallProgress}% הושלם</span>
        </div>
        <div className="flex gap-1" role="progressbar" aria-valuenow={overallProgress} aria-valuemin={0} aria-valuemax={100}>
          {RIASEC_ORDER.map((key) => {
            const { done, total } = categoryProgress[key];
            const pct = total ? Math.round((100 * done) / total) : 0;
            return (
              <div key={key} className="flex-1 h-1.5 rounded bg-border overflow-hidden">
                <div
                  className="h-full transition-all duration-300"
                  style={{ width: `${pct}%`, backgroundColor: RIASEC_META[key].color }}
                />
              </div>
            );
          })}
        </div>
      </div>

      <div className="card p-7 min-h-[220px] flex flex-col justify-between text-right">
        <div>
          <p className="text-xs text-ink-dim mb-2">עד כמה היית נהנה/ת מ...</p>
          <p className="font-display text-2xl font-bold leading-snug mb-7">{question.text}</p>
        </div>

        <div className="flex flex-col gap-2.5">
          {LIKERT_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              onClick={() => selectAnswer(opt.value)}
              className={`focus-ring rounded-xl border px-4 py-3.5 text-right transition-colors ${
                selectedValue === opt.value
                  ? "border-gold bg-gold/10 text-ink font-bold"
                  : "border-border-light bg-bg hover:border-gold-dim hover:bg-[#152238]"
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
          className="focus-ring px-4 py-2 text-ink-dim disabled:opacity-30 hover:text-ink border border-border-light rounded-lg bg-transparent"
        >
          → הקודם
        </button>

        {current === questions.length - 1 && allAnswered && (
          <button
            onClick={goToDetails}
            className="focus-ring bg-gold hover:-translate-y-0.5 text-[#1a1305] font-bold rounded-xl px-6 py-3 transition-transform"
          >
            סיימתי - לקבלת התוצאה ⟵
          </button>
        )}

        {current < questions.length - 1 && selectedValue !== undefined && (
          <button
            onClick={() => setCurrent((c) => c + 1)}
            className="focus-ring px-4 py-2 text-gold hover:text-gold-dim font-medium"
          >
            הבא ⟵
          </button>
        )}
      </div>
    </div>
  );
}
