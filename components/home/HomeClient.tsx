"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { PartCard } from "@/components/home/PartCard";
import { MistakeNotebook } from "@/components/notebook/MistakeNotebook";
import { getQuestionCount, getPartMeta, partCatalog } from "@/lib/toeic-data";
import { PartId } from "@/lib/types";

export function HomeClient() {
  const router = useRouter();
  const [selectedPart, setSelectedPart] = useState<PartId>("part5");

  const selectedMeta = useMemo(() => getPartMeta(selectedPart), [selectedPart]);

  return (
    <main className="mx-auto max-w-6xl px-5 py-8 sm:px-6 lg:px-8">
      <section className="rounded-[2.25rem] border border-white/70 bg-paper/85 p-6 shadow-card backdrop-blur sm:p-8 lg:p-10">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(320px,0.8fr)] lg:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-ocean">TOEIC Reading Practice</p>
            <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
              TOEIC Reading Trainer
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate sm:text-lg">
              A focused reading practice app for Parts 5, 6, and 7. Students can answer questions,
              track time, review explanations, and build a small notebook of recurring mistakes.
            </p>
          </div>

          <div className="rounded-[2rem] bg-ink p-6 text-white">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-glow">Ready to practice</p>
            <h2 className="mt-3 font-display text-2xl font-semibold">{selectedMeta.label}</h2>
            <p className="mt-3 text-sm leading-6 text-white/80">{selectedMeta.description}</p>
            <button
              type="button"
              onClick={() => router.push(`/practice/${selectedPart}`)}
              className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-glow px-5 py-3 text-sm font-semibold text-ink transition hover:brightness-95"
            >
              Start practice session
            </button>
          </div>
        </div>
      </section>

      <section className="mt-8">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-coral">Choose a section</p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-ink">Practice by TOEIC part</h2>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {partCatalog.map((part) => (
            <PartCard
              key={part.id}
              part={part}
              questionCount={getQuestionCount(part.id)}
              selected={selectedPart === part.id}
              onSelect={(partId) => setSelectedPart(partId)}
            />
          ))}
        </div>
      </section>

      <section className="mt-8 grid gap-4 lg:grid-cols-[minmax(0,1fr)_360px]">
        <MistakeNotebook />

        <div className="rounded-[2rem] border border-white/70 bg-white/85 p-6 shadow-card backdrop-blur">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ocean">Study flow</p>
          <h2 className="mt-2 font-display text-2xl font-semibold text-ink">How this MVP works</h2>
          <div className="mt-6 space-y-4">
            <div className="rounded-[1.5rem] bg-mist p-4">
              <p className="text-sm font-semibold text-ink">1. Start a timed session</p>
              <p className="mt-2 text-sm leading-6 text-slate">
                Choose a part and answer one question at a time with a running timer and progress bar.
              </p>
            </div>
            <div className="rounded-[1.5rem] bg-mist p-4">
              <p className="text-sm font-semibold text-ink">2. Submit and review</p>
              <p className="mt-2 text-sm leading-6 text-slate">
                See your score, compare your answers, and read short explanations for every item.
              </p>
            </div>
            <div className="rounded-[1.5rem] bg-mist p-4">
              <p className="text-sm font-semibold text-ink">3. Practice mistakes again</p>
              <p className="mt-2 text-sm leading-6 text-slate">
                Incorrect answers are saved locally so students can revisit weak spots quickly.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
