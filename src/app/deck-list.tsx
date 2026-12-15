import Link from "next/link";
import { countByBox } from "@/lib/leitner";
import { getSupabase } from "@/lib/supabase/server";
import { BoxCounts } from "./ui/box-counts";

export async function DeckList() {
  const { data, error } = await getSupabase()
    .from("decks")
    .select("id, name, cards(box)")
    .order("created_at", { ascending: false });

  if (error) throw new Error("Could not load decks");

  if (data.length === 0) {
    return <p className="text-muted">No decks yet. Name your first deck above.</p>;
  }

  return (
    <ul className="divide-y divide-line border-y border-line">
      {data.map((deck) => {
        const count = deck.cards.length;
        return (
          <li key={deck.id}>
            <Link
              href={`/decks/${deck.id}`}
              className="flex flex-col gap-3 py-4 hover:text-accent"
            >
              <span className="flex items-baseline justify-between gap-4">
                <span className="font-serif text-xl break-words">{deck.name}</span>
                <span className="shrink-0 text-sm text-muted">
                  {count} {count === 1 ? "card" : "cards"}
                </span>
              </span>
              <BoxCounts counts={countByBox(deck.cards)} compact />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
