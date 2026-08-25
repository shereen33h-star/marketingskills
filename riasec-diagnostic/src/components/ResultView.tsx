"use client";

import RiasecHexRadar from "./RiasecHexRadar";
import PrintButton from "./PrintButton";
import LanguageToggle from "./LanguageToggle";
import { DIMENSIONS, RIASEC_ORDER, RiasecKey, SKILL_DIMENSIONS, FIELD_DIMENSIONS } from "@/lib/dimensions";
import { getCombinationInsight, getCareerSuggestions } from "@/lib/insights";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { DimensionScore } from "@/lib/scoring";

export interface ResultViewData {
  resultId: string;
  studentName: string;
  className: string;
  createdAt: Date;
  hollandCode: string;
  isTie: boolean;
  attentionCheckFailed: boolean;
  dimensions: Record<string, DimensionScore>;
  aiSummary: string | null;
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
  const { lang, tr } = useLanguage();

  const topThree = data.hollandCode.split("") as RiasecKey[];
  const insight = getCombinationInsight(topThree);
  const careers = getCareerSuggestions(topThree);

  const percent: Record<RiasecKey, number> = {
    R: data.dimensions.R?.percent ?? 0,
    I: data.dimensions.I?.percent ?? 0,
    A: data.dimensions.A?.percent ?? 0,
    S: data.dimensions.S?.percent ?? 0,
    E: data.dimensions.E?.percent ?? 0,
    C: data.dimensions.C?.percent ?? 0,
  };
  const sortedRiasec = [...RIASEC_ORDER].sort((a, b) => percent[b] - percent[a]);

  const topSkills = [...SKILL_DIMENSIONS]
    .sort((a, b) => (data.dimensions[b.code]?.percent ?? 0) - (data.dimensions[a.code]?.percent ?? 0))
    .slice(0, 5);
  const topFields = [...FIELD_DIMENSIONS]
    .sort((a, b) => (data.dimensions[b.code]?.percent ?? 0) - (data.dimensions[a.code]?.percent ?? 0))
    .slice(0, 5);

  return (
    <div className="max-w-3xl w-full mx-auto space-y-6 pb-16 text-right">
      <div className="card p-8">
        <div className="flex justify-between items-start mb-2">
          <div className="eyebrow">
            {tr("resultsFor", { name: data.studentName, className: data.className })}
          </div>
          {!hideActions && (
            <div className="no-print">
              <LanguageToggle />
            </div>
          )}
        </div>
        <p className="text-xs text-ink-dim/70 mb-6">
          {new Date(data.createdAt).toLocaleDateString(lang === "ar" ? "ar" : "he-IL", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>

        {data.showTeacherFlags && (data.attentionCheckFailed || data.isTie) && (
          <div className="no-print bg-riasec-S/10 border border-riasec-S/40 rounded-xl p-4 text-sm text-ink space-y-1 mb-6">
            <p className="font-semibold">{tr("teacherFlagTitle")}</p>
            {data.attentionCheckFailed && <p className="text-ink-dim">{tr("teacherFlagPattern")}</p>}
            {data.isTie && <p className="text-ink-dim">{tr("teacherFlagTie")}</p>}
          </div>
        )}

        <p className="text-center text-ink-dim text-xs mb-1">{tr("hollandCodeLabel")}</p>
        <div className="flex justify-center gap-1 mb-1">
          {topThree.map((key) => (
            <span
              key={key}
              className="font-display font-black text-5xl sm:text-6xl leading-none"
              style={{ color: DIMENSIONS[key].color }}
            >
              {key}
            </span>
          ))}
        </div>
        <p className="text-center text-ink-dim text-sm mb-6">
          {topThree.map((k) => DIMENSIONS[k][lang]).join(" · ")}
        </p>
        {data.isTie && <p className="text-center text-xs text-ink-dim/70 mb-6">{tr("tieNote")}</p>}

        <div className="flex justify-center my-2">
          <div className="w-full max-w-[360px]">
            <RiasecHexRadar percent={percent} />
          </div>
        </div>

        <div className="flex flex-wrap gap-x-5 gap-y-2 justify-center text-xs mb-2">
          {RIASEC_ORDER.map((key) => (
            <span key={key} className="text-ink-dim inline-flex items-center gap-1.5">
              <span
                className="inline-block w-2.5 h-2.5 rounded-full"
                style={{ backgroundColor: DIMENSIONS[key].color }}
              />
              {key} - {DIMENSIONS[key][lang]}
            </span>
          ))}
        </div>
      </div>

      {data.aiSummary && (
        <div className="card p-8">
          <h2 className="font-display text-lg font-bold text-ink mb-3">{tr("aiInsightTitle")}</h2>
          <p className="text-ink-dim leading-relaxed text-sm whitespace-pre-line">{data.aiSummary}</p>
        </div>
      )}

      <div className="card p-8">
        <div className="pr-4 mb-5 border-r-[3px] border-gold">
          <h2 className="font-display text-lg font-bold text-ink mb-1.5">{insight.title}</h2>
          <p className="text-ink-dim leading-relaxed text-sm">{insight.description}</p>
        </div>

        {insight.strengths.length > 0 && (
          <div className="mb-5">
            <h3 className="font-semibold text-ink text-sm mb-2">{tr("strengthsTitle")}</h3>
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
            <h3 className="font-semibold text-ink text-sm mb-1">{tr("workStyleTitle")}</h3>
            <p className="text-ink-dim text-sm">{insight.workStyle}</p>
          </div>
        )}
      </div>

      <div className="card p-8">
        <h2 className="font-display text-base font-bold text-ink mb-1">{tr("skillsTitle")}</h2>
        <p className="text-ink-dim text-xs mb-4">{tr("skillsSubtitle")}</p>
        <div className="grid sm:grid-cols-2 gap-2">
          {topSkills.map((d) => (
            <div key={d.code} className="flex items-center justify-between bg-bg/60 border border-border rounded-lg px-3 py-2 text-sm">
              <span className="text-ink-dim">{d[lang]}</span>
              <span className="text-gold text-xs font-semibold">{data.dimensions[d.code]?.percent ?? 0}%</span>
            </div>
          ))}
        </div>
      </div>

      <div className="card p-8">
        <h2 className="font-display text-lg font-bold text-ink mb-1">{tr("careersTitle")}</h2>
        <p className="text-ink-dim text-xs mb-5">{tr("careersSubtitle", { code: data.hollandCode })}</p>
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
        <h2 className="font-display text-base font-bold text-ink mb-1">{tr("fieldsTitle")}</h2>
        <p className="text-ink-dim text-xs mb-4">{tr("fieldsSubtitle")}</p>
        <div className="space-y-2.5">
          {topFields.map((d) => (
            <div key={d.code} className="flex items-center gap-3">
              <span className="w-40 text-xs text-ink-dim shrink-0">{d[lang]}</span>
              <div className="flex-1 bg-border rounded-full h-2.5 overflow-hidden">
                <div
                  className="h-2.5 rounded-full"
                  style={{ width: `${data.dimensions[d.code]?.percent ?? 0}%`, backgroundColor: d.color }}
                />
              </div>
              <span className="w-9 text-xs text-ink-dim text-left">{data.dimensions[d.code]?.percent ?? 0}%</span>
            </div>
          ))}
        </div>
      </div>

      <div className="card p-8">
        <h2 className="font-display text-base font-bold text-ink mb-4">{tr("breakdownTitle")}</h2>
        <div className="space-y-2.5">
          {sortedRiasec.map((key) => (
            <div key={key} className="flex items-center gap-3">
              <span className="w-32 text-xs text-ink-dim shrink-0">{DIMENSIONS[key][lang]}</span>
              <div className="flex-1 bg-border rounded-full h-2.5 overflow-hidden">
                <div
                  className="h-2.5 rounded-full"
                  style={{ width: `${percent[key]}%`, backgroundColor: DIMENSIONS[key].color }}
                />
              </div>
              <span className="w-9 text-xs text-ink-dim text-left">{percent[key]}%</span>
            </div>
          ))}
        </div>
      </div>

      <div className="border border-dashed border-border-light rounded-xl p-5 text-sm text-ink-dim leading-relaxed">
        <strong className="block text-ink mb-1">{tr("disclaimerTitle")}</strong>
        {tr("disclaimerBody")}
      </div>

      {!hideActions && (
        <div className="text-center no-print space-y-3">
          <a
            href={`/api/results/${data.resultId}/pdf`}
            className="focus-ring inline-block bg-gold hover:-translate-y-0.5 text-[#1a1305] font-bold rounded-xl px-6 py-3 transition-transform"
          >
            {tr("downloadPdf")}
          </a>
          <div>
            <PrintButton />
          </div>
        </div>
      )}
    </div>
  );
}
