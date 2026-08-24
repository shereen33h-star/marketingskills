import type { Metadata } from "next";
import { Heebo } from "next/font/google";
import "./globals.css";

const heebo = Heebo({
  subsets: ["hebrew", "latin"],
  variable: "--font-heebo",
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "אבחון מקצועי-אקדמי | RIASEC",
  description: "כלי לחקר עצמי של תחומי עניין תעסוקתיים ואקדמיים, מבוסס על מודל הולנד (RIASEC).",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="he" dir="rtl" className={heebo.variable}>
      <body className="font-heebo min-h-screen antialiased">{children}</body>
    </html>
  );
}
