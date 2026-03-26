import { PartMeta } from "@/lib/types";

type PartCardProps = {
  part: PartMeta;
  questionCount: number;
  selected: boolean;
  onSelect: (partId: PartMeta["id"]) => void;
};

export function PartCard({ part, questionCount, selected, onSelect }: PartCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(part.id)}
      aria-pressed={selected}
      className={`w-full rounded-[1.75rem] border p-6 text-left transition ${
        selected
          ? "border-ocean bg-white text-ink shadow-card"
          : "border-white/70 bg-white/75 text-ink hover:border-ocean/40 hover:bg-white"
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ocean">{part.label}</p>
          <h3 className="mt-2 font-display text-2xl font-semibold">{part.shortLabel}</h3>
        </div>
        <span className="rounded-full bg-latte px-3 py-1 text-sm font-medium text-ink">
          {questionCount} questions
        </span>
      </div>
      <p className="mt-4 text-sm leading-6 text-slate">{part.description}</p>
      <p className="mt-4 text-sm font-medium text-ink">{part.focus}</p>
    </button>
  );
}
