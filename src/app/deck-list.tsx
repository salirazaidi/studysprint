import Link from "next/link";
import { getSupabase } from "@/lib/supabase/server";

export async function DeckList() {
  const { data, error } = await getSupabase()
    .from("decks")
    .select("id, name, cards(count)")
    .order("created_at", { ascending: false });

  if (error) throw new Error("Could not load decks");

  if (data.length === 0) {
    return <p className="text-muted">No decks yet. Name your first deck above.</p>;
  }

  return (
    <ul className="divide-y divide-line border-y border-line">
      {data.map((deck) => {
        const count = deck.cards[0]?.count ?? 0;
        return (
          <li key={deck.id}>
            <Link
              href={`/decks/${deck.id}`}
              className="flex min-h-16 items-center justify-between gap-4 py-3 hover:text-accent"
            >
              <span className="font-serif text-xl break-words">{deck.name}</span>
              <span className="shrink-0 text-sm text-muted">
                {count} {count === 1 ? "card" : "cards"}
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
