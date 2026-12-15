export const MIN_BOX = 1;
const MAX_BOX = 5;

export function nextBox(box: number, correct: boolean): number {
  if (!correct) return MIN_BOX;
  return Math.min(box + 1, MAX_BOX);
}

type StudyCard = { box: number; created_at: string };

export function orderForStudy<T extends StudyCard>(cards: T[]): T[] {
  return [...cards].sort(
    (a, b) =>
      a.box - b.box ||
      new Date(a.created_at).getTime() - new Date(b.created_at).getTime(),
  );
}

// Number of cards in each box: index 0 is box 1, index 4 is box 5.
export function countByBox(cards: { box: number }[]): number[] {
  const counts = Array.from({ length: MAX_BOX }, () => 0);
  for (const { box } of cards) {
    if (box >= MIN_BOX && box <= MAX_BOX) counts[box - MIN_BOX] += 1;
  }
  return counts;
}
