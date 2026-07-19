"use client";

import { useActionState, useEffect, useRef } from "react";
import { createCategory, type ActionState } from "@/actions/admin";

export function CategoryForm() {
  const [state, formAction, pending] = useActionState<ActionState, FormData>(
    createCategory,
    { error: "" },
  );
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (!pending && !state.error) formRef.current?.reset();
  }, [pending, state]);

  return (
    <form ref={formRef} action={formAction} className="flex flex-wrap gap-3 items-start">
      <div className="flex-1 min-w-[220px]">
        <input
          name="name"
          required
          placeholder="New category name, e.g. Winter Edit"
          className="w-full border border-blush-deep bg-parchment px-4 py-3 text-sm focus:border-gold focus:outline-none"
        />
        {state.error && <p className="mt-1.5 text-sm text-danger">{state.error}</p>}
      </div>
      <button
        type="submit"
        disabled={pending}
        className="bg-ink text-cream text-xs tracking-[0.2em] uppercase px-6 py-3.5 hover:bg-gold transition-colors disabled:opacity-50"
      >
        {pending ? "Adding…" : "Add Category"}
      </button>
    </form>
  );
}
