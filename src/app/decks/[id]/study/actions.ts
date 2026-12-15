"use server";

import { nextBox } from "@/lib/leitner";
import { getSupabase } from "@/lib/supabase/server";
import { isUuid } from "@/lib/uuid";

export type GradeResult =
  | { ok: true; box: number }
  | { ok: false; error: string; gone?: true };

const SAVE_ERROR = "Could not save your answer. Try again.";
const NO_CARD_ERROR = "That card does not exist.";

// No revalidatePath here on purpose: refreshing the study page mid-session
// would re-send the cards and could change the order under the learner.
export async function gradeCard(
  cardId: string,
  correct: boolean,
): Promise<GradeResult> {
  if (!isUuid(cardId) || typeof correct !== "boolean") {
    return { ok: false, error: NO_CARD_ERROR };
  }

  const db = getSupabase();
  // Read the current box on the server; never trust a box sent by the browser.
  const { data: card, error: readError } = await db
    .from("cards")
    .select("box")
    .eq("id", cardId)
    .maybeSingle();
  if (readError) return { ok: false, error: SAVE_ERROR };
  if (!card) return { ok: false, error: NO_CARD_ERROR, gone: true };

  const box = nextBox(card.box, correct);
  const { data: updated, error: writeError } = await db
    .from("cards")
    .update({ box })
    .eq("id", cardId)
    .select("id");
  if (writeError) return { ok: false, error: SAVE_ERROR };
  // Deleted between the read and the write: nothing was saved.
  if (updated.length === 0) return { ok: false, error: NO_CARD_ERROR, gone: true };

  return { ok: true, box };
}
