// מטא-דאטה על שש קטגוריות RIASEC (קודי הולנד)

export type RiasecKey = "R" | "I" | "A" | "S" | "E" | "C";

export const RIASEC_ORDER: RiasecKey[] = ["R", "I", "A", "S", "E", "C"];

export interface RiasecCategoryMeta {
  key: RiasecKey;
  name: string; // שם מלא בעברית
  shortDescription: string;
  color: string; // hex, תואם ל-tailwind.config
}

export const RIASEC_META: Record<RiasecKey, RiasecCategoryMeta> = {
  R: {
    key: "R",
    name: "מציאותי (Realistic)",
    shortDescription: "עבודה מעשית עם כלים, מכונות, טכניקה וחוץ",
    color: "#C1543C",
  },
  I: {
    key: "I",
    name: "חקרני (Investigative)",
    shortDescription: "מחקר, ניתוח, מדע ופתרון בעיות מורכבות",
    color: "#3C7DC1",
  },
  A: {
    key: "A",
    name: "אמנותי (Artistic)",
    shortDescription: "יצירה, ביטוי עצמי, עיצוב וחופש מבני",
    color: "#A24FC1",
  },
  S: {
    key: "S",
    name: "חברתי (Social)",
    shortDescription: "עזרה לאנשים, הוראה, ייעוץ ועבודת צוות",
    color: "#D9A62E",
  },
  E: {
    key: "E",
    name: "יזמי (Enterprising)",
    shortDescription: "הובלה, שכנוע, מכירות וניהול",
    color: "#4FAF63",
  },
  C: {
    key: "C",
    name: "קונבנציונלי (Conventional)",
    shortDescription: "ארגון, סדר, דיוק ועבודה עם נתונים",
    color: "#6B7A8F",
  },
};

export const LIKERT_OPTIONS = [
  { value: 1, label: "כלל לא מעניין אותי" },
  { value: 2, label: "לא כל כך" },
  { value: 3, label: "כן, די" },
  { value: 4, label: "מאוד מעניין אותי" },
] as const;
