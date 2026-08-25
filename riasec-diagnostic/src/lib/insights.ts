import combinationsData from "@data/combinations.json";
import careersData from "@data/careers.json";
import { RIASEC_ORDER, RiasecKey } from "./dimensions";

interface CombinationEntry {
  title: string;
  description: string;
  strengths: string[];
  workStyle: string;
}

const COMBINATIONS = (combinationsData as { combinations: Record<string, CombinationEntry> })
  .combinations;
const CAREERS = (careersData as { careers: Record<string, string[]> }).careers;

/** ממיר שלושה קודים לסדר קנוני (R,I,A,S,E,C) כדי לשלוף מהמפה, ללא קשר לסדר התצוגה לפי ציון */
export function canonicalKey(topThree: RiasecKey[]): string {
  return [...topThree]
    .sort((a, b) => RIASEC_ORDER.indexOf(a) - RIASEC_ORDER.indexOf(b))
    .join("");
}

export function getCombinationInsight(topThree: RiasecKey[]): CombinationEntry {
  const key = canonicalKey(topThree);
  return (
    COMBINATIONS[key] ?? {
      title: "פרופיל ייחודי",
      description: "שילוב תחומי העניין שלך מגוון ומאוזן במיוחד.",
      strengths: [],
      workStyle: "",
    }
  );
}

export function getCareerSuggestions(topThree: RiasecKey[]): string[] {
  const key = canonicalKey(topThree);
  return CAREERS[key] ?? [];
}
