"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { getNotebookEntries } from "@/lib/practice-storage";
import { getPartMeta, partCatalog } from "@/lib/toeic-data";
import { NotebookEntry, PartId } from "@/lib/types";

type MistakeNotebookProps = {
  title?: string;
  part?: PartId;
};

export function MistakeNotebook({
  title = "Mistake notebook",
  part
}: MistakeNotebookProps) {
  const [entries, setEntries] = useState<NotebookEntry[]>([]);

  useEffect(() => {
    setEntries(getNotebookEntries());
  }, []);

  const visibleEntries = useMemo(
    () => (part ? entries.filter((entry) => entry.part === part) : entries),
    [entries, part]
  );

  const grouped = partCatalog
    .map((item) => ({
      part: item,
      items: visibleEntries.filter((entry) => entry.part === item.id)
    }))
    .filter((group) => group.items.length > 0);

  return (
    <section className="rounded-[2rem] border border-white/70 bg-white/85 p-6 shadow-card backdrop-blur">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-coral">{title}</p>
          <h2 className="mt-2 font-display text-2xl font-semibold text-ink">
            Review the questions that still need another pass.
          </h2>
        </div>
        <span className="rounded-full bg-ink px-4 py-2 text-sm font-medium text-white">
          {visibleEntries.length} active mistake{visibleEntries.length === 1 ? "" : "s"}
        </span>
      </div>

      {visibleEntries.length === 0 ? (
        <div className="mt-6 rounded-[1.5rem] border border-dashed border-ink/15 bg-mist p-6 text-sm leading-6 text-slate">
          Your notebook is empty right now. Once you miss a question, it will appear here for quick review.
        </div>
      ) : (
        <div className="mt-6 space-y-5">
          <div className="grid gap-4 md:grid-cols-3">
            {grouped.map((group) => (
              <Link
                key={group.part.id}
                href={`/practice/${group.part.id}?mode=mistakes`}
                className="rounded-[1.5rem] border border-ocean/10 bg-mist p-5 transition hover:border-ocean/30 hover:bg-white"
              >
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ocean">
                  {group.part.label}
                </p>
                <h3 className="mt-2 text-lg font-semibold text-ink">{group.items.length} questions to review</h3>
                <p className="mt-2 text-sm leading-6 text-slate">{group.part.shortLabel}</p>
              </Link>
            ))}
          </div>

          <div className="rounded-[1.5rem] border border-ink/10 bg-paper p-5">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate">Recent notes</p>
            <div className="mt-4 space-y-4">
              {visibleEntries.slice(0, 3).map((entry) => (
                <div key={entry.questionId} className="rounded-[1.25rem] bg-white p-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="rounded-full bg-latte px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-ink">
                      {getPartMeta(entry.part).label}
                    </span>
                    {entry.passageTitle ? (
                      <span className="text-xs font-medium uppercase tracking-[0.12em] text-slate">
                        {entry.passageTitle}
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-3 text-sm font-medium leading-6 text-ink">{entry.question}</p>
                  <p className="mt-2 text-sm leading-6 text-slate">{entry.explanation}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
