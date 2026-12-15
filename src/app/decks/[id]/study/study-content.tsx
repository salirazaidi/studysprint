import Link from "next/link";
import { notFound } from "next/navigation";
import { orderForStudy } from "@/lib/leitner";
import { getSupabase } from "@/lib/supabase/server";
import { isUuid } from "@/lib/uuid";
import { StudySession } from "./study-session";

export async function StudyContent({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!isUuid(id)) notFound();

  const { data: deck, error } = await getSupabase()
    .from("decks")
    .select("id, name, cards(id, front, back, box, created_at)")
    .eq("id", id)
    .maybeSingle();

  if (error) throw new Error("Could not load the deck");
  if (!deck) notFound();

  const deckLink = (
    <Link href={`/decks/${deck.id}`} className="self-start text-sm text-muted underline-offset-4 hover:text-ink hover:underline">
      Back to {deck.name}
    </Link>
  );

  if (deck.cards.length === 0) {
    return (
      <>
        {deckLink}
        <p className="font-serif text-2xl">Add some cards first.</p>
      </>
    );
  }

  // Order is decided once, here, so it stays fixed for the whole session.
  const cards = orderForStudy(deck.cards).map(({ id, front, back, box }) => ({
    id,
    front,
    back,
    box,
  }));

  // A new id per server render. Next keeps client state of visited pages alive
  // (Activity), so without this key a finished session would be restored when
  // the learner clicks Study again and show the summary straight away.
  const sessionId = crypto.randomUUID();

  return (
    <>
      {deckLink}
      <StudySession key={sessionId} cards={cards} />
    </>
  );
}
