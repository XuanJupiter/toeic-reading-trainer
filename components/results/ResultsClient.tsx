"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { MistakeNotebook } from "@/components/notebook/MistakeNotebook";
import { getLastSessionId, getSessionResult } from "@/lib/practice-storage";
import { getPartMeta } from "@/lib/toeic-data";
import { formatTime, toReviewQuery } from "@/lib/practice-utils";
import { SessionResult } from "@/lib/types";

type ResultsClientProps = {
  sessionId?: string;
};

export function ResultsClient({ sessionId }: ResultsClientProps) {
  const [result, setResult] = useState<SessionResult | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const resolvedSessionId = sessionId ?? getLastSessionId();
    setResult(resolvedSessionId ? getSessionResult(resolvedSessionId) : null);
    setLoaded(true);
  }, [sessionId]);

  const partMeta = useMemo(
    () => (result ? getPartMeta(result.part) : null),
    [result]
  );

  if (!loaded) {
    return (
      <main className="mx-auto max-w-5xl px-5 py-10 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-white/70 bg-white/85 p-8 shadow-card backdrop-blur">
          <p className="text-sm font-medium text-slate">Loading your results...</p>
        </div>
      </main>
    );
  }

  if (!result || !partMeta) {
    return (
      <main className="mx-auto max-w-4xl px-5 py-10 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-white/70 bg-white/85 p-8 shadow-card backdrop-blur">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-coral">Results unavailable</p>
          <h1 className="mt-3 font-display text-3xl font-semibold text-ink">No saved session was found.</h1>
          <p className="mt-4 text-base leading-7 text-slate">
            Start a new practice session, submit it, and this page will show your score and review notes.
          </p>
          <Link
            href="/"
            className="mt-8 inline-flex items-center justify-center rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white transition hover:bg-ink/90"
          >
            Go to home
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-6xl px-5 py-8 sm:px-6 lg:px-8">
      <section className="rounded-[2rem] border border-white/70 bg-paper/85 p-6 shadow-card backdrop-blur">
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-ocean">Practice results</p>
            <h1 className="mt-3 font-display text-4xl font-semibold text-ink">
              {partMeta.label} complete
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate">
              Review your answers, read the explanations, and revisit the questions you missed.
            </p>
          </div>
          <div className="rounded-[1.75rem] bg-ink p-6 text-white">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-glow">Score</p>
            <p className="mt-3 font-display text-5xl font-semibold">
              {result.score}
              <span className="text-2xl text-white/70"> / {result.total}</span>
            </p>
            <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-[1.25rem] bg-white/10 p-3">
                <p className="text-white/70">Accuracy</p>
                <p className="mt-1 text-lg font-semibold">{result.accuracy}%</p>
              </div>
              <div className="rounded-[1.25rem] bg-white/10 p-3">
                <p className="text-white/70">Time</p>
                <p className="mt-1 text-lg font-semibold">{formatTime(result.elapsedSeconds)}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/"
            className="inline-flex w-full items-center justify-center rounded-full border border-ink/10 bg-white px-5 py-3 text-sm font-semibold text-ink transition hover:border-ocean/30 sm:w-auto"
          >
            Back to home
          </Link>
          {result.incorrectIds.length > 0 ? (
            <Link
              href={`/practice/${result.part}?mode=review&ids=${encodeURIComponent(toReviewQuery(result.incorrectIds))}`}
              className="inline-flex w-full items-center justify-center rounded-full bg-coral px-5 py-3 text-sm font-semibold text-white transition hover:bg-coral/90 sm:w-auto"
            >
              Review incorrect questions
            </Link>
          ) : (
            <Link
              href={`/practice/${result.part}`}
              className="inline-flex w-full items-center justify-center rounded-full bg-coral px-5 py-3 text-sm font-semibold text-white transition hover:bg-coral/90 sm:w-auto"
            >
              Practice this part again
            </Link>
          )}
        </div>
      </section>

      <section className="mt-6 space-y-4">
        {result.questions.map((question, index) => {
          const selectedAnswer = result.answers[question.id];
          const isCorrect = selectedAnswer === question.correctAnswer;

          return (
            <article
              key={question.id}
              className={`rounded-[2rem] border p-6 shadow-card ${
                isCorrect
                  ? "border-pine/15 bg-white/90"
                  : "border-danger/20 bg-[#fff5f3]"
              }`}
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ocean">
                    Question {index + 1}
                  </p>
                  {question.passage?.title ? (
                    <p className="mt-2 text-sm font-medium text-slate">{question.passage.title}</p>
                  ) : null}
                </div>
                <span
                  className={`rounded-full px-4 py-2 text-sm font-semibold ${
                    isCorrect ? "bg-pine/10 text-pine" : "bg-danger/10 text-danger"
                  }`}
                >
                  {isCorrect ? "Correct" : "Incorrect"}
                </span>
              </div>

              <div className="mt-5 rounded-[1.5rem] bg-white p-5">
                <p className="text-lg font-medium leading-8 text-ink">{question.question}</p>
              </div>

              <div className="mt-5 grid gap-3 md:grid-cols-3">
                <div className="rounded-[1.35rem] bg-white p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate">Your answer</p>
                  <p className="mt-2 text-lg font-semibold text-ink">
                    {selectedAnswer ? `${selectedAnswer}. ${question.options[selectedAnswer]}` : "Unanswered"}
                  </p>
                </div>
                <div className="rounded-[1.35rem] bg-white p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate">Correct answer</p>
                  <p className="mt-2 text-lg font-semibold text-pine">
                    {question.correctAnswer}. {question.options[question.correctAnswer]}
                  </p>
                </div>
                <div className="rounded-[1.35rem] bg-white p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate">Explanation</p>
                  <p className="mt-2 text-sm leading-6 text-slate">{question.explanation}</p>
                </div>
              </div>
            </article>
          );
        })}
      </section>

      <section className="mt-6">
        <MistakeNotebook title="Mistake notebook" part={result.part} />
      </section>
    </main>
  );
}
