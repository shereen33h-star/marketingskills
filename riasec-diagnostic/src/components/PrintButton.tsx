"use client";

export default function PrintButton() {
  return (
    <button
      onClick={() => window.print()}
      className="focus-ring no-print bg-transparent border border-border-light hover:bg-panel2 text-ink-dim font-medium rounded-xl px-5 py-2 text-xs transition-colors"
    >
      🖨️ הדפסה ישירות מהדפדפן (חלופה)
    </button>
  );
}
