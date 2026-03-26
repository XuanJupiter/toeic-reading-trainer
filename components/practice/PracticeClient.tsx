"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { PassageCard } from "@/components/practice/PassageCard";
import { QuestionCard } from "@/components/practice/QuestionCard";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { getNotebookEntriesByPart, saveSessionResult } from "@/lib/practice-storage";
import { getPartMeta, getQuestionsByIds, getQuestionsByPart } from "@/lib/toeic-data";
import { buildResult, countAnswered, createSessionId, formatTime } from "@/lib/practice-utils";
import { AnswerMap, OptionKey, PartId, PracticeMode, ToeicQuestion } from "@/lib/types";

type PracticeClientProps = {
  part: PartId;
  mode?: string;
  ids?: string;
};

function normalizeMode(mode?: string): PracticeMode {
  if (mode === "review") {
    return "review";
  }

  if (mode === "mistakes") {
    return "mistakes";
  }

  return "standard";
}

export function PracticeClient({ part, mode, ids }: PracticeClientProps) {
  const router = useRouter();
  const sessionIdRef = useRef(createSessionId(part));
  const partMeta = getPartMeta(part);
  const [questions, setQuestions] = useState<ToeicQuestion[]>([]);
  const [practiceMode, setPracticeMode] = useState<PracticeMode>("standard");
  const [answers, setAnswers] = useState<AnswerMap>({});
  const [currentIndex, setCurrentIndex] = useState(0);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const requestedMode = normalizeMode(mode);
    let nextQuestions = getQuestionsByPart(part);

    sessionIdRef.current = createSessionId(part);

    if (requestedMode === "review" && ids) {
      nextQuestions = getQuestionsByIds(part, ids.split(",").filter(Boolean));
    }

    if (requestedMode === "mistakes") {
      const notebookIds = getNotebookEntriesByPart(part).map((entry) => entry.questionId);
      nextQuestions = getQuestionsByIds(part, notebookIds);
    }

    setQuestions(nextQuestions);
    setPracticeMode(requestedMode);
    setAnswers({});
    setCurrentIndex(0);
    setElapsedSeconds(0);
    setIsReady(true);
  }, [part, mode, ids]);

  useEffect(() => {
    if (!isReady || questions.length === 0) {
      return;
    }

    const timer = window.setInterval(() => {
      setElapsedSeconds((value) => value + 1);
    }, 1000);

    return () => window.clearInterval(timer);
  }, [isReady, questions.length]);

  const currentQuestion = questions[currentIndex];
  const answeredCount = useMemo(() => countAnswered(questions, answers), [questions, answers]);

  function handleSelect(answer: OptionKey) {
    if (!currentQuestion) {
      return;
    }

    setAnswers((previous) => ({
      ...previous,
      [currentQuestion.id]: answer
    }));
  }

  function handleSubmit() {
    const result = buildResult({
      sessionId: sessionIdRef.current,
      part,
      mode: practiceMode,
      elapsedSeconds,
      questions,
      answers
    });

    saveSessionResult(result);
    router.push(`/results?session=${encodeURIComponent(result.sessionId)}`);
  }

  if (!isReady) {
    return (
      <main className="mx-auto max-w-5xl px-5 py-10 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-white/70 bg-white/85 p-8 shadow-card backdrop-blur">
          <p className="text-sm font-medium text-slate">Preparing your practice session...</p>
        </div>
      </main>
    );
  }

  if (questions.length === 0) {
    return (
      <main className="mx-auto max-w-4xl px-5 py-10 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-white/70 bg-white/85 p-8 shadow-card backdrop-blur">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-coral">
            {practiceMode === "mistakes" ? "No saved mistakes" : "No questions found"}
          </p>
          <h1 className="mt-3 font-display text-3xl font-semibold text-ink">Nothing to review yet.</h1>
          <p className="mt-4 text-base leading-7 text-slate">
            Start a normal practice session first, then missed questions will appear here for focused review.
          </p>
          <Link
            href="/"
            className="mt-8 inline-flex items-center justify-center rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white transition hover:bg-ink/90"
          >
            Back to home
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-6xl px-5 py-8 pb-28 sm:px-6 sm:pb-8 lg:px-8">
      <section className="rounded-[2rem] border border-white/70 bg-paper/85 p-6 shadow-card backdrop-blur">
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_280px]">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-ocean px-4 py-2 text-sm font-semibold uppercase tracking-[0.16em] text-white">
                {partMeta.label}
              </span>
              <span className="rounded-full bg-latte px-4 py-2 text-sm font-medium text-ink">
                {practiceMode === "standard" ? "Full practice" : practiceMode === "review" ? "Session review" : "Mistake review"}
              </span>
            </div>
            <h1 className="mt-4 font-display text-3xl font-semibold text-ink">{partMeta.shortLabel}</h1>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-slate">{partMeta.focus}</p>
          </div>

          <div className="rounded-[1.5rem] bg-white p-5">
            <div className="flex items-center justify-between text-sm text-slate">
              <span>Session timer</span>
              <span className="font-semibold text-ink">{formatTime(elapsedSeconds)}</span>
            </div>
            <div className="mt-4 flex items-center justify-between text-sm text-slate">
              <span>Answered</span>
              <span className="font-semibold text-ink">
                {answeredCount} / {questions.length}
              </span>
            </div>
            <div className="mt-4">
              <ProgressBar current={currentIndex + 1} total={questions.length} />
            </div>
          </div>
        </div>

        <div className="mt-6 flex gap-2 overflow-x-auto pb-1 snap-x snap-mandatory">
          {questions.map((question, index) => {
            const answered = Boolean(answers[question.id]);
            const active = index === currentIndex;

            return (
              <button
                key={question.id}
                type="button"
                onClick={() => setCurrentIndex(index)}
                className={`inline-flex h-10 min-w-10 snap-start items-center justify-center rounded-full border px-4 text-sm font-semibold transition ${
                  active
                    ? "border-ocean bg-ocean text-white"
                    : answered
                      ? "border-pine/30 bg-pine/10 text-pine"
                      : "border-ink/10 bg-white text-slate hover:border-ocean/30"
                }`}
              >
                {index + 1}
              </button>
            );
          })}
        </div>
      </section>

      <section className={`mt-6 grid gap-6 ${currentQuestion?.passage ? "xl:grid-cols-[minmax(0,1fr)_minmax(380px,0.9fr)]" : ""}`}>
        {currentQuestion?.passage ? (
          <PassageCard
            passage={currentQuestion.passage}
            label={part === "part7" ? "Passage" : "Context"}
          />
        ) : null}

        {currentQuestion ? (
          <QuestionCard
            question={currentQuestion}
            index={currentIndex}
            total={questions.length}
            selectedAnswer={answers[currentQuestion.id]}
            onSelect={handleSelect}
          />
        ) : null}
      </section>

      <section className="sticky bottom-3 z-20 mt-6 rounded-[2rem] border border-white/70 bg-white/90 p-5 shadow-card backdrop-blur sm:static">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-sm leading-6 text-slate">
            Use <span className="font-semibold text-ink">Previous</span> and{" "}
            <span className="font-semibold text-ink">Next</span> to move between questions, or tap the
            numbered chips above to jump quickly.
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setCurrentIndex((value) => Math.max(0, value - 1))}
              disabled={currentIndex === 0}
              className="inline-flex min-w-[7.25rem] flex-1 items-center justify-center rounded-full border border-ink/10 bg-white px-5 py-3 text-sm font-semibold text-ink transition hover:border-ocean/30 disabled:cursor-not-allowed disabled:opacity-45 sm:flex-none"
            >
              Previous
            </button>
            <button
              type="button"
              onClick={() => setCurrentIndex((value) => Math.min(questions.length - 1, value + 1))}
              disabled={currentIndex === questions.length - 1}
              className="inline-flex min-w-[7.25rem] flex-1 items-center justify-center rounded-full border border-ink/10 bg-white px-5 py-3 text-sm font-semibold text-ink transition hover:border-ocean/30 disabled:cursor-not-allowed disabled:opacity-45 sm:flex-none"
            >
              Next
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              className="inline-flex min-w-[10rem] flex-[1.2] items-center justify-center rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white transition hover:bg-ink/90 sm:flex-none"
            >
              Submit practice
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
