"use client";

import { useActionState } from "react";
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
      className="flex flex-col gap-2 border-t border-line pt-6"
    >
      <button
        type="submit"
        disabled={pending}
        className={`${buttonStyles("danger")} sm:self-start`}
      >
        {pending ? "Deleting…" : "Delete deck"}
      </button>
      <span aria-live="polite" className="text-sm text-danger">
        {state.error}
      </span>
    </form>
  );
}
