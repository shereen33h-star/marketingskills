"use client";

import { useLanguage } from "@/lib/i18n/LanguageContext";

export default function PrintButton() {
  const { tr } = useLanguage();
  return (
    <button
      onClick={() => window.print()}
      className="focus-ring no-print bg-transparent border border-border-light hover:bg-panel2 text-ink-dim font-medium rounded-xl px-5 py-2 text-xs transition-colors"
    >
      {tr("printAlt")}
    </button>
  );
}
