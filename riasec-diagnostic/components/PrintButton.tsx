"use client";

export default function PrintButton() {
  return (
    <button
      onClick={() => window.print()}
      className="no-print rounded-2xl border-2 border-brand-ink/15 px-5 py-3 font-bold text-sm hover:bg-black/5 transition"
    >
      📄 ייצוא / שמירה כ-PDF
    </button>
  );
}
