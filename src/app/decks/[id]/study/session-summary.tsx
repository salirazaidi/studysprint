import Link from "next/link";
import { buttonStyles } from "@/app/ui/styles";

export function SessionSummary({ correct, missed }: { correct: number; missed: number }) {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="font-serif text-4xl leading-tight font-semibold">Session complete</h1>
      <dl className="grid grid-cols-2 gap-3">
        <div className="rounded-2xl border border-line bg-card p-5">
          <dt className="text-sm text-muted">Got it</dt>
          <dd className="font-serif text-4xl text-accent">{correct}</dd>
        </div>
        <div className="rounded-2xl border border-line bg-card p-5">
          <dt className="text-sm text-muted">Missed it</dt>
          <dd className="font-serif text-4xl">{missed}</dd>
        </div>
      </dl>
      <Link href="/" className={`${buttonStyles("primary")} w-full`}>
        Back to all decks
      </Link>
    </div>
  );
}
