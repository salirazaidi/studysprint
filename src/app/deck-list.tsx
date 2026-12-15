import Link from "next/link";
import { getSupabase } from "@/lib/supabase/server";

export async function DeckList() {
  const { data, error } = await getSupabase()
    .from("decks")
    .select("id, name, cards(count)")
    .order("created_at", { ascending: false });

  if (error) throw new Error("Could not load decks");

  if (data.length === 0) {
    return <p className="text-zinc-600">No decks yet. Create your first one above.</p>;
  }

  return (
    <ul className="flex flex-col gap-2">
      {data.map((deck) => {
        const count = deck.cards[0]?.count ?? 0;
        return (
          <li key={deck.id}>
            <Link
              href={`/decks/${deck.id}`}
              className="flex items-center justify-between rounded border border-zinc-200 px-4 py-3 hover:bg-zinc-50"
            >
              <span>{deck.name}</span>
              <span className="text-sm text-zinc-500">
                {count} {count === 1 ? "card" : "cards"}
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
