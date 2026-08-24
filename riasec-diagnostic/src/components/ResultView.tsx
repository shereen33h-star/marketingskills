import RiasecHexRadar from "./RiasecHexRadar";
import PrintButton from "./PrintButton";
import { RIASEC_META, RIASEC_ORDER, RiasecKey } from "@/lib/riasec";
import { getCombinationInsight, getCareerSuggestions } from "@/lib/insights";

export interface ResultViewData {
  resultId: string;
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

export default function ResultView({
  data,
  hideActions = false,
}: {
  data: ResultViewData;
  /** true כשמדובר בעמוד שמיועד ליצוא ל-PDF - מסתיר כפתורי פעולה שלא רלוונטיים בתוך הקובץ */
  hideActions?: boolean;
}) {
  const topThree = data.hollandCode.split("") as RiasecKey[];
  const insight = getCombinationInsight(topThree);
  const careers = getCareerSuggestions(topThree);

  const sortedForList = [...RIASEC_ORDER].sort((a, b) => data.percent[b] - data.percent[a]);

  return (
    <div className="max-w-3xl w-full mx-auto space-y-6 pb-16 text-right">
      <div className="card p-8">
        <div className="eyebrow mb-2">
          התוצאה של {data.studentName} · כיתה {data.className}
        </div>
        <p className="text-xs text-ink-dim/70 mb-6">
          {new Date(data.createdAt).toLocaleDateString("he-IL", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>

        {data.showTeacherFlags && (data.attentionCheckFailed || data.isTie) && (
          <div className="no-print bg-riasec-S/10 border border-riasec-S/40 rounded-xl p-4 text-sm text-ink space-y-1 mb-6">
            <p className="font-semibold">🔎 לתשומת לב המורה:</p>
            {data.attentionCheckFailed && (
              <p className="text-ink-dim">
                ייתכן שנדרש מענה חוזר - התלמיד/ה לא ענה/תה כצפוי על שאלות בקרת התשומת-לב.
              </p>
            )}
            {data.isTie && <p className="text-ink-dim">קיים תיקו בין קטגוריות מובילות - הקוד נקבע לפי סדר קנוני.</p>}
          </div>
        )}

        <div className="flex justify-center gap-1 mb-1">
          {topThree.map((key) => (
            <span
              key={key}
              className="font-display font-black text-5xl sm:text-6xl leading-none"
              style={{ color: RIASEC_META[key].color }}
            >
              {key}
            </span>
          ))}
        </div>
        <p className="text-center text-ink-dim text-sm mb-6">
          {topThree.map((k) => RIASEC_META[k].name).join(" · ")}
        </p>
        {data.isTie && (
          <p className="text-center text-xs text-ink-dim/70 mb-6">
            (יש לך תיקו בין כמה תחומים - זה בסדר גמור, זה רק אומר שיש לך יותר מתחום עניין דומיננטי אחד)
          </p>
        )}

        <div className="flex justify-center my-2">
          <div className="w-full max-w-[360px]">
            <RiasecHexRadar percent={data.percent} />
          </div>
        </div>

        <div className="flex flex-wrap gap-x-5 gap-y-2 justify-center text-xs mb-2">
          {RIASEC_ORDER.map((key) => (
            <span key={key} className="text-ink-dim inline-flex items-center gap-1.5">
              <span
                className="inline-block w-2.5 h-2.5 rounded-full"
                style={{ backgroundColor: RIASEC_META[key].color }}
              />
              {key} - {RIASEC_META[key].name}
            </span>
          ))}
        </div>
      </div>

      <div className="card p-8">
        <div className="pr-4 mb-5 border-r-[3px] border-gold">
          <h2 className="font-display text-lg font-bold text-ink mb-1.5">{insight.title}</h2>
          <p className="text-ink-dim leading-relaxed text-sm">{insight.description}</p>
        </div>

        {insight.strengths.length > 0 && (
          <div className="mb-5">
            <h3 className="font-semibold text-ink text-sm mb-2">החוזקות שלך:</h3>
            <ul className="flex flex-wrap gap-2">
              {insight.strengths.map((s) => (
                <li
                  key={s}
                  className="bg-gold/10 text-gold text-xs rounded-full px-3 py-1 border border-gold/30"
                >
                  {s}
                </li>
              ))}
            </ul>
          </div>
        )}

        {insight.workStyle && (
          <div>
            <h3 className="font-semibold text-ink text-sm mb-1">סגנון עבודה מועדף:</h3>
            <p className="text-ink-dim text-sm">{insight.workStyle}</p>
          </div>
        )}
      </div>

      <div className="card p-8">
        <h2 className="font-display text-lg font-bold text-ink mb-1">
          מסלולי לימוד ומקצועות שכדאי להכיר 🎓
        </h2>
        <p className="text-ink-dim text-xs mb-5">בהתבסס על קוד ההולנד שלך: {data.hollandCode}</p>
        <div className="grid sm:grid-cols-2 gap-2">
          {careers.map((c) => (
            <div key={c} className="flex items-center gap-2 bg-bg/60 border border-border rounded-lg px-3 py-2 text-ink-dim text-sm">
              <span className="text-gold">•</span>
              {c}
            </div>
          ))}
        </div>
      </div>

      <div className="card p-8">
        <h2 className="font-display text-base font-bold text-ink mb-4">פירוט הציונים לפי קטגוריה</h2>
        <div className="space-y-2.5">
          {sortedForList.map((key) => (
            <div key={key} className="flex items-center gap-3">
              <span className="w-32 text-xs text-ink-dim shrink-0">{RIASEC_META[key].name}</span>
              <div className="flex-1 bg-border rounded-full h-2.5 overflow-hidden">
                <div
                  className="h-2.5 rounded-full"
                  style={{ width: `${data.percent[key]}%`, backgroundColor: RIASEC_META[key].color }}
                />
              </div>
              <span className="w-9 text-xs text-ink-dim text-left">{data.percent[key]}%</span>
            </div>
          ))}
        </div>
      </div>

      <div className="border border-dashed border-border-light rounded-xl p-5 text-sm text-ink-dim leading-relaxed">
        <strong className="block text-ink mb-1">⚠️ דיסקליימר חשוב</strong>
        זהו כלי לחקר עצמי ולהעלאת מודעות בלבד, ולא אבחון פסיכולוגי או מבחן
        כישרון. התוצאה משקפת <strong className="text-ink">תחומי עניין</strong> - לא יכולת, לא כישרון
        ולא הבטחה להצלחה במקצוע כלשהו. כדאי להשתמש בתוצאה כנקודת פתיחה לשיחה
        עם יועצת חינוכית, הורים או מורים - ולא כהחלטה סופית.
      </div>

      {!hideActions && (
        <div className="text-center no-print space-y-3">
          <a
            href={`/api/results/${data.resultId}/pdf`}
            className="focus-ring inline-block bg-gold hover:-translate-y-0.5 text-[#1a1305] font-bold rounded-xl px-6 py-3 transition-transform"
          >
            ⬇️ הורדת התוצאה כקובץ PDF
          </a>
          <div>
            <PrintButton />
          </div>
        </div>
      )}
    </div>
  );
}
