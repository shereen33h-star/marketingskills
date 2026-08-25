import { CATEGORY_ORDER, RiasecLetter } from "./categories";

export type ScoredAnswer = {
  category: RiasecLetter | null;
  value: number; // 1-4
  isAttentionCheck: boolean;
  attentionExpected: number | null;
};

export type CategoryScores = Record<RiasecLetter, number>;
export type CategoryPercents = Record<RiasecLetter, number>;

export type ScoringResult = {
  scores: CategoryScores; // סכום גולמי לכל קטגוריה, טווח 10-40
  percents: CategoryPercents; // נרמול לאחוזים, טווח 0-100
  hollandCode: string; // שלוש הקטגוריות המובילות, למשל "IAS"
  topThree: RiasecLetter[];
  hasTie: boolean; // האם היה שוויון בציון שהשפיע על קביעת המקום השלישי
  attentionFlag: boolean; // האם נכשלה יותר משאלת בקרה אחת
};

const MIN_PER_CATEGORY = 10; // 10 שאלות * ציון מינימלי 1
const MAX_PER_CATEGORY = 40; // 10 שאלות * ציון מקסימלי 4

export function computeScoring(answers: ScoredAnswer[]): ScoringResult {
  const scores = Object.fromEntries(
    CATEGORY_ORDER.map((c) => [c, 0])
  ) as CategoryScores;

  let attentionFailures = 0;
  let attentionTotal = 0;

  for (const a of answers) {
    if (a.isAttentionCheck) {
      attentionTotal += 1;
      if (a.attentionExpected != null && a.value !== a.attentionExpected) {
        attentionFailures += 1;
      }
      continue;
    }
    if (a.category) {
      scores[a.category] += a.value;
    }
  }

  const percents = Object.fromEntries(
    CATEGORY_ORDER.map((c) => [
      c,
      Math.round(
        ((scores[c] - MIN_PER_CATEGORY) / (MAX_PER_CATEGORY - MIN_PER_CATEGORY)) * 100
      ),
    ])
  ) as CategoryPercents;

  // מיון לפי ציון יורד; בשוויון - שמירה על סדר קנוני R-I-A-S-E-C כדי שהתוצאה
  // תהיה דטרמיניסטית ולא תלויה בסדר השאלות שהתלמיד/ה ענה עליהן.
  const ranked = [...CATEGORY_ORDER].sort((x, y) => {
    if (scores[y] !== scores[x]) return scores[y] - scores[x];
    return CATEGORY_ORDER.indexOf(x) - CATEGORY_ORDER.indexOf(y);
  });

  const topThree = ranked.slice(0, 3);
  const hollandCode = topThree.join("");

  // "תיקו" מוצהר כשהציון של הקטגוריה השלישית (האחרונה שנכנסה לקוד) זהה
  // לציון של הקטגוריה הרביעית (הראשונה שנשארה בחוץ) - כלומר גבול הגזירה
  // בין מי שנכנס למי שלא הוכרע רק על ידי סדר קנוני, לא על ידי ציון אמיתי.
  const hasTie = scores[ranked[2]] === scores[ranked[3]];

  // דגל למורה: יותר משאלת בקרה אחת שנכשלה מעלה חשד לתשובה אקראית, בלי
  // לחסום את התלמיד/ה או להסתיר ממנו/ה את התוצאה.
  const attentionFlag = attentionTotal > 0 && attentionFailures >= 2;

  return { scores, percents, hollandCode, topThree, hasTie, attentionFlag };
}
