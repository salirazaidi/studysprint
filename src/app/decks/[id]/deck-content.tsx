import Link from "next/link";
import { countByBox } from "@/lib/leitner";
import { BackLink } from "@/app/ui/back-link";
import { BoxCounts } from "@/app/ui/box-counts";
import { BoxPips } from "@/app/ui/box-pips";
import { buttonStyles } from "@/app/ui/styles";
import { AddCardForm } from "./add-card-form";
import { DeleteCardButton, DeleteDeckButton } from "./delete-buttons";
import { loadDeck } from "./load-deck";

export async function DeckContent({ params }: { params: Promise<{ id: string }> }) {
  const deck = await loadDeck(params);

  return (
    <>
      <div className="flex flex-col gap-4">
        <BackLink href="/">All decks</BackLink>
        <h1 className="font-serif text-4xl leading-tight font-semibold break-words">
          {deck.name}
        </h1>
        {deck.cards.length > 0 && (
          <Link
            href={`/decks/${deck.id}/study`}
            className={`${buttonStyles("primary")} sm:self-start`}
          >
            Study this deck
          </Link>
        )}
      </div>

      <section className="flex flex-col gap-3">
        <h2 className="font-serif text-2xl font-semibold">Boxes</h2>
        <BoxCounts counts={countByBox(deck.cards)} />
      </section>

      <AddCardForm deckId={deck.id} />

      <section className="flex flex-col gap-3">
        <h2 className="font-serif text-2xl font-semibold">
          Cards ({deck.cards.length})
        </h2>
        {deck.cards.length === 0 ? (
          <p className="text-muted">No cards yet. Add your first one above.</p>
        ) : (
          <ul className="divide-y divide-line border-y border-line">
            {deck.cards.map((card) => (
              <li key={card.id} className="flex flex-col gap-1 py-4">
                <p className="font-serif text-lg break-words">{card.front}</p>
                <p className="break-words text-muted">{card.back}</p>
                <div className="flex items-center justify-between">
                  <BoxPips box={card.box} />
                  <DeleteCardButton deckId={deck.id} cardId={card.id} />
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <DeleteDeckButton deckId={deck.id} cardCount={deck.cards.length} />
    </>
  );
}
