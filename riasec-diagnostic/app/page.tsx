import Link from "next/link";
import { CATEGORY_META, CATEGORY_ORDER, RiasecLetter } from "@/lib/categories";

const TILE_EMOJI: Record<RiasecLetter, string> = {
  R: "🔧",
  I: "🔬",
  A: "🎨",
  S: "🤝",
  E: "🚀",
  C: "📊",
};

const TILE_ROTATION: Record<RiasecLetter, string> = {
  R: "-6deg",
  I: "4deg",
  A: "-3deg",
  S: "5deg",
  E: "-4deg",
  C: "3deg",
};

export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-hidden flex flex-col items-center justify-center px-6 py-16">
      {/* בועות רקע צבעוניות */}
      <div
        className="blob-drift absolute -top-16 -right-16 w-72 h-72 rounded-full opacity-25 blur-3xl"
        style={{ background: CATEGORY_META.E.color }}
        aria-hidden
      />
      <div
        className="blob-drift absolute -bottom-20 -left-20 w-80 h-80 rounded-full opacity-20 blur-3xl"
        style={{ background: CATEGORY_META.I.color, animationDelay: "2s" }}
        aria-hidden
      />
      <div
        className="blob-drift absolute top-1/3 left-1/2 w-56 h-56 rounded-full opacity-10 blur-3xl"
        style={{ background: CATEGORY_META.A.color, animationDelay: "4s" }}
        aria-hidden
      />

      <div className="relative pop-in max-w-2xl w-full rounded-3xl border-2 border-black/5 bg-white p-10 shadow-xl text-center">
        <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-e/10 px-4 py-1.5 text-sm font-extrabold text-e">
          🧭 כלי לחקר עצמי · מודל RIASEC
        </span>
        <h1 className="mb-4 text-4xl sm:text-5xl font-extrabold leading-tight">
          מה באמת <span className="text-e">מדליק</span> אצלך?
        </h1>
        <p className="mb-8 text-lg leading-8 text-brand-ink/80">
          63 שאלות קלילות, בלי תשובות נכונות או לא נכונות - ובסוף מחכה לך גרף
          צבעוני עם קוד אישי, וכיווני לימוד וקריירה שמתאימים בדיוק לך.
        </p>

        {/* שש הקטגוריות כאריחים משעשעים */}
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 mb-9">
          {CATEGORY_ORDER.map((letter, i) => (
            <div
              key={letter}
              className="float-tile rounded-2xl px-2 py-4 flex flex-col items-center gap-1"
              style={
                {
                  backgroundColor: CATEGORY_META[letter].soft,
                  animationDelay: `${i * 0.25}s`,
                  "--tile-rot": TILE_ROTATION[letter],
                } as React.CSSProperties
              }
              title={CATEGORY_META[letter].name}
            >
              <span className="text-2xl">{TILE_EMOJI[letter]}</span>
              <span
                className="text-xs font-extrabold"
                style={{ color: CATEGORY_META[letter].color }}
              >
                {letter}
              </span>
            </div>
          ))}
        </div>

        <Link
          href="/quiz"
          className="inline-block rounded-2xl bg-e text-white font-extrabold text-lg px-9 py-4 shadow-lg hover:brightness-95 hover:-translate-y-0.5 active:translate-y-0 transition"
        >
          יאללה, בואו נגלה! ✨
        </Link>

        <div className="mt-8 text-xs text-brand-ink/50 leading-6">
          כלי לחקר עצמי בלבד, אינו אבחון פסיכולוגי או הבטחה להצלחה.{" "}
          <Link href="/teacher" className="underline hover:text-brand-ink">
            כניסת מורה/ת
          </Link>
        </div>
      </div>
    </main>
  );
}
