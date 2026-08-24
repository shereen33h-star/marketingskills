import { chromium } from "playwright";
import { getAppBaseUrl } from "./payments/config";

/**
 * מפיק PDF אמיתי (לא הדפסת דפדפן) של עמוד התוצאה, על ידי הרצת דפדפן Chromium
 * בשרת וצילום העמוד באמת. דורש סביבת אירוח שיכולה להריץ Chromium (שרת Node.js
 * רגיל / VPS / קונטיינר Docker) - לא יעבוד בפלטפורמת serverless עם מגבלות
 * גודל/זמן ריצה קשיחות (כמו Vercel ברמת חינם). ראו הערה מפורטת ב-README.
 */
export async function renderResultPdf(resultId: string): Promise<Buffer> {
  const url = `${getAppBaseUrl()}/results/${resultId}?pdf=1`;

  const browser = await chromium.launch({
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_PATH || undefined,
  });

  try {
    const page = await browser.newPage({ viewport: { width: 900, height: 1200 } });
    await page.goto(url, { waitUntil: "networkidle", timeout: 30000 });

    const pdf = await page.pdf({
      format: "A4",
      printBackground: true,
      margin: { top: "16px", bottom: "16px", left: "16px", right: "16px" },
    });

    return pdf;
  } finally {
    await browser.close();
  }
}
