"use client";

import Link from "next/link";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import LanguageToggle from "@/components/LanguageToggle";

export default function HomePage() {
  const { tr } = useLanguage();

  return (
    <main className="min-h-screen flex flex-col items-center px-4 py-12">
      <div className="max-w-2xl w-full space-y-6">
        <div className="card p-9 text-right">
          <div className="flex justify-between items-start mb-2">
            <div className="eyebrow">{tr("appTagline")}</div>
            <LanguageToggle />
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-black leading-tight mb-4">
            {tr("homeTitle")}
          </h1>
          <p className="text-ink-dim text-base leading-relaxed mb-6">{tr("homeLead")}</p>

          <div className="bg-bg/60 border border-border rounded-xl p-5 space-y-2 mb-6">
            <h2 className="font-semibold text-ink text-base mb-1">{tr("homeHowTitle")}</h2>
            <ul className="space-y-1.5 text-ink-dim text-sm">
              <li>{tr("homeHow1")}</li>
              <li>{tr("homeHow2")}</li>
              <li>{tr("homeHow3")}</li>
              <li>{tr("homeHow4")}</li>
            </ul>
          </div>

          <div className="border border-dashed border-border-light rounded-xl p-4 text-sm text-ink-dim leading-relaxed mb-7">
            <strong className="text-ink">{tr("homeDisclaimerTitle")}</strong> {tr("homeDisclaimer")}
          </div>

          <Link
            href="/quiz"
            className="focus-ring inline-flex items-center gap-2 bg-gold hover:-translate-y-0.5 text-[#1a1305] font-bold text-base rounded-xl px-7 py-3.5 shadow-[0_10px_20px_-8px_rgba(212,175,55,0.5)] transition-transform"
          >
            {tr("homeStart")}
          </Link>
        </div>

        <div className="text-center">
          <Link href="/teacher/login" className="text-sm text-ink-dim/70 hover:text-ink-dim underline">
            {tr("teacherLoginLink")}
          </Link>
        </div>
      </div>
    </main>
  );
}
