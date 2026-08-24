import RiasecRadarChart from "./RiasecRadarChart";
import PrintButton from "./PrintButton";
import { RIASEC_META, RIASEC_ORDER, RiasecKey } from "@/lib/riasec";
import { getCombinationInsight, getCareerSuggestions } from "@/lib/insights";

export interface ResultViewData {
  studentName: string;
  className: string;
  createdAt: Date;
  hollandCode: string;
  isTie: boolean;
  attentionCheckFailed: boolean;
  percent: Record<RiasecKey, number>;
  raw: Record<RiasecKey, number>;
  showTeacherFlags?: boolean;
}

export default function ResultView({ data }: { data: ResultViewData }) {
  const topThree = data.hollandCode.split("") as RiasecKey[];
  const insight = getCombinationInsight(topThree);
  const careers = getCareerSuggestions(topThree);

  const sortedForList = [...RIASEC_ORDER].sort((a, b) => data.percent[b] - data.percent[a]);

  return (
    <div className="max-w-3xl w-full mx-auto space-y-8 pb-16">
      <header className="text-center space-y-2">
        <p className="text-slate-500">התוצאה של</p>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
          {data.studentName} · כיתה {data.className}
        </h1>
        <p className="text-sm text-slate-400">
          {new Date(data.createdAt).toLocaleDateString("he-IL", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>
      </header>

      {data.showTeacherFlags && (data.attentionCheckFailed || data.isTie) && (
        <div className="no-print bg-amber-50 border border-amber-300 rounded-xl p-4 text-sm text-amber-900 space-y-1">
          <p className="font-semibold">🔎 לתשומת לב המורה:</p>
          {data.attentionCheckFailed && (
            <p>ייתכן שנדרש מענה חוזר - התלמיד/ה לא ענה/תה כצפוי על שאלות בקרת התשומת-לב.</p>
          )}
          {data.isTie && <p>קיים תיקו בין קטגוריות מובילות - הקוד נקבע לפי סדר קנוני.</p>}
        </div>
      )}

      <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
        <RiasecRadarChart percent={data.percent} />
      </section>

      <section className="text-center space-y-3">
        <p className="text-slate-500">קוד הולנד שלך</p>
        <div className="flex justify-center gap-3">
          {topThree.map((key) => (
            <div
              key={key}
              className="rounded-2xl px-5 py-4 text-white font-bold text-2xl shadow-md"
              style={{ backgroundColor: RIASEC_META[key].color }}
            >
              {key}
            </div>
          ))}
        </div>
        <p className="text-lg font-semibold text-slate-800">
          {topThree.map((k) => RIASEC_META[k].name).join(" + ")}
        </p>
        {data.isTie && (
          <p className="text-sm text-slate-500">
            (יש לך תיקו בין כמה תחומים - זה בסדר גמור, זה רק אומר שיש לך יותר מתחום עניין דומיננטי אחד)
          </p>
        )}
      </section>

      <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 space-y-4 text-right">
        <h2 className="text-xl font-bold text-slate-900">{insight.title}</h2>
        <p className="text-slate-700 leading-relaxed">{insight.description}</p>

        {insight.strengths.length > 0 && (
          <div>
            <h3 className="font-semibold text-slate-800 mb-2">החוזקות שלך:</h3>
            <ul className="flex flex-wrap gap-2">
              {insight.strengths.map((s) => (
                <li
                  key={s}
                  className="bg-brand-50 text-brand-700 text-sm rounded-full px-3 py-1 border border-brand-100"
                >
                  {s}
                </li>
              ))}
            </ul>
          </div>
        )}

        {insight.workStyle && (
          <div>
            <h3 className="font-semibold text-slate-800 mb-1">סגנון עבודה מועדף:</h3>
            <p className="text-slate-600">{insight.workStyle}</p>
          </div>
        )}
      </section>

      <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 text-right">
        <h2 className="text-xl font-bold text-slate-900 mb-4">
          מסלולי לימוד ומקצועות שכדאי להכיר 🎓
        </h2>
        <div className="grid sm:grid-cols-2 gap-2">
          {careers.map((c) => (
            <div key={c} className="flex items-center gap-2 bg-slate-50 rounded-lg px-3 py-2 text-slate-700 text-sm">
              <span className="text-brand-600">•</span>
              {c}
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 text-right">
        <h2 className="text-lg font-bold text-slate-900 mb-3">פירוט הציונים לפי קטגוריה</h2>
        <div className="space-y-2">
          {sortedForList.map((key) => (
            <div key={key} className="flex items-center gap-3">
              <span className="w-32 text-sm text-slate-600 shrink-0">{RIASEC_META[key].name}</span>
              <div className="flex-1 bg-slate-100 rounded-full h-3 overflow-hidden">
                <div
                  className="h-3 rounded-full"
                  style={{ width: `${data.percent[key]}%`, backgroundColor: RIASEC_META[key].color }}
                />
              </div>
              <span className="w-10 text-sm text-slate-500 text-left">{data.percent[key]}%</span>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-slate-100 border border-slate-200 rounded-xl p-5 text-sm text-slate-600 leading-relaxed">
        <strong className="block text-slate-800 mb-1">⚠️ דיסקליימר חשוב</strong>
        זהו כלי לחקר עצמי ולהעלאת מודעות בלבד, ולא אבחון פסיכולוגי או מבחן
        כישרון. התוצאה משקפת <strong>תחומי עניין</strong> - לא יכולת, לא כישרון
        ולא הבטחה להצלחה במקצוע כלשהו. כדאי להשתמש בתוצאה כנקודת פתיחה לשיחה
        עם יועצת חינוכית, הורים או מורים - ולא כהחלטה סופית.
      </section>

      <div className="text-center no-print">
        <PrintButton />
      </div>
    </div>
  );
}
