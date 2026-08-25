import questionsData from "@data/questions.json";

export type Lang = "he" | "ar";

export interface LocalizedText {
  he: string;
  ar: string;
}

export interface ScoringDelta {
  dim: string;
  delta: number;
}

export interface QuestionOption {
  key: string; // A-F
  text: LocalizedText;
  scoring: ScoringDelta[];
}

export interface Question {
  id: string;
  dimensionCode: string;
  dimensionName: string;
  type: "SINGLE_CHOICE_CONTENT";
  text: LocalizedText;
  options: QuestionOption[];
}

const QUESTIONS: Question[] = (questionsData as { questions: Question[] }).questions;

export function getAllQuestions(): Question[] {
  return QUESTIONS;
}

export function getQuestionById(id: string): Question | undefined {
  return QUESTIONS.find((q) => q.id === id);
}

export function t(text: LocalizedText, lang: Lang): string {
  return text[lang] ?? text.he;
}
