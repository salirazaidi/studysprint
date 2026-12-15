"use server";

import { revalidatePath } from "next/cache";
import { getSupabase } from "@/lib/supabase/server";
import { validateText } from "@/lib/validation";

export type CreateDeckState = { error: string | null; name: string };

export async function createDeck(
  _prev: CreateDeckState,
  formData: FormData,
): Promise<CreateDeckState> {
  const raw = formData.get("name");
  const typed = typeof raw === "string" ? raw : "";

  const result = validateText(raw, "Deck name");
  if (!result.ok) return { error: result.error, name: typed };

  const { error } = await getSupabase()
    .from("decks")
    .insert({ name: result.value });
  if (error) {
    return { error: "Could not create the deck. Try again.", name: typed };
  }

  revalidatePath("/");
  return { error: null, name: "" };
}
