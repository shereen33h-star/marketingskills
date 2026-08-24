"use client";

export default function PrintButton() {
  return (
    <button
      onClick={() => window.print()}
      className="focus-ring no-print bg-transparent border border-border-light hover:bg-panel2 text-ink font-medium rounded-xl px-5 py-2.5 text-sm transition-colors"
    >
      🖨️ הדפסה / שמירה כ-PDF
    </button>
  );
}
