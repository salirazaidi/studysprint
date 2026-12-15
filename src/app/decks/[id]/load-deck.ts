import "server-only";
import { notFound } from "next/navigation";
import { getSupabase } from "@/lib/supabase/server";
import { isUuid } from "@/lib/uuid";

// Loads a deck with its cards, oldest card first. A malformed or unknown id
// shows the not-found page.
export async function loadDeck(params: Promise<{ id: string }>) {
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
  return deck;
}
