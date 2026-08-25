export type RiasecLetter = "R" | "I" | "A" | "S" | "E" | "C";

export const CATEGORY_ORDER: RiasecLetter[] = ["R", "I", "A", "S", "E", "C"];

export const CATEGORY_META: Record<
  RiasecLetter,
  { name: string; short: string; description: string; color: string; soft: string }
> = {
  R: {
    name: "מציאותי (Realistic)",
    short: "מציאותי",
    description: "עבודה מעשית, כלים, מכונות, טכני, חוץ.",
    color: "#e8734a",
    soft: "#fdece3",
  },
  I: {
    name: "חקרני (Investigative)",
    short: "חקרני",
    description: "מחקר, ניתוח, מדע, פתרון בעיות, עבודה עצמאית.",
    color: "#3b82c4",
    soft: "#e6f1fb",
  },
  A: {
    name: "אמנותי (Artistic)",
    short: "אמנותי",
    description: "יצירה, ביטוי עצמי, עיצוב, כתיבה, מוזיקה, חופש מבני.",
    color: "#a855c8",
    soft: "#f5eafb",
  },
  S: {
    name: "חברתי (Social)",
    short: "חברתי",
    description: "עזרה לאנשים, הוראה, ייעוץ, עבודת צוות, תקשורת בין-אישית.",
    color: "#3fa06e",
    soft: "#e6f7ee",
  },
  E: {
    name: "יזמי (Enterprising)",
    short: "יזמי",
    description: "הובלה, שכנוע, מכירות, ניהול, יזמות, תחרותיות.",
    color: "#e0a72c",
    soft: "#fdf3dc",
  },
  C: {
    name: "קונבנציונלי (Conventional)",
    short: "קונבנציונלי",
    description: "ארגון, סדר, דיוק, עבודה עם נתונים/מספרים, מבנה ברור.",
    color: "#4b6a8a",
    soft: "#e9eef4",
  },
};
