import { Suspense } from "react";
import { StudyContent } from "./study-content";

export default function StudyPage({ params }: PageProps<"/decks/[id]/study">) {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-8 px-6 py-12">
      <Suspense fallback={<p className="text-zinc-500">Loading session…</p>}>
        <StudyContent params={params} />
      </Suspense>
    </main>
  );
}
