"use client";

export default function PrintButton() {
  return (
    <button
      onClick={() => window.print()}
      className="focus-ring no-print bg-slate-800 hover:bg-slate-900 text-white font-medium rounded-xl px-5 py-2.5 text-sm transition-colors"
    >
      ייצוא כ-PDF (הדפסה) 🖨️
    </button>
  );
}
