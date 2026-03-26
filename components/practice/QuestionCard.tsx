import { OptionKey, ToeicQuestion } from "@/lib/types";

type QuestionCardProps = {
  question: ToeicQuestion;
  index: number;
  total: number;
  selectedAnswer?: OptionKey;
  onSelect: (answer: OptionKey) => void;
};

const optionOrder: OptionKey[] = ["A", "B", "C", "D"];

export function QuestionCard({
  question,
  index,
  total,
  selectedAnswer,
  onSelect
}: QuestionCardProps) {
  return (
    <section className="rounded-[2rem] border border-white/70 bg-paper/90 p-6 shadow-card backdrop-blur">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ocean">Question {index + 1}</p>
          <h2 className="mt-2 font-display text-2xl font-semibold text-ink">
            {question.part === "part7" ? "Read and answer" : "Choose the best answer"}
          </h2>
        </div>
        <span className="rounded-full bg-latte px-4 py-2 text-sm font-medium text-ink">
          {index + 1} / {total}
        </span>
      </div>

      <div className="mt-6 rounded-[1.5rem] bg-white p-5">
        <p className="text-lg font-medium leading-8 text-ink">{question.question}</p>
      </div>

      <div className="mt-5 grid gap-3">
        {optionOrder.map((option) => {
          const active = selectedAnswer === option;

          return (
            <button
              key={option}
              type="button"
              onClick={() => onSelect(option)}
              aria-pressed={active}
              className={`flex w-full items-start gap-4 rounded-[1.35rem] border px-4 py-4 text-left transition ${
                active
                  ? "border-ocean bg-ocean text-white shadow-lg shadow-ocean/15"
                  : "border-ink/10 bg-white text-ink hover:border-ocean/30 hover:bg-mist"
              }`}
            >
              <span
                className={`mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${
                  active ? "bg-white/20 text-white" : "bg-mist text-ink"
                }`}
              >
                {option}
              </span>
              <span className="text-sm leading-6 sm:text-base">{question.options[option]}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
