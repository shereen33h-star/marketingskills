"use client";

import { useLanguage } from "@/lib/i18n/LanguageContext";

export default function LanguageToggle() {
  const { lang, setLang, tr } = useLanguage();

  return (
    <button
      onClick={() => setLang(lang === "he" ? "ar" : "he")}
      className="focus-ring text-xs px-3 py-1.5 rounded-full border border-border-light text-ink-dim hover:text-ink hover:border-gold-dim transition-colors"
      aria-label="Switch language"
    >
      🌐 {tr("langToggle")}
    </button>
  );
}
