import { AnswerMap, OptionKey, SessionResult, ToeicQuestion } from "@/lib/types";

export function formatTime(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

export function createSessionId(part: string): string {
  return `${part}-${Date.now()}`;
}

export function countAnswered(questions: ToeicQuestion[], answers: AnswerMap): number {
  return questions.filter((question) => Boolean(answers[question.id])).length;
}

export function buildResult(params: {
  sessionId: string;
  part: SessionResult["part"];
  mode: SessionResult["mode"];
  elapsedSeconds: number;
  questions: ToeicQuestion[];
  answers: AnswerMap;
}): SessionResult {
  const normalizedAnswers = Object.fromEntries(
    params.questions.map((question) => [question.id, params.answers[question.id] ?? null])
  ) as Record<string, OptionKey | null>;

  const incorrectIds = params.questions
    .filter((question) => normalizedAnswers[question.id] !== question.correctAnswer)
    .map((question) => question.id);

  const score = params.questions.length - incorrectIds.length;

  return {
    sessionId: params.sessionId,
    part: params.part,
    mode: params.mode,
    elapsedSeconds: params.elapsedSeconds,
    submittedAt: new Date().toISOString(),
    score,
    total: params.questions.length,
    accuracy: params.questions.length === 0 ? 0 : Math.round((score / params.questions.length) * 100),
    incorrectIds,
    answers: normalizedAnswers,
    questions: params.questions
  };
}

export function toReviewQuery(ids: string[]): string {
  return ids.join(",");
}
