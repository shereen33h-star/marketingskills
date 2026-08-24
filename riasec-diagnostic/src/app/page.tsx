import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 py-12">
      <div className="max-w-2xl w-full text-center space-y-6">
        <div className="text-5xl">🧭</div>
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900">
          מצפן קריירה - גלה/י את תחומי העניין שלך
        </h1>
        <p className="text-lg text-slate-600 leading-relaxed">
          שאלון קצר וכיפי שיעזור לך להבין אילו תחומי עניין מקצועיים ואקדמיים
          הכי מתאימים לך, בהתבסס על מודל RIASEC המדעי - אותו מודל שעליו
          מבוססים גם כלי ייעוץ תעסוקתי מובילים בעולם.
        </p>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 text-right space-y-3">
          <h2 className="font-semibold text-slate-900 text-lg">איך זה עובד?</h2>
          <ul className="space-y-2 text-slate-600">
            <li>📝 63 שאלות קצרות על פעילויות שאולי תאהב/י לעשות</li>
            <li>⏱️ לוקח בערך 10-12 דקות למלא</li>
            <li>📊 בסוף תקבל/י גרף אישי ופירוט של תחומי העניין שלך</li>
            <li>🎓 המלצות למסלולי לימוד ומקצועות שמתאימים לפרופיל שלך</li>
          </ul>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-900 text-right">
          <strong>חשוב לדעת:</strong> זהו כלי לחקר עצמי בלבד, ולא אבחון
          פסיכולוגי או מבחן כישרון. התוצאה משקפת תחומי עניין - לא הבטחה
          להצלחה ולא שיפוט של היכולות שלך. את/ה תמיד יכול/ה להפתיע!
        </div>

        <Link
          href="/quiz"
          className="focus-ring inline-block bg-brand-600 hover:bg-brand-700 text-white font-semibold text-lg rounded-xl px-8 py-4 shadow-md transition-colors"
        >
          בואו נתחיל 🚀
        </Link>

        <div className="pt-6">
          <Link href="/teacher/login" className="text-sm text-slate-400 hover:text-slate-600 underline">
            כניסת מורים
          </Link>
        </div>
      </div>
    </main>
  );
}
