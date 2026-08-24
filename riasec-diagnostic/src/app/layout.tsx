import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "מצפן קריירה - אבחון תחומי עניין מקצועיים",
  description:
    "כלי אבחון תחומי עניין מקצועיים-אקדמיים לתלמידי תיכון, מבוסס על מודל RIASEC (קודי הולנד).",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="he" dir="rtl">
      <body className="bg-slate-50 text-slate-900 font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
