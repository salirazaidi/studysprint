import Link from "next/link";
import { notFound } from "next/navigation";
import { getSupabase } from "@/lib/supabase/server";
import { isUuid } from "@/lib/uuid";
import { countByBox } from "@/lib/leitner";
import { BoxCounts } from "@/app/ui/box-counts";
import { BoxPips } from "@/app/ui/box-pips";
import { buttonStyles } from "@/app/ui/styles";
import { AddCardForm } from "./add-card-form";
import { DeleteCardButton, DeleteDeckButton } from "./delete-buttons";

export async function DeckContent({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!isUuid(id)) notFound();

  const { data: deck, error } = await getSupabase()
    .from("decks")
    .select("id, name, cards(id, front, back, box, created_at)")
    .eq("id", id)
    .order("created_at", { referencedTable: "cards", ascending: true })
    .maybeSingle();

  if (error) throw new Error("Could not load the deck");
  if (!deck) notFound();

  return (
    <>
      <div className="flex flex-col gap-4">
        <Link
          href="/"
          className="self-start text-sm text-muted underline-offset-4 hover:text-ink hover:underline"
        >
          All decks
        </Link>
        <h1 className="font-serif text-4xl leading-tight font-semibold break-words">
          {deck.name}
        </h1>
        <Link
          href={`/decks/${deck.id}/study`}
          className={`${buttonStyles("primary")} sm:self-start`}
        >
          Study this deck
        </Link>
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
