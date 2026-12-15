"use client";

import { useActionState } from "react";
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
      <button
        type="submit"
        disabled={pending}
        className="text-sm text-red-700 hover:underline disabled:opacity-50"
      >
        {pending ? "Deleting…" : "Delete"}
      </button>
      <span aria-live="polite" className="text-xs text-red-600">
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
  const [state, formAction, pending] = useActionState(
    deleteDeck.bind(null, deckId),
    initialState,
  );
  const message =
    cardCount === 0
      ? "Delete this deck?"
      : `Delete this deck and all ${cardCount} ${cardCount === 1 ? "card" : "cards"}?`;

  return (
    <form
      action={formAction}
      onSubmit={(event) => {
        if (!window.confirm(message)) event.preventDefault();
      }}
      className="flex items-center gap-2"
    >
      <button
        type="submit"
        disabled={pending}
        className="rounded border border-red-700 px-4 py-2 text-red-700 hover:bg-red-50 disabled:opacity-50"
      >
        {pending ? "Deleting…" : "Delete deck"}
      </button>
      <span aria-live="polite" className="text-sm text-red-600">
        {state.error}
      </span>
    </form>
  );
}
