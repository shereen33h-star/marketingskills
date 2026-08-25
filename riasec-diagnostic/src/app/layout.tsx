import type { Metadata } from "next";
import { Frank_Ruhl_Libre, Heebo, Amiri, Cairo } from "next/font/google";
import { LanguageProvider } from "@/lib/i18n/LanguageContext";
import "./globals.css";

const displayHe = Frank_Ruhl_Libre({
  subsets: ["latin", "hebrew"],
  weight: ["500", "700", "900"],
  variable: "--font-display-he",
});

const bodyHe = Heebo({
  subsets: ["latin", "hebrew"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-body-he",
});

const displayAr = Amiri({
  subsets: ["latin", "arabic"],
  weight: ["400", "700"],
  variable: "--font-display-ar",
});

const bodyAr = Cairo({
  subsets: ["latin", "arabic"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-body-ar",
});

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
    <html
      lang="he"
      dir="rtl"
      className={`${displayHe.variable} ${bodyHe.variable} ${displayAr.variable} ${bodyAr.variable}`}
    >
      <body className="bg-bg text-ink font-sans antialiased">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
