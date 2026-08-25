import type { Metadata } from "next";
import { Heebo } from "next/font/google";
import "./globals.css";

const heebo = Heebo({
  subsets: ["hebrew", "latin"],
  variable: "--font-heebo",
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "מצפן קריירה | אבחון תחומי עניין מקצועי-אקדמי",
  description:
    "שאלון אבחון תחומי עניין תעסוקתיים/אקדמיים לתלמידי תיכון ומכינה, מבוסס מודל RIASEC (קודי הולנד).",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="he" dir="rtl" className={heebo.variable}>
      <body className="font-sans antialiased min-h-screen">{children}</body>
    </html>
  );
}
