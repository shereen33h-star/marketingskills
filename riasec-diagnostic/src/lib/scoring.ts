import { getAllQuestions, Question } from "./questions";
import { RIASEC_ORDER, RiasecKey } from "./dimensions";

export interface RawAnswer {
  questionId: string;
  selectedKey: string;
}

export interface DimensionScore {
  raw: number;
  max: number;
  percent: number;
}

export interface ScoringResult {
  dimensions: Record<string, DimensionScore>;
  hollandCode: string;
  topThree: RiasecKey[];
  isTie: boolean;
  patternFlagged: boolean;
}

let cachedMaxPerDim: Record<string, number> | null = null;

/**
 * המקסימום התיאורטי לכל ממד = סכום, על פני כל השאלות, של הדלתא הגבוהה
 * ביותר שאפשרות כלשהי באותה שאלה נותנת לממד הזה (0 אם אף אפשרות לא נוגעת
 * בממד). זהו בסיס נורמליזציה קבוע כי כל וריאציות סדר-התשובות של אותה שאלה
 * חולקות את אותה קבוצת דלתות - מחושב פעם אחת ונשמר בזיכרון.
 */
function getMaxPerDimension(): Record<string, number> {
  if (cachedMaxPerDim) return cachedMaxPerDim;

  const max: Record<string, number> = {};
  for (const question of getAllQuestions()) {
    const bestForQuestion: Record<string, number> = {};
    for (const option of question.options) {
      for (const s of option.scoring) {
        bestForQuestion[s.dim] = Math.max(bestForQuestion[s.dim] ?? 0, s.delta);
      }
    }
    for (const [dim, delta] of Object.entries(bestForQuestion)) {
      max[dim] = (max[dim] ?? 0) + delta;
    }
  }

  cachedMaxPerDim = max;
  return max;
}

export function computeScoring(answers: RawAnswer[]): ScoringResult {
  const questionById = new Map<string, Question>(getAllQuestions().map((q) => [q.id, q]));
  const maxPerDim = getMaxPerDimension();

  const raw: Record<string, number> = {};
  const selectedKeyCounts: Record<string, number> = {};

  for (const answer of answers) {
    const question = questionById.get(answer.questionId);
    if (!question) continue;

    const option = question.options.find((o) => o.key === answer.selectedKey);
    if (!option) continue;

    selectedKeyCounts[answer.selectedKey] = (selectedKeyCounts[answer.selectedKey] ?? 0) + 1;

    for (const s of option.scoring) {
      raw[s.dim] = (raw[s.dim] ?? 0) + s.delta;
    }
  }

  const dimensions: Record<string, DimensionScore> = {};
  for (const dim of Object.keys(maxPerDim)) {
    const dimRaw = raw[dim] ?? 0;
    const dimMax = maxPerDim[dim] ?? 0;
    dimensions[dim] = {
      raw: dimRaw,
      max: dimMax,
      percent: dimMax > 0 ? Math.round((dimRaw / dimMax) * 100) : 0,
    };
  }

  const { topThree, isTie } = rankTopThreeRiasec(dimensions);
  const hollandCode = topThree.join("");

  // דגל דפוס-מענה חשוד: אותה עמדת תשובה (A-F) נבחרה ברוב מכריע של השאלות
  const totalAnswered = answers.length;
  const maxSingleKeyCount = Math.max(0, ...Object.values(selectedKeyCounts));
  const patternFlagged = totalAnswered > 0 && maxSingleKeyCount / totalAnswered >= 0.8;

  return { dimensions, hollandCode, topThree, isTie, patternFlagged };
}

function rankTopThreeRiasec(dimensions: Record<string, DimensionScore>): {
  topThree: RiasecKey[];
  isTie: boolean;
} {
  const raw: Record<RiasecKey, number> = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };
  for (const key of RIASEC_ORDER) {
    raw[key] = dimensions[key]?.raw ?? 0;
  }

  const sorted = [...RIASEC_ORDER].sort((a, b) => {
    if (raw[b] !== raw[a]) return raw[b] - raw[a];
    return RIASEC_ORDER.indexOf(a) - RIASEC_ORDER.indexOf(b);
  });

  const topThree = sorted.slice(0, 3) as RiasecKey[];

  const boundaryTie = raw[sorted[2]] === raw[sorted[3]];
  const withinTopThreeTie = raw[sorted[0]] === raw[sorted[1]] || raw[sorted[1]] === raw[sorted[2]];

  return { topThree, isTie: boundaryTie || withinTopThreeTie };
}
