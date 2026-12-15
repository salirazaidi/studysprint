"use client";

import { useActionState } from "react";
import { createDeck, type CreateDeckState } from "./actions";
import { buttonStyles, errorStyles, fieldStyles, labelStyles } from "./ui/styles";

const initialState: CreateDeckState = { error: null, name: "", attempt: 0 };

export function CreateDeckForm() {
  const [state, formAction, pending] = useActionState(createDeck, initialState);

  return (
    <form action={formAction} className="flex flex-col gap-2">
      <label htmlFor="name" className={labelStyles}>
        New deck
      </label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          id="name"
          name="name"
          type="text"
          // Uncontrolled input: a new key per submission remounts it so it
          // shows the server's value (kept on error, cleared after success).
          defaultValue={state.name}
          key={state.attempt}
          aria-describedby="name-error"
          className={`${fieldStyles} flex-1`}
        />
        <button type="submit" disabled={pending} className={buttonStyles("primary")}>
          {pending ? "Creating…" : "Create deck"}
        </button>
      </div>
      <p id="name-error" aria-live="polite" className={errorStyles}>
        {state.error}
      </p>
    </form>
  );
}
