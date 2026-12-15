"use client";

import { useRef, useState, useTransition } from "react";
import { MIN_BOX } from "@/lib/leitner";
import { gradeCard } from "./actions";
import { GradeBar } from "./grade-bar";
import { ProgressBar } from "./progress-bar";
import { SessionSummary } from "./session-summary";
import { StudyCard } from "./study-card";

export type SessionCard = { id: string; front: string; back: string; box: number };

export function StudySession({ cards }: { cards: SessionCard[] }) {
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
    return <SessionSummary correct={correct} missed={missed} />;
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
          : `Missed: back to box ${MIN_BOX}`,
      );
      if (wasCorrect) setCorrect((n) => n + 1);
      else setMissed((n) => n + 1);
      setRevealed(false);
      setIndex((i) => i + 1);
    });
  }

  return (
    <div className="flex flex-1 flex-col gap-5">
      <ProgressBar current={index + 1} total={cards.length} />
      <p aria-live="polite" className="min-h-5 text-sm text-muted">
        {lastResult}
      </p>
      <StudyCard
        front={card.front}
        back={card.back}
        box={card.box}
        flipped={revealed}
        onFlip={() => setRevealed(true)}
      />
      <p aria-live="polite" className="min-h-5 text-sm text-danger">
        {error}
      </p>
      <div className="mt-auto">
        <GradeBar
          revealed={revealed}
          pending={pending}
          onReveal={() => setRevealed(true)}
          onGrade={grade}
        />
      </div>
    </div>
  );
}
