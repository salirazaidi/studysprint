import { Suspense } from "react";
import { pageStyles } from "@/app/ui/styles";
import { DeckContent } from "./deck-content";

export default function DeckPage({ params }: PageProps<"/decks/[id]">) {
  return (
    <main className={pageStyles}>
      <Suspense fallback={<p className="text-muted">Loading deck…</p>}>
        <DeckContent params={params} />
      </Suspense>
    </main>
  );
}
