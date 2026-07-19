import Link from "next/link";
import { getDashboardStats, getOrders } from "@/lib/admin-queries";
import { StatusBadge } from "@/components/admin/status-badge";
import { formatPrice, formatDate } from "@/lib/utils";
import { hasCustomization } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  const [stats, recentOrders] = await Promise.all([
    getDashboardStats(),
    getOrders().then((o) => o.slice(0, 8)),
  ]);

  const cards = [
    { label: "Total Orders", value: String(stats.totalOrders) },
    { label: "Pending Orders", value: String(stats.pendingOrders), accent: true },
    { label: "Revenue", value: formatPrice(stats.revenue) },
    { label: "Products", value: String(stats.products) },
    { label: "Customers", value: String(stats.customers) },
  ];

  return (
    <div>
      <p className="eyebrow">Overview</p>
      <h1 className="mt-1 font-display text-4xl text-ink">Dashboard</h1>

      <div className="mt-8 grid grid-cols-2 lg:grid-cols-5 gap-4">
        {cards.map((c) => (
          <div
            key={c.label}
            className={`border p-5 ${c.accent ? "bg-gold-pale/50 border-gold/40" : "bg-parchment border-blush-deep/60"}`}
          >
            <p className="text-[10px] tracking-[0.2em] uppercase text-ink-soft">{c.label}</p>
            <p className="mt-2 font-display text-3xl text-ink">{c.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 flex items-center justify-between">
        <h2 className="font-display text-2xl text-ink">Recent Orders</h2>
        <Link
          href="/admin/orders"
          className="link-underline text-[11px] tracking-[0.18em] uppercase text-ink-soft"
        >
          View All
        </Link>
      </div>

      {recentOrders.length === 0 ? (
        <p className="mt-6 text-sm text-ink-soft border border-dashed border-blush-deep p-8 text-center">
          No orders yet — they&apos;ll appear here the moment a customer checks out.
        </p>
      ) : (
        <div className="mt-4 overflow-x-auto border border-blush-deep/60 bg-parchment">
          <table className="w-full text-sm min-w-[640px]">
            <thead>
              <tr className="text-left text-[10px] tracking-[0.2em] uppercase text-ink-soft border-b border-blush-deep/60">
                <th className="px-5 py-3.5 font-normal">Order</th>
                <th className="px-5 py-3.5 font-normal">Customer</th>
                <th className="px-5 py-3.5 font-normal">Date</th>
                <th className="px-5 py-3.5 font-normal">Total</th>
                <th className="px-5 py-3.5 font-normal">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-blush-deep/40">
              {recentOrders.map((o) => (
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
