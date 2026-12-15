const MIN_BOX = 1;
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
