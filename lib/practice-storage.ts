"use client";

import { NotebookEntry, PartId, SessionResult } from "@/lib/types";

const SESSION_STORAGE_KEY = "toeic-reading-trainer:last-session";
const NOTEBOOK_STORAGE_KEY = "toeic-reading-trainer:mistake-notebook";

function canUseStorage(): boolean {
  return typeof window !== "undefined";
}

export function saveSessionResult(result: SessionResult): void {
  if (!canUseStorage()) {
    return;
  }

  window.localStorage.setItem(`${SESSION_STORAGE_KEY}:${result.sessionId}`, JSON.stringify(result));
  window.localStorage.setItem(SESSION_STORAGE_KEY, result.sessionId);
  syncMistakeNotebook(result);
}

export function getSessionResult(sessionId: string): SessionResult | null {
  if (!canUseStorage()) {
    return null;
  }

  const raw = window.localStorage.getItem(`${SESSION_STORAGE_KEY}:${sessionId}`);

  if (!raw) {
    return null;
  }

  try {
    return JSON.parse(raw) as SessionResult;
  } catch {
    return null;
  }
}

export function getLastSessionId(): string | null {
  if (!canUseStorage()) {
    return null;
  }

  return window.localStorage.getItem(SESSION_STORAGE_KEY);
}

export function getNotebookEntries(): NotebookEntry[] {
  if (!canUseStorage()) {
    return [];
  }

  const raw = window.localStorage.getItem(NOTEBOOK_STORAGE_KEY);

  if (!raw) {
    return [];
  }

  try {
    return JSON.parse(raw) as NotebookEntry[];
  } catch {
    return [];
  }
}

export function getNotebookEntriesByPart(part: PartId): NotebookEntry[] {
  return getNotebookEntries().filter((entry) => entry.part === part);
}

function syncMistakeNotebook(result: SessionResult): void {
  const currentEntries = getNotebookEntries();
  const entryMap = new Map(currentEntries.map((entry) => [entry.questionId, entry]));

  result.questions.forEach((question) => {
    const selectedAnswer = result.answers[question.id];

    // Once a learner answers a question correctly, remove it from the active notebook.
    if (selectedAnswer === question.correctAnswer) {
      entryMap.delete(question.id);
      return;
    }

    // Otherwise keep the latest incorrect attempt so review mode can target weak spots.
    entryMap.set(question.id, {
      questionId: question.id,
      part: question.part,
      question: question.question,
      selectedAnswer,
      correctAnswer: question.correctAnswer,
      explanation: question.explanation,
      passageTitle: question.passage?.title,
      updatedAt: result.submittedAt
    });
  });

  window.localStorage.setItem(
    NOTEBOOK_STORAGE_KEY,
    JSON.stringify(
      Array.from(entryMap.values()).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    )
  );
}
