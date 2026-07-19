import Link from "next/link";
import type { Metadata } from "next";
import { getOrders } from "@/lib/admin-queries";
import { StatusBadge } from "@/components/admin/status-badge";
import { formatPrice, formatDate, ORDER_STATUSES, cn, type OrderStatus } from "@/lib/utils";
import { hasCustomization } from "@/lib/types";

export const metadata: Metadata = { title: "Orders" };
export const dynamic = "force-dynamic";

export default async function AdminOrdersPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const { status } = await searchParams;
  const activeStatus = ORDER_STATUSES.includes(status as OrderStatus)
    ? (status as OrderStatus)
    : undefined;
  const orders = await getOrders(activeStatus);

  return (
    <div>
      <p className="eyebrow">Manage</p>
      <h1 className="mt-1 font-display text-4xl text-ink">Orders</h1>

      <div className="mt-6 flex flex-wrap gap-2">
        <Link
          href="/admin/orders"
          className={cn(
            "px-4 py-1.5 text-[11px] tracking-[0.18em] uppercase border transition-colors",
            !activeStatus
              ? "bg-ink text-cream border-ink"
              : "border-blush-deep text-ink-soft hover:border-gold",
          )}
        >
          All
        </Link>
        {ORDER_STATUSES.map((s) => (
          <Link
            key={s}
            href={`/admin/orders?status=${s}`}
            className={cn(
              "px-4 py-1.5 text-[11px] tracking-[0.18em] uppercase border transition-colors",
              activeStatus === s
                ? "bg-ink text-cream border-ink"
                : "border-blush-deep text-ink-soft hover:border-gold",
            )}
          >
            {s}
          </Link>
        ))}
      </div>

      {orders.length === 0 ? (
        <p className="mt-8 text-sm text-ink-soft border border-dashed border-blush-deep p-10 text-center">
          No {activeStatus ?? ""} orders found.
        </p>
      ) : (
        <div className="mt-6 overflow-x-auto border border-blush-deep/60 bg-parchment">
          <table className="w-full text-sm min-w-[760px]">
            <thead>
              <tr className="text-left text-[10px] tracking-[0.2em] uppercase text-ink-soft border-b border-blush-deep/60">
                <th className="px-5 py-3.5 font-normal">Order</th>
                <th className="px-5 py-3.5 font-normal">Customer</th>
                <th className="px-5 py-3.5 font-normal">Phone</th>
                <th className="px-5 py-3.5 font-normal">Items</th>
                <th className="px-5 py-3.5 font-normal">Date</th>
                <th className="px-5 py-3.5 font-normal">Total</th>
                <th className="px-5 py-3.5 font-normal">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-blush-deep/40">
              {orders.map((o) => (
                <tr key={o._id} className="hover:bg-cream/60">
                  <td className="px-5 py-3.5">
                    <Link href={`/admin/orders/${o._id}`} className="text-ink hover:text-gold font-medium">
                      {o.orderNumber}
                    </Link>
                    {o.items.some((i) => hasCustomization(i.customization)) && (
                      <span className="ml-2 text-[9px] tracking-[0.15em] uppercase text-gold border border-gold/40 px-1.5 py-0.5">
                        Custom
                      </span>
                    )}
                  </td>
                  <td className="px-5 py-3.5 text-ink-soft">{o.customer.name}</td>
                  <td className="px-5 py-3.5 text-ink-soft">{o.customer.phone}</td>
                  <td className="px-5 py-3.5 text-ink-soft">
                    {o.items.reduce((n, i) => n + i.quantity, 0)}
                  </td>
                  <td className="px-5 py-3.5 text-ink-soft">{formatDate(o.createdAt)}</td>
                  <td className="px-5 py-3.5">{formatPrice(o.total)}</td>
                  <td className="px-5 py-3.5">
                    <StatusBadge status={o.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
