import { BackLink } from "@/app/ui/back-link";
import { orderForStudy } from "@/lib/leitner";
import { loadDeck } from "../load-deck";
import { StudySession } from "./study-session";

export async function StudyContent({ params }: { params: Promise<{ id: string }> }) {
  const deck = await loadDeck(params);

  const deckLink = <BackLink href={`/decks/${deck.id}`}>Back to {deck.name}</BackLink>;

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
