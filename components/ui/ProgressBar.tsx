type ProgressBarProps = {
  current: number;
  total: number;
};

export function ProgressBar({ current, total }: ProgressBarProps) {
  const value = total === 0 ? 0 : Math.min(100, Math.round((current / total) * 100));

  return (
    <div>
      <div className="mb-2 flex items-center justify-between text-sm text-slate">
        <span>Progress</span>
        <span>{value}%</span>
      </div>
      <div
        className="h-3 w-full overflow-hidden rounded-full bg-ink/10"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={value}
        aria-label="Practice progress"
      >
        <div
          className="h-full rounded-full bg-gradient-to-r from-ocean to-pine transition-all duration-300"
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}
