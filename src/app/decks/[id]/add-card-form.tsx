"use client";

import { useActionState } from "react";
import { buttonStyles, errorStyles, fieldStyles, labelStyles } from "@/app/ui/styles";
import { createCard, type CreateCardState } from "./actions";

const initialState: CreateCardState = {
  errors: {},
  front: "",
  back: "",
  attempt: 0,
};

export function AddCardForm({ deckId }: { deckId: string }) {
  const [state, formAction, pending] = useActionState(
    createCard.bind(null, deckId),
    initialState,
  );

  return (
    <form action={formAction} className="flex flex-col gap-2">
      <label htmlFor="front" className={labelStyles}>
        Front (question)
      </label>
      <input
        id="front"
        name="front"
        type="text"
        defaultValue={state.front}
        key={`front-${state.attempt}`}
        className={fieldStyles}
      />
      <p aria-live="polite" className={errorStyles}>
        {state.errors.front}
      </p>

      <label htmlFor="back" className={labelStyles}>
        Back (answer)
      </label>
      <input
        id="back"
        name="back"
        type="text"
        defaultValue={state.back}
        key={`back-${state.attempt}`}
        className={fieldStyles}
      />
      <p aria-live="polite" className={errorStyles}>
        {state.errors.back}
      </p>

      <button type="submit" disabled={pending} className={`${buttonStyles("primary")} sm:self-start`}>
        {pending ? "Adding…" : "Add card"}
      </button>
      <p aria-live="polite" className={errorStyles}>
        {state.errors.form}
      </p>
    </form>
  );
}
