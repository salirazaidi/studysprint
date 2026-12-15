"use server";

import { revalidatePath } from "next/cache";
import { getSupabase } from "@/lib/supabase/server";
import { validateText } from "@/lib/validation";

export type CreateDeckState = {
  error: string | null;
  name: string;
  attempt: number;
};

export async function createDeck(
  prev: CreateDeckState,
  formData: FormData,
): Promise<CreateDeckState> {
  const attempt = prev.attempt + 1;
  const raw = formData.get("name");
  const typed = typeof raw === "string" ? raw : "";

  const result = validateText(raw, "Deck name");
  if (!result.ok) return { error: result.error, name: typed, attempt };

  const { error } = await getSupabase()
    .from("decks")
    .insert({ name: result.value });
  if (error) {
    return {
      error: "Could not create the deck. Try again.",
      name: typed,
      attempt,
    };
  }

  revalidatePath("/");
  return { error: null, name: "", attempt };
}
