import type { Metadata } from "next";
import { getCustomers } from "@/lib/admin-queries";
import { formatPrice, formatDate } from "@/lib/utils";

export const metadata: Metadata = { title: "Customers" };
export const dynamic = "force-dynamic";

export default async function AdminCustomersPage() {
  const customers = await getCustomers();

  return (
    <div>
      <p className="eyebrow">People</p>
      <h1 className="mt-1 font-display text-4xl text-ink">Customers</h1>

      {customers.length === 0 ? (
        <p className="mt-8 text-sm text-ink-soft border border-dashed border-blush-deep p-10 text-center">
          Customers appear here automatically after their first order.
        </p>
      ) : (
        <div className="mt-6 overflow-x-auto border border-blush-deep/60 bg-parchment">
          <table className="w-full text-sm min-w-[720px]">
            <thead>
              <tr className="text-left text-[10px] tracking-[0.2em] uppercase text-ink-soft border-b border-blush-deep/60">
                <th className="px-5 py-3.5 font-normal">Name</th>
                <th className="px-5 py-3.5 font-normal">Phone</th>
                <th className="px-5 py-3.5 font-normal">City</th>
                <th className="px-5 py-3.5 font-normal">Orders</th>
                <th className="px-5 py-3.5 font-normal">Total Spent</th>
                <th className="px-5 py-3.5 font-normal">First Seen</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-blush-deep/40">
              {customers.map((c) => (
                <tr key={c._id} className="hover:bg-cream/60">
                  <td className="px-5 py-3.5 text-ink font-medium">{c.name}</td>
                  <td className="px-5 py-3.5 text-ink-soft">{c.phone}</td>
                  <td className="px-5 py-3.5 text-ink-soft">{c.city || "—"}</td>
                  <td className="px-5 py-3.5">{c.ordersCount}</td>
                  <td className="px-5 py-3.5">{formatPrice(c.totalSpent)}</td>
                  <td className="px-5 py-3.5 text-ink-soft">{formatDate(c.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
