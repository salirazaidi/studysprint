"use client";

import { useActionState, useState } from "react";
import { buttonStyles } from "@/app/ui/styles";
import { deleteCard, deleteDeck, type DeleteState } from "./actions";

const initialState: DeleteState = { error: null };

export function DeleteCardButton({
  deckId,
  cardId,
}: {
  deckId: string;
  cardId: string;
}) {
  const [state, formAction, pending] = useActionState(
    deleteCard.bind(null, deckId, cardId),
    initialState,
  );

  return (
    <form action={formAction} className="flex items-center gap-2">
      <button type="submit" disabled={pending} className={buttonStyles("quiet")}>
        {pending ? "Deleting…" : "Delete"}
      </button>
      <span aria-live="polite" className="text-xs text-danger">
        {state.error}
      </span>
    </form>
  );
}

export function DeleteDeckButton({
  deckId,
  cardCount,
}: {
  deckId: string;
  cardCount: number;
}) {
  const [confirming, setConfirming] = useState(false);
  const [state, formAction, pending] = useActionState(
    deleteDeck.bind(null, deckId),
    initialState,
  );
  const question =
    cardCount === 0
      ? "Delete this deck?"
      : `Delete this deck and all ${cardCount} ${cardCount === 1 ? "card" : "cards"}?`;

  if (!confirming) {
    return (
      <div className="border-t border-line pt-6">
        <button
          type="button"
          onClick={() => setConfirming(true)}
          className={`${buttonStyles("danger")} w-full sm:w-auto`}
        >
          Delete deck
        </button>
      </div>
    );
  }

  return (
    <form
      action={formAction}
      role="alertdialog"
      aria-labelledby="delete-deck-question"
      className="flex flex-col gap-4 rounded-2xl border border-danger bg-card p-5"
    >
      <p id="delete-deck-question" className="font-serif text-xl">
        {question}
      </p>
      <p className="text-sm text-muted">This cannot be undone.</p>
      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          autoFocus
          onClick={() => setConfirming(false)}
          disabled={pending}
          className={buttonStyles("secondary")}
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={pending}
          className="inline-flex min-h-12 items-center justify-center rounded-xl bg-danger px-5 font-medium text-white disabled:opacity-50"
        >
          {pending ? "Deleting…" : "Yes, delete"}
        </button>
      </div>
      <span aria-live="polite" className="text-sm text-danger">
        {state.error}
      </span>
    </form>
  );
}
