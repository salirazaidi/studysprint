const MAX_BOX = 5;

export function BoxPips({ box }: { box: number }) {
  return (
    <span
      className="inline-flex items-center gap-2 text-sm text-muted"
      role="img"
      aria-label={`Box ${box} of ${MAX_BOX}`}
    >
      <span className="flex gap-1" aria-hidden="true">
        {Array.from({ length: MAX_BOX }, (_, i) => (
          <span
            key={i}
            className={`size-2 rounded-full ${i < box ? "bg-accent" : "bg-line"}`}
          />
        ))}
      </span>
      <span aria-hidden="true">Box {box}</span>
    </span>
  );
}
