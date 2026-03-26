import questions from "@/data/toeic-reading.json";
import { PartId, PartMeta, ToeicQuestion } from "@/lib/types";

export const partCatalog: PartMeta[] = [
  {
    id: "part5",
    label: "Part 5",
    shortLabel: "Incomplete Sentences",
    description: "Grammar and vocabulary questions with one sentence at a time.",
    focus: "Build speed with grammar, word form, and collocation choices."
  },
  {
    id: "part6",
    label: "Part 6",
    shortLabel: "Text Completion",
    description: "Short workplace texts with blanks that test flow and meaning.",
    focus: "Practice reading context before choosing the best missing word."
  },
  {
    id: "part7",
    label: "Part 7",
    shortLabel: "Reading Comprehension",
    description: "Passages, emails, and notices with detail and inference questions.",
    focus: "Train passage scanning, detail matching, and purpose questions."
  }
];

const allQuestions = questions as ToeicQuestion[];

export function isPartId(value: string): value is PartId {
  return value === "part5" || value === "part6" || value === "part7";
}

export function getPartMeta(part: PartId): PartMeta {
  return partCatalog.find((item) => item.id === part) ?? partCatalog[0];
}

export function getQuestionsByPart(part: PartId): ToeicQuestion[] {
  return allQuestions.filter((question) => question.part === part);
}

export function getQuestionsByIds(part: PartId, ids: string[]): ToeicQuestion[] {
  const questionMap = new Map(getQuestionsByPart(part).map((question) => [question.id, question]));

  return ids
    .map((id) => questionMap.get(id))
    .filter((question): question is ToeicQuestion => Boolean(question));
}

export function getQuestionCount(part: PartId): number {
  return getQuestionsByPart(part).length;
}
