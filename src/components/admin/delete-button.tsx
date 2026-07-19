"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";

export function DeleteButton({
  label,
  confirmText,
  onDelete,
}: {
  label: string;
  confirmText: string;
  onDelete: () => Promise<void>;
}) {
  const [pending, startTransition] = useTransition();
  const router = useRouter();

  return (
    <button
      type="button"
      disabled={pending}
      onClick={() => {
        if (!window.confirm(confirmText)) return;
        startTransition(async () => {
          await onDelete();
          router.refresh();
        });
      }}
      className="text-[11px] tracking-[0.15em] uppercase text-ink-soft hover:text-danger transition-colors disabled:opacity-50"
    >
      {pending ? "…" : label}
    </button>
  );
}
