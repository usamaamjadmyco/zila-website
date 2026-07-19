"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { updateOrderStatus } from "@/actions/admin";
import { ORDER_STATUSES, type OrderStatus } from "@/lib/utils";

export function OrderStatusSelect({
  orderId,
  status,
}: {
  orderId: string;
  status: OrderStatus;
}) {
  const [pending, startTransition] = useTransition();
  const router = useRouter();

  return (
    <label className="inline-flex items-center gap-3">
      <span className="text-[11px] tracking-[0.18em] uppercase text-ink-soft">
        Status
      </span>
      <select
        defaultValue={status}
        disabled={pending}
        onChange={(e) => {
          const next = e.target.value;
          startTransition(async () => {
            await updateOrderStatus(orderId, next);
            router.refresh();
          });
        }}
        className="border border-blush-deep bg-parchment px-3 py-2 text-sm capitalize focus:border-gold focus:outline-none disabled:opacity-50"
      >
        {ORDER_STATUSES.map((s) => (
          <option key={s} value={s}>
            {s}
          </option>
        ))}
      </select>
      {pending && <span className="text-xs text-ink-soft">Saving…</span>}
    </label>
  );
}
