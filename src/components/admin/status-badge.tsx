import { cn, type OrderStatus } from "@/lib/utils";

const STYLES: Record<OrderStatus, string> = {
  pending: "bg-gold-pale text-gold border-gold/40",
  confirmed: "bg-blush text-ink border-blush-deep",
  shipped: "bg-[#e3e9ee] text-[#4a6076] border-[#b9c8d4]",
  delivered: "bg-[#e6ecdf] text-success border-success/40",
  cancelled: "bg-[#f3e3e3] text-danger border-danger/40",
};

export function StatusBadge({ status }: { status: OrderStatus }) {
  return (
    <span
      className={cn(
        "inline-block border px-2.5 py-0.5 text-[10px] tracking-[0.15em] uppercase",
        STYLES[status] ?? STYLES.pending,
      )}
    >
      {status}
    </span>
  );
}
