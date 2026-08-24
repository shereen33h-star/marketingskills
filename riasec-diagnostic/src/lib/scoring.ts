import questionsData from "@data/questions.json";
import { RIASEC_ORDER, RiasecKey } from "./riasec";

export interface RawAnswer {
  questionId: string;
  value: number; // 1-4
}

export interface CategoryScores {
  raw: Record<RiasecKey, number>; // 10-40 per category
  percent: Record<RiasecKey, number>; // 0-100 per category
}

export interface ScoringResult extends CategoryScores {
  hollandCode: string; // e.g. "IAS"
  topThree: RiasecKey[];
  isTie: boolean;
  attentionCheckFailedCount: number;
  attentionCheckFailed: boolean;
}

interface QuestionDef {
  id: string;
  category: RiasecKey | null;
  type: "likert" | "attention";
  text: string;
  expectedValue?: number;
}

const QUESTIONS: QuestionDef[] = (questionsData as { questions: QuestionDef[] }).questions;
const QUESTION_BY_ID = new Map(QUESTIONS.map((q) => [q.id, q]));

const LIKERT_QUESTIONS = QUESTIONS.filter((q) => q.type === "likert");

// נגזר ממספר השאלות בפועל לכל קטגוריה (ולא קבוע קשיח), כדי שעריכת בנק השאלות לא תשבור את הניקוד
export const QUESTIONS_PER_CATEGORY = LIKERT_QUESTIONS.filter((q) => q.category === "R").length;
export const MIN_RAW_SCORE = QUESTIONS_PER_CATEGORY * 1;
export const MAX_RAW_SCORE = QUESTIONS_PER_CATEGORY * 4;

/**
 * מחשב את ציוני ה-RIASEC, קוד הולנד ודגל בקרת-תשומת-לב מתוך רשימת תשובות גולמיות.
 * לא זורק שגיאה על תשובות חסרות - שאלה שלא נענתה פשוט לא נספרת (מאפשר בדיקות חלקיות בזמן פיתוח).
 */
export function computeScoring(answers: RawAnswer[]): ScoringResult {
  const raw: Record<RiasecKey, number> = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };
  let attentionCheckFailedCount = 0;
  let attentionTotal = 0;

  for (const answer of answers) {
    const question = QUESTION_BY_ID.get(answer.questionId);
    if (!question) continue;

    if (question.type === "attention") {
      attentionTotal += 1;
      if (question.expectedValue !== undefined && answer.value !== question.expectedValue) {
        attentionCheckFailedCount += 1;
      }
      continue;
    }

    if (question.category) {
      raw[question.category] += answer.value;
    }
  }

  const percent: Record<RiasecKey, number> = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };
  for (const key of RIASEC_ORDER) {
    percent[key] = Math.round(((raw[key] - MIN_RAW_SCORE) / (MAX_RAW_SCORE - MIN_RAW_SCORE)) * 100);
  }

  const { topThree, isTie } = rankTopThree(raw);
  const hollandCode = topThree.join("");

  // רוב תשובות בקרה שגויות (2 מתוך 3 ומעלה) = חשד סביר למענה אקראי/לא רציני
  const attentionCheckFailed = attentionTotal > 0 && attentionCheckFailedCount >= Math.ceil(attentionTotal / 2);

  return {
    raw,
    percent,
    hollandCode,
    topThree,
    isTie,
    attentionCheckFailedCount,
    attentionCheckFailed,
  };
}

function rankTopThree(raw: Record<RiasecKey, number>): { topThree: RiasecKey[]; isTie: boolean } {
  // סדר קנוני (R,I,A,S,E,C) משמש לשבירת תיקו בצורה עקבית וצפויה
  const sorted = [...RIASEC_ORDER].sort((a, b) => {
    if (raw[b] !== raw[a]) return raw[b] - raw[a];
    return RIASEC_ORDER.indexOf(a) - RIASEC_ORDER.indexOf(b);
  });

  const topThree = sorted.slice(0, 3) as RiasecKey[];

  // תיקו "אמיתי" = יש שוויון ציונים בגבול המקום השלישי/רביעי, או בתוך השלישייה המובילה עצמה
  const boundaryTie = raw[sorted[2]] === raw[sorted[3]];
  const withinTopThreeTie =
    raw[sorted[0]] === raw[sorted[1]] || raw[sorted[1]] === raw[sorted[2]];

  return { topThree, isTie: boundaryTie || withinTopThreeTie };
}

export function getLikertQuestionCount(): number {
  return LIKERT_QUESTIONS.length;
}

export function getAllQuestions(): QuestionDef[] {
  return QUESTIONS;
}
