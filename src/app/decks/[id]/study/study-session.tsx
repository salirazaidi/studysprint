"use client";

import Link from "next/link";
import { useRef, useState, useTransition } from "react";
import { gradeCard } from "./actions";

export type StudyCard = { id: string; front: string; back: string; box: number };

const buttonClass = "rounded px-4 py-2 disabled:opacity-50";

export function StudySession({ cards }: { cards: StudyCard[] }) {
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [correct, setCorrect] = useState(0);
  const [missed, setMissed] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [lastResult, setLastResult] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  // Blocks a second grade for the same card even if two clicks land before
  // React re-renders the disabled buttons.
  const grading = useRef(false);

  if (index >= cards.length) {
    return (
      <div className="flex flex-col gap-4">
        <h1 className="text-3xl font-semibold tracking-tight">Session complete</h1>
        <p>Correct: {correct}</p>
        <p>Missed: {missed}</p>
        <Link href="/" className="self-start underline">
          Back to all decks
        </Link>
      </div>
    );
  }

  const card = cards[index];

  function grade(wasCorrect: boolean) {
    if (grading.current) return;
    grading.current = true;
    startTransition(async () => {
      const result = await gradeCard(card.id, wasCorrect);
      grading.current = false;
      if (!result.ok && result.gone) {
        // Deleted elsewhere while studying: skip it instead of getting stuck.
        setError(null);
        setLastResult("That card was deleted, so it was skipped");
        setRevealed(false);
        setIndex((i) => i + 1);
        return;
      }
      if (!result.ok) {
        setError(result.error);
        return;
      }
      setError(null);
      setLastResult(
        wasCorrect
          ? `Correct: now in box ${result.box}`
          : "Missed: back to box 1",
      );
      if (wasCorrect) setCorrect((n) => n + 1);
      else setMissed((n) => n + 1);
      setRevealed(false);
      setIndex((i) => i + 1);
    });
  }

  return (
    <div className="flex flex-col gap-6">
      <p className="text-sm text-zinc-500">
        Card {index + 1} of {cards.length} · Box {card.box}
      </p>
      {lastResult && (
        <p aria-live="polite" className="text-sm text-zinc-700">
          {lastResult}
        </p>
      )}
      <div className="flex flex-col gap-3 rounded border border-zinc-200 p-6">
        <p className="text-xl font-medium">{card.front}</p>
        {revealed && <p className="text-zinc-700">{card.back}</p>}
      </div>

      {!revealed ? (
        <button
          onClick={() => setRevealed(true)}
          className={`${buttonClass} self-start bg-black text-white`}
        >
          Show answer
        </button>
      ) : (
        <div className="flex gap-3">
          <button
            onClick={() => grade(true)}
            disabled={pending}
            className={`${buttonClass} bg-green-700 text-white`}
          >
            I got it
          </button>
          <button
            onClick={() => grade(false)}
            disabled={pending}
            className={`${buttonClass} bg-red-700 text-white`}
          >
            I missed it
          </button>
        </div>
      )}

      <p aria-live="polite" className="min-h-5 text-sm text-red-600">
        {error}
      </p>
    </div>
  );
}
