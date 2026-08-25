import { notFound } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { CATEGORY_META, CATEGORY_ORDER, RiasecLetter } from "@/lib/categories";
import { getComboEntry } from "@/lib/hollandCombinations";
import RadarChart from "@/components/RadarChart";
import PrintButton from "@/components/PrintButton";

export default async function ResultsPage({ params }: { params: { id: string } }) {
  const result = await prisma.result.findUnique({
    where: { id: params.id },
    include: { student: true },
  });

  if (!result) notFound();

  const percents: Record<RiasecLetter, number> = {
    R: result.percentR,
    I: result.percentI,
    A: result.percentA,
    S: result.percentS,
    E: result.percentE,
    C: result.percentC,
  };

  const topThree = result.hollandCode.split("") as RiasecLetter[];
  const combo = getComboEntry(result.hollandCode);

  return (
    <main className="max-w-4xl mx-auto px-6 py-10 md:py-16">
      <div className="no-print flex justify-between items-center mb-6">
        <Link href="/" className="text-sm font-bold text-brand-ink/60 hover:text-brand-ink">
          ← בחזרה לדף הבית
        </Link>
        <PrintButton />
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-black/5 p-8 md:p-12">
        <div className="text-sm font-bold text-e mb-2">תוצאת האבחון של</div>
        <h1 className="text-3xl md:text-4xl font-extrabold mb-1">
          {result.student.fullName}
        </h1>
        <div className="text-brand-ink/60 mb-8">
          כיתה {result.student.className} · {result.createdAt.toLocaleDateString("he-IL")}
        </div>

        {result.attentionFlag && (
          <div className="no-print bg-amber-50 border border-amber-300 text-amber-800 rounded-2xl px-5 py-3 text-sm font-semibold mb-8">
            ⚠️ למורה/ת: תבנית המענה בשאלוני הבקרה מעידה שייתכן שנדרש מענה חוזר
            לתוצאה מדויקת יותר.
          </div>
        )}

        <div className="grid md:grid-cols-2 gap-8 items-center mb-10">
          <RadarChart percents={percents} />
          <div>
            <div className="text-sm font-bold text-brand-ink/60 mb-2">קוד הולנד שלך</div>
            <div className="flex gap-2 mb-4">
              {topThree.map((letter) => (
                <span
                  key={letter}
                  className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl font-extrabold text-white shadow-sm"
                  style={{ backgroundColor: CATEGORY_META[letter].color }}
                >
                  {letter}
                </span>
              ))}
            </div>
            <ul className="space-y-1 text-brand-ink/80">
              {topThree.map((letter) => (
                <li key={letter}>
                  <strong>{letter}</strong> - {CATEGORY_META[letter].name}
                </li>
              ))}
            </ul>
            {result.hasTie && (
              <p className="text-xs text-brand-ink/50 mt-3">
                * היה שוויון בציון בין שתי קטגוריות בגבול השלישייה המובילה - שווה
                לשים לב גם לקטגוריה הרביעית בגרף.
              </p>
            )}
          </div>
        </div>

        {combo && (
          <>
            <section className="mb-10">
              <h2 className="text-xl font-extrabold mb-3">מה זה אומר עליך?</h2>
              <p className="leading-8 text-brand-ink/85 mb-5">{combo.description}</p>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="bg-brand-bg rounded-2xl p-5">
                  <div className="font-bold mb-2">חוזקות בולטות</div>
                  <ul className="list-disc pr-5 space-y-1 text-brand-ink/80">
                    {combo.strengths.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </div>
                <div className="bg-brand-bg rounded-2xl p-5">
                  <div className="font-bold mb-2">סגנון עבודה מועדף</div>
                  <p className="text-brand-ink/80 leading-7">{combo.workStyle}</p>
                </div>
              </div>
            </section>

            <section className="mb-10">
              <h2 className="text-xl font-extrabold mb-3">
                כיווני לימוד ומקצועות שכדאי להכיר
              </h2>
              <p className="text-sm text-brand-ink/60 mb-4">
                אלה הצעות לחקירה עצמית, לא רשימה סגורה - כדאי לבדוק גם תחומים
                שנשמעים פחות מוכרים.
              </p>
              <div className="flex flex-wrap gap-2">
                {combo.careers.map((c) => (
                  <span
                    key={c}
                    className="px-4 py-2 rounded-full bg-brand-bg border border-black/5 text-sm font-semibold"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </section>
          </>
        )}

        <section className="mb-8">
          <h2 className="text-xl font-extrabold mb-3">כל שש הקטגוריות</h2>
          <div className="space-y-3">
            {CATEGORY_ORDER.map((letter) => (
              <div key={letter} className="flex items-center gap-3">
                <div className="w-28 text-sm font-bold">{CATEGORY_META[letter].short}</div>
                <div className="flex-1 h-3 rounded-full bg-black/5 overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${Math.max(0, percents[letter])}%`,
                      backgroundColor: CATEGORY_META[letter].color,
                    }}
                  />
                </div>
                <div className="w-10 text-sm text-brand-ink/60 text-left">
                  {Math.max(0, percents[letter])}%
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="bg-brand-bg rounded-2xl p-5 text-sm leading-7 text-brand-ink/70">
          <strong>חשוב לדעת:</strong> זהו כלי לחקר עצמי של תחומי עניין, מבוסס על
          מודל RIASEC (קודי הולנד) - ואינו אבחון דטרמיניסטי, מבחן כישרון, או הבטחה
          להצלחה במקצוע כלשהו. התוצאה משקפת מה מעניין אותך היום, וזה יכול
          להשתנות. מומלץ לשוחח על התוצאה עם יועצת חינוכית או איש/אשת מקצוע לפני
          קבלת החלטות משמעותיות.
        </div>
      </div>
    </main>
  );
}
