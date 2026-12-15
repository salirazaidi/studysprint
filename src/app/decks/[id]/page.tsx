import { Suspense } from "react";
import { DeckContent } from "./deck-content";

export default function DeckPage({ params }: PageProps<"/decks/[id]">) {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-8 px-6 py-12">
      <Suspense fallback={<p className="text-zinc-500">Loading deck…</p>}>
        <DeckContent params={params} />
      </Suspense>
    </main>
  );
}
