export function ProgressBar({ current, total }: { current: number; total: number }) {
  const percent = Math.round(((current - 1) / total) * 100);

  return (
    <div className="flex items-center gap-3">
      <div
        className="h-2 flex-1 overflow-hidden rounded-full bg-line"
        role="progressbar"
        aria-valuemin={1}
        aria-valuemax={total}
        aria-valuenow={current}
        aria-label="Study progress"
      >
        <div
          className="h-full rounded-full bg-accent transition-[width] duration-300"
          style={{ width: `${percent}%` }}
        />
      </div>
      <span className="text-sm text-muted tabular-nums">
        {current} of {total}
      </span>
    </div>
  );
}
