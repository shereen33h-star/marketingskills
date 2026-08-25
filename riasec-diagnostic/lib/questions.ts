import questionsData from "@/data/questions.json";
import type { RiasecLetter } from "./categories";

export type QuestionItem = {
  code: string;
  category: RiasecLetter | null;
  text: string;
  isAttentionCheck: boolean;
  attentionExpected: number | null;
  order: number;
};

export function getQuestionBank(): QuestionItem[] {
  return (questionsData as QuestionItem[]).sort((a, b) => a.order - b.order);
}

export const ANSWER_SCALE = [
  { value: 1, label: "כלל לא מעניין אותי" },
  { value: 2, label: "לא כל כך" },
  { value: 3, label: "כן, די" },
  { value: 4, label: "מאוד מעניין אותי" },
];
