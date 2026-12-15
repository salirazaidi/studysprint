type Props = {
  counts: number[];
  compact?: boolean;
};

// How many cards sit in each Leitner box. Boxes with cards use the accent
// colour so progress shows at a glance.
export function BoxCounts({ counts, compact = false }: Props) {
  return (
    <ul
      className={`grid grid-cols-5 ${compact ? "gap-1.5" : "gap-2"}`}
      aria-label="Cards per box"
    >
      {counts.map((count, i) => (
        <li
          key={i}
          aria-label={`Box ${i + 1}: ${count} ${count === 1 ? "card" : "cards"}`}
          className={`flex flex-col items-center rounded-xl border border-line ${
            compact ? "px-1 py-1" : "px-2 py-3"
          } ${count > 0 ? "bg-card" : "bg-transparent"}`}
        >
          <span
            aria-hidden="true"
            className={`font-serif leading-none ${compact ? "text-base" : "text-3xl"} ${
              count > 0 ? "text-accent" : "text-muted"
            }`}
          >
            {count}
          </span>
          <span
            aria-hidden="true"
            className={`text-muted ${compact ? "text-[0.65rem]" : "mt-1 text-sm"}`}
          >
            Box {i + 1}
          </span>
        </li>
      ))}
    </ul>
  );
}
