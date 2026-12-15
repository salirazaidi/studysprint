import Link from "next/link";
import { notFound } from "next/navigation";
import { getSupabase } from "@/lib/supabase/server";
import { isUuid } from "@/lib/uuid";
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
      <div className="flex flex-col gap-2">
        <Link href="/" className="text-sm text-zinc-500 hover:underline">
          ← All decks
        </Link>
        <h1 className="text-3xl font-semibold tracking-tight">{deck.name}</h1>
        <Link
          href={`/decks/${deck.id}/study`}
          className="self-start rounded border border-black px-4 py-2 hover:bg-zinc-50"
        >
          Study this deck
        </Link>
      </div>

      <AddCardForm deckId={deck.id} />

      <section className="flex flex-col gap-3">
        <h2 className="text-lg font-medium">Cards ({deck.cards.length})</h2>
        {deck.cards.length === 0 ? (
          <p className="text-zinc-600">No cards yet. Add your first one above.</p>
        ) : (
          <ul className="flex flex-col gap-2">
            {deck.cards.map((card) => (
              <li key={card.id} className="rounded border border-zinc-200 px-4 py-3">
                <p className="font-medium">{card.front}</p>
                <p className="text-zinc-600">{card.back}</p>
                <div className="flex items-center justify-between">
                  <p className="text-xs text-zinc-500">Box {card.box}</p>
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
