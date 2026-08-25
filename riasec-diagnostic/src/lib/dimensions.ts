export type DimensionGroup = "riasec" | "skill" | "field";

export interface DimensionMeta {
  code: string;
  he: string;
  ar: string;
  group: DimensionGroup;
  color: string;
}

export const RIASEC_COLORS: Record<string, string> = {
  R: "#C1543C",
  I: "#3C7DC1",
  A: "#A24FC1",
  S: "#D9A62E",
  E: "#4FAF63",
  C: "#6B7A8F",
};

// כל 29 הממדים הנמדדים בשאלון: 6 RIASEC + 13 כישורים/סגנון עבודה + 10 תחומי עניין אקדמיים
export const DIMENSIONS: Record<string, DimensionMeta> = {
  R: { code: "R", he: "מעשי-טכני", ar: "عملي-تقني", group: "riasec", color: RIASEC_COLORS.R },
  I: { code: "I", he: "חקרני-אנליטי", ar: "بحثي-تحليلي", group: "riasec", color: RIASEC_COLORS.I },
  A: { code: "A", he: "יצירתי", ar: "إبداعي", group: "riasec", color: RIASEC_COLORS.A },
  S: { code: "S", he: "חברתי-מסייע", ar: "اجتماعي-داعم", group: "riasec", color: RIASEC_COLORS.S },
  E: { code: "E", he: "יזמי-מנהיגותי", ar: "ريادي-قيادي", group: "riasec", color: RIASEC_COLORS.E },
  C: { code: "C", he: "ארגוני-שיטתי", ar: "تنظيمي-منهجي", group: "riasec", color: RIASEC_COLORS.C },

  VERB: { code: "VERB", he: "יכולת מילולית", ar: "القدرة اللغوية", group: "skill", color: "#7C9CBF" },
  NUM: { code: "NUM", he: "יכולת כמותית", ar: "القدرة الكمية", group: "skill", color: "#7C9CBF" },
  ANL: { code: "ANL", he: "חשיבה אנליטית", ar: "التفكير التحليلي", group: "skill", color: "#7C9CBF" },
  TECH: { code: "TECH", he: "טכנולוגיה", ar: "التكنولوجيا", group: "skill", color: "#7C9CBF" },
  INTER: { code: "INTER", he: "בין-אישי", ar: "المهارات الشخصية", group: "skill", color: "#7C9CBF" },
  ORG: { code: "ORG", he: "ארגון", ar: "التنظيم", group: "skill", color: "#7C9CBF" },
  SPAT: { code: "SPAT", he: "חזותי-מרחבי", ar: "بصري-مكاني", group: "skill", color: "#7C9CBF" },
  DISC: { code: "DISC", he: "משמעת עצמית", ar: "الانضباط الذاتي", group: "skill", color: "#7C9CBF" },
  INIT: { code: "INIT", he: "יוזמה", ar: "المبادرة", group: "skill", color: "#7C9CBF" },
  TEAM: { code: "TEAM", he: "עבודת צוות", ar: "العمل الجماعي", group: "skill", color: "#7C9CBF" },
  ADAPT: { code: "ADAPT", he: "גמישות", ar: "المرونة", group: "skill", color: "#7C9CBF" },
  DETAIL: { code: "DETAIL", he: "דיוק", ar: "الدقة", group: "skill", color: "#7C9CBF" },
  PERSIST: { code: "PERSIST", he: "התמדה", ar: "المثابرة", group: "skill", color: "#7C9CBF" },

  HEALTH: { code: "HEALTH", he: "בריאות ורפואה", ar: "الصحة والطب", group: "field", color: "#D46A8C" },
  PSY: { code: "PSY", he: "פסיכולוגיה ומדעי החברה", ar: "علم النفس والعلوم الاجتماعية", group: "field", color: "#D46A8C" },
  BUS: { code: "BUS", he: "עסקים וניהול", ar: "إدارة الأعمال", group: "field", color: "#D46A8C" },
  LAW: { code: "LAW", he: "משפטים ומדיניות", ar: "القانون والسياسات", group: "field", color: "#D46A8C" },
  EDU: { code: "EDU", he: "חינוך והדרכה", ar: "التربية والتعليم", group: "field", color: "#D46A8C" },
  CS: { code: "CS", he: "מחשבים וטכנולוגיה", ar: "الحوسبة والتكنولوجيا", group: "field", color: "#D46A8C" },
  ENG: { code: "ENG", he: "הנדסה", ar: "الهندسة", group: "field", color: "#D46A8C" },
  DESIGN: { code: "DESIGN", he: "עיצוב ויצירה", ar: "التصميم والإبداع", group: "field", color: "#D46A8C" },
  FIN: { code: "FIN", he: "כלכלה ופיננסים", ar: "الاقتصاد والتمويل", group: "field", color: "#D46A8C" },
  LANG: { code: "LANG", he: "שפות ותקשורת", ar: "اللغات والاتصال", group: "field", color: "#D46A8C" },
};

export const RIASEC_ORDER = ["R", "I", "A", "S", "E", "C"] as const;
export type RiasecKey = (typeof RIASEC_ORDER)[number];

export const SKILL_DIMENSIONS = Object.values(DIMENSIONS).filter((d) => d.group === "skill");
export const FIELD_DIMENSIONS = Object.values(DIMENSIONS).filter((d) => d.group === "field");
