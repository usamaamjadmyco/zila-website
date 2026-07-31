"use client";

import { useActionState } from "react";
import { saveHeroImages, type ActionState } from "@/actions/admin";
import { ImageUploader } from "./image-uploader";

export function HeroImagesForm({ initial }: { initial: string[] }) {
  const [state, formAction, pending] = useActionState<ActionState, FormData>(
    saveHeroImages,
    { error: "" },
  );

  return (
    <form action={formAction}>
      <ImageUploader name="images" initial={initial} />
      {state.error && <p className="mt-2 text-sm text-danger">{state.error}</p>}
      <button
        type="submit"
        disabled={pending}
        className="mt-5 bg-ink text-cream text-xs tracking-[0.2em] uppercase px-6 py-3.5 hover:bg-gold transition-colors disabled:opacity-50"
      >
        {pending ? "Saving…" : "Save Hero Images"}
      </button>
    </form>
  );
}
