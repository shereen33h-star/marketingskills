"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Question, t } from "@/lib/questions";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import LanguageToggle from "./LanguageToggle";

interface Props {
  questions: Question[];
}

type Step = "quiz" | "details" | "submitting";

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function QuizRunner({ questions }: Props) {
  const router = useRouter();
  const { lang, tr } = useLanguage();

  const [step, setStep] = useState<Step>("quiz");
  const [fullName, setFullName] = useState("");
  const [className, setClassName] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);

  // סדר האפשרויות מעורבב פעם אחת לכל שאלה (נשמר גם בניווט אחורה), התוכן והניקוד נשארים צמודים לאפשרות
  const shuffledOrders = useMemo(
    () => questions.map((q) => shuffle(q.options)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  const overallProgress = Math.round((Object.keys(answers).length / questions.length) * 100);

  function selectAnswer(key: string) {
    const question = questions[current];
    setAnswers((prev) => ({ ...prev, [question.id]: key }));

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
      setFormError(tr("detailsMissingFields"));
      return;
    }
    setFormError(null);
    setSubmitError(null);
    setStep("submitting");

    const payload = {
      fullName: fullName.trim(),
      className: className.trim(),
      language: lang,
      answers: Object.entries(answers).map(([questionId, selectedKey]) => ({ questionId, selectedKey })),
    };

    try {
      const res = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok) {
        setSubmitError(data.error ?? tr("submitGenericError"));
        setStep("details");
        return;
      }

      router.push(`/results/${data.resultId}`);
    } catch {
      setSubmitError(tr("submitNetworkError"));
      setStep("details");
    }
  }

  if (step === "details" || step === "submitting") {
    return (
      <div className="max-w-md w-full mx-auto card p-8 space-y-4 text-right">
        <div className="flex justify-between items-center">
          <h2 className="font-display text-xl font-bold text-ink">{tr("detailsTitle")}</h2>
          <LanguageToggle />
        </div>
        <p className="text-sm text-ink-dim">{tr("detailsLead")}</p>
        <div className="space-y-4">
          <div>
            <label className="block text-xs text-ink-dim mb-1.5" htmlFor="fullName">
              {tr("detailsNameLabel")}
            </label>
            <input
              id="fullName"
              className="focus-ring w-full rounded-lg border border-border-light bg-bg text-ink px-3.5 py-3 text-sm"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder={tr("detailsNamePlaceholder")}
            />
          </div>
          <div>
            <label className="block text-xs text-ink-dim mb-1.5" htmlFor="className">
              {tr("detailsClassLabel")}
            </label>
            <input
              id="className"
              className="focus-ring w-full rounded-lg border border-border-light bg-bg text-ink px-3.5 py-3 text-sm"
              value={className}
              onChange={(e) => setClassName(e.target.value)}
              placeholder={tr("detailsClassPlaceholder")}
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
            {tr("detailsBack")}
          </button>
          <button
            onClick={submitQuiz}
            disabled={step === "submitting"}
            className="focus-ring flex-1 bg-gold hover:-translate-y-0.5 text-[#1a1305] font-bold rounded-xl px-6 py-3.5 disabled:opacity-60 transition-transform"
          >
            {step === "submitting" ? tr("detailsSubmitting") : tr("detailsSubmit")}
          </button>
        </div>
      </div>
    );
  }

  const question = questions[current];
  const options = shuffledOrders[current];
  const selectedKey = answers[question?.id];
  const answeredCount = Object.keys(answers).length;
  const allAnswered = answeredCount === questions.length;

  return (
    <div className="max-w-xl w-full mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <div className="flex-1">
          <div className="flex justify-between text-xs text-ink-dim mb-2">
            <span>{tr("quizProgress", { current: current + 1, total: questions.length })}</span>
            <span>{tr("quizPercentDone", { percent: overallProgress })}</span>
          </div>
          <div className="w-full h-1.5 rounded bg-border overflow-hidden" role="progressbar" aria-valuenow={overallProgress} aria-valuemin={0} aria-valuemax={100}>
            <div className="h-full bg-gold transition-all duration-300" style={{ width: `${overallProgress}%` }} />
          </div>
        </div>
        <div className="mr-4">
          <LanguageToggle />
        </div>
      </div>

      <div className="card p-7 min-h-[220px] flex flex-col justify-between text-right">
        <p className="font-display text-2xl font-bold leading-snug mb-7">{t(question.text, lang)}</p>

        <div className="flex flex-col gap-2.5">
          {options.map((opt) => (
            <button
              key={opt.key}
              onClick={() => selectAnswer(opt.key)}
              className={`focus-ring rounded-xl border px-4 py-3.5 text-right transition-colors ${
                selectedKey === opt.key
                  ? "border-gold bg-gold/10 text-ink font-bold"
                  : "border-border-light bg-bg hover:border-gold-dim hover:bg-[#152238]"
              }`}
            >
              {t(opt.text, lang)}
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
          {tr("quizPrev")}
        </button>

        {current === questions.length - 1 && allAnswered && (
          <button
            onClick={goToDetails}
            className="focus-ring bg-gold hover:-translate-y-0.5 text-[#1a1305] font-bold rounded-xl px-6 py-3 transition-transform"
          >
            {tr("quizFinish")}
          </button>
        )}

        {current < questions.length - 1 && selectedKey !== undefined && (
          <button
            onClick={() => setCurrent((c) => c + 1)}
            className="focus-ring px-4 py-2 text-gold hover:text-gold-dim font-medium"
          >
            {tr("quizNext")}
          </button>
        )}
      </div>
    </div>
  );
}
