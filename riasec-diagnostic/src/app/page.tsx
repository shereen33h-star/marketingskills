import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col items-center px-4 py-12">
      <div className="max-w-2xl w-full space-y-6">
        <div className="card p-9 text-right">
          <div className="eyebrow mb-2">אבחון תחומי עניין · מבוסס מודל RIASEC</div>
          <h1 className="font-display text-3xl sm:text-4xl font-black leading-tight mb-4">
            מצפן קריירה
          </h1>
          <p className="text-ink-dim text-base leading-relaxed mb-6">
            שאלון קצר וכיפי שיעזור לך להבין אילו תחומי עניין מקצועיים ואקדמיים
            הכי מתאימים לך, בהתבסס על מודל RIASEC המדעי - אותו מודל שעליו
            מבוססים גם כלי ייעוץ תעסוקתי מובילים בעולם.
          </p>

          <div className="bg-bg/60 border border-border rounded-xl p-5 space-y-2 mb-6">
            <h2 className="font-semibold text-ink text-base mb-1">איך זה עובד?</h2>
            <ul className="space-y-1.5 text-ink-dim text-sm">
              <li>📝 105 שאלות קצרות על פעילויות שאולי תאהב/י לעשות</li>
              <li>⏱️ לוקח בערך 12-15 דקות למלא</li>
              <li>📊 בסוף תקבל/י פרופיל אישי עם גרף ופירוט תחומי העניין שלך</li>
              <li>🎓 המלצות למסלולי לימוד ומקצועות שמתאימים לפרופיל שלך</li>
            </ul>
          </div>

          <div className="border border-dashed border-border-light rounded-xl p-4 text-sm text-ink-dim leading-relaxed mb-7">
            <strong className="text-ink">חשוב לדעת:</strong> זהו כלי לחקר עצמי
            בלבד, ולא אבחון פסיכולוגי או מבחן כישרון. התוצאה משקפת תחומי עניין
            - לא הבטחה להצלחה ולא שיפוט של היכולות שלך.
          </div>

          <Link
            href="/quiz"
            className="focus-ring inline-flex items-center gap-2 bg-gold hover:-translate-y-0.5 text-[#1a1305] font-bold text-base rounded-xl px-7 py-3.5 shadow-[0_10px_20px_-8px_rgba(212,175,55,0.5)] transition-transform"
          >
            בואו נתחיל ⟵
          </Link>
        </div>

        <div className="text-center">
          <Link href="/teacher/login" className="text-sm text-ink-dim/70 hover:text-ink-dim underline">
            כניסת מורים
          </Link>
        </div>
      </div>
    </main>
  );
}
