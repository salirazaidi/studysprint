"use client";

import { useActionState } from "react";
import { createDeck, type CreateDeckState } from "./actions";

const initialState: CreateDeckState = { error: null, name: "", attempt: 0 };

export function CreateDeckForm() {
  const [state, formAction, pending] = useActionState(createDeck, initialState);

  return (
    <form action={formAction} className="flex flex-col gap-2">
      <label htmlFor="name" className="text-sm font-medium">
        New deck
      </label>
      <div className="flex gap-2">
        <input
          id="name"
          name="name"
          type="text"
          // Uncontrolled input: a new key per submission remounts it so it
          // shows the server's value (kept on error, cleared after success).
          defaultValue={state.name}
          key={state.attempt}
          aria-describedby="name-error"
          className="flex-1 rounded border border-zinc-300 px-3 py-2"
        />
        <button
          type="submit"
          disabled={pending}
          className="rounded bg-black px-4 py-2 text-white disabled:opacity-50"
        >
          {pending ? "Creating…" : "Create"}
        </button>
      </div>
      <p id="name-error" aria-live="polite" className="min-h-5 text-sm text-red-600">
        {state.error}
      </p>
    </form>
  );
}
