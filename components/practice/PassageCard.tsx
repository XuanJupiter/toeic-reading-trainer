import { Passage } from "@/lib/types";

type PassageCardProps = {
  passage: Passage;
  label: string;
};

export function PassageCard({ passage, label }: PassageCardProps) {
  return (
    <section className="rounded-[2rem] border border-white/70 bg-white/90 p-6 shadow-card backdrop-blur">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-coral">{label}</p>
      {passage.title ? <h2 className="mt-3 font-display text-2xl font-semibold text-ink">{passage.title}</h2> : null}
      {passage.subtitle ? <p className="mt-1 text-sm font-medium text-slate">{passage.subtitle}</p> : null}
      <div className="mt-5 rounded-[1.5rem] bg-mist p-5 font-reading text-[1.02rem] leading-8 text-ink whitespace-pre-line">
        {passage.body}
      </div>
    </section>
  );
}
