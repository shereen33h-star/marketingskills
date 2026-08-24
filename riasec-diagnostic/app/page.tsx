export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 py-16 text-center">
      <div className="max-w-2xl rounded-3xl border-2 border-riasec-I/10 bg-white p-10 shadow-lg">
        <span className="mb-4 inline-block rounded-full bg-riasec-I/10 px-4 py-1 text-sm font-bold text-riasec-I">
          כלי לחקר עצמי · מודל RIASEC
        </span>
        <h1 className="mb-4 text-3xl font-extrabold leading-tight sm:text-4xl">
          מה מעניין אותך באמת?
        </h1>
        <p className="mb-8 text-lg leading-8 text-brand-ink/80">
          שאלון קצר שעוזר לך לגלות את תחומי העניין המקצועיים והאקדמיים שלך,
          ומציע כיוונים ללימודים ולמסלולי קריירה שמתאימים לך.
        </p>
        <div className="rounded-2xl bg-brand-cream p-4 text-sm text-brand-ink/70">
          🚧 שלב 1 בבנייה: שלד הפרויקט ומודל הנתונים מוכנים. השאלון עצמו, מנוע
          הניקוד, עמוד התוצאות ופאנל המורה יתווספו בשלבים הבאים.
        </div>
      </div>
    </main>
  );
}
