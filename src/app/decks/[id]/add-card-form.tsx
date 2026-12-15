"use client";

import { useActionState } from "react";
import { createCard, type CreateCardState } from "./actions";

const initialState: CreateCardState = {
  errors: {},
  front: "",
  back: "",
  attempt: 0,
};

const inputClass = "rounded border border-zinc-300 px-3 py-2";
const errorClass = "min-h-5 text-sm text-red-600";

export function AddCardForm({ deckId }: { deckId: string }) {
  const [state, formAction, pending] = useActionState(
    createCard.bind(null, deckId),
    initialState,
  );

  return (
    <form action={formAction} className="flex flex-col gap-2">
      <label htmlFor="front" className="text-sm font-medium">
        Front (question)
      </label>
      <input
        id="front"
        name="front"
        type="text"
        defaultValue={state.front}
        key={`front-${state.attempt}`}
        className={inputClass}
      />
      <p aria-live="polite" className={errorClass}>
        {state.errors.front}
      </p>

      <label htmlFor="back" className="text-sm font-medium">
        Back (answer)
      </label>
      <input
        id="back"
        name="back"
        type="text"
        defaultValue={state.back}
        key={`back-${state.attempt}`}
        className={inputClass}
      />
      <p aria-live="polite" className={errorClass}>
        {state.errors.back}
      </p>

      <button
        type="submit"
        disabled={pending}
        className="self-start rounded bg-black px-4 py-2 text-white disabled:opacity-50"
      >
        {pending ? "Adding…" : "Add card"}
      </button>
      <p aria-live="polite" className={errorClass}>
        {state.errors.form}
      </p>
    </form>
  );
}
