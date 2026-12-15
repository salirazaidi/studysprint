"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getSupabase } from "@/lib/supabase/server";
import { isUuid } from "@/lib/uuid";
import { validateText } from "@/lib/validation";

export type CreateCardState = {
  errors: { front?: string; back?: string; form?: string };
  front: string;
  back: string;
  attempt: number;
};

function asText(value: FormDataEntryValue | null): string {
  return typeof value === "string" ? value : "";
}

export async function createCard(
  deckId: string,
  prev: CreateCardState,
  formData: FormData,
): Promise<CreateCardState> {
  const rawFront = formData.get("front");
  const rawBack = formData.get("back");
  const typed = {
    front: asText(rawFront),
    back: asText(rawBack),
    attempt: prev.attempt + 1,
  };

  if (!isUuid(deckId)) {
    return { errors: { form: "That deck does not exist." }, ...typed };
  }

  const front = validateText(rawFront, "Front");
  const back = validateText(rawBack, "Back");
  if (!front.ok || !back.ok) {
    return {
      errors: {
        front: front.ok ? undefined : front.error,
        back: back.ok ? undefined : back.error,
      },
      ...typed,
    };
  }

  const { error } = await getSupabase()
    .from("cards")
    .insert({ deck_id: deckId, front: front.value, back: back.value });
  if (error) {
    return { errors: { form: "Could not add the card. Try again." }, ...typed };
  }

  revalidatePath(`/decks/${deckId}`);
  revalidatePath("/");
  return { errors: {}, front: "", back: "", attempt: typed.attempt };
}

export type DeleteState = { error: string | null };

const DELETE_ERROR = "Could not delete. Try again.";

export async function deleteCard(
  deckId: string,
  cardId: string,
): Promise<DeleteState> {
  if (!isUuid(deckId) || !isUuid(cardId)) {
    return { error: "That card does not exist." };
  }

  const { error } = await getSupabase()
    .from("cards")
    .delete()
    .eq("id", cardId)
    .eq("deck_id", deckId);
  if (error) return { error: DELETE_ERROR };

  revalidatePath(`/decks/${deckId}`);
  revalidatePath("/");
  return { error: null };
}

// Cards are removed with the deck by the database (on delete cascade).
export async function deleteDeck(deckId: string): Promise<DeleteState> {
  if (!isUuid(deckId)) return { error: "That deck does not exist." };

  const { error } = await getSupabase().from("decks").delete().eq("id", deckId);
  if (error) return { error: DELETE_ERROR };

  revalidatePath(`/decks/${deckId}`);
  revalidatePath("/");
  redirect("/");
}
