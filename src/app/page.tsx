import { Suspense } from "react";
import { pageStyles } from "./ui/styles";
import { CreateDeckForm } from "./create-deck-form";
import { DeckList } from "./deck-list";

export default function Home() {
  return (
    <main className={pageStyles}>
      <h1 className="font-serif text-4xl leading-tight font-semibold">Your decks</h1>
      <CreateDeckForm />
      <Suspense fallback={<p className="text-muted">Loading decks…</p>}>
        <DeckList />
      </Suspense>
    </main>
  );
}
