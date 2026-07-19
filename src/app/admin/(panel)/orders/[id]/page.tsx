import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getOrderById } from "@/lib/admin-queries";
import { StatusBadge } from "@/components/admin/status-badge";
import { OrderStatusSelect } from "@/components/admin/order-status-select";
import { formatPrice, formatDate } from "@/lib/utils";
import { hasCustomization } from "@/lib/types";

export const metadata: Metadata = { title: "Order Detail" };
export const dynamic = "force-dynamic";

export default async function AdminOrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const order = await getOrderById(id);
  if (!order) notFound();

  return (
    <div className="max-w-4xl">
      <Link
        href="/admin/orders"
        className="text-[11px] tracking-[0.18em] uppercase text-ink-soft hover:text-gold"
      >
        ← Back to Orders
      </Link>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl text-ink">{order.orderNumber}</h1>
          <p className="mt-1 text-sm text-ink-soft">
            Placed {formatDate(order.createdAt)} · <StatusBadge status={order.status} />
          </p>
        </div>
        <OrderStatusSelect orderId={order._id} status={order.status} />
      </div>

      <div className="mt-8 grid md:grid-cols-2 gap-6">
        <div className="bg-parchment border border-blush-deep/60 p-6">
          <p className="text-[11px] tracking-[0.2em] uppercase text-ink-soft">Customer</p>
          <p className="mt-3 text-ink font-medium">{order.customer.name}</p>
          <p className="mt-1 text-sm text-ink-soft">{order.customer.phone}</p>
          {order.customer.email && (
            <p className="text-sm text-ink-soft">{order.customer.email}</p>
          )}
        </div>
        <div className="bg-parchment border border-blush-deep/60 p-6">
          <p className="text-[11px] tracking-[0.2em] uppercase text-ink-soft">Delivery</p>
          <p className="mt-3 text-sm text-ink leading-relaxed">
            {order.customer.address}
          </p>
          <p className="text-sm text-ink-soft">{order.customer.city}</p>
          {order.note && (
            <p className="mt-3 text-sm text-ink-soft border-t border-blush-deep/50 pt-3">
              <span className="text-ink">Note:</span> {order.note}
            </p>
          )}
        </div>
      </div>

      <div className="mt-6 bg-parchment border border-blush-deep/60">
        <p className="px-6 pt-5 text-[11px] tracking-[0.2em] uppercase text-ink-soft">
          Items
        </p>
        <ul className="divide-y divide-blush-deep/40 mt-3">
          {order.items.map((item, i) => {
            const custom = item.customization;
            return (
              <li key={i} className="px-6 py-5 flex gap-5">
                <div className="relative w-16 aspect-[3/4] bg-blush shrink-0">
                  {item.image && (
                    <Image src={item.image} alt={item.name} fill sizes="64px" className="object-cover" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between gap-4">
                    <p className="text-ink font-medium">{item.name}</p>
                    <p className="text-sm text-ink shrink-0">
                      {formatPrice(item.price)} × {item.quantity}
                    </p>
                  </div>
                  <p className="mt-1 text-xs text-ink-soft">
                    {item.size ? `Size ${item.size}` : "No standard size"}
                  </p>
                  {hasCustomization(custom) && (
                    <div className="mt-3 bg-gold-pale/50 border border-gold/40 px-4 py-3">
                      <p className="text-[10px] tracking-[0.2em] uppercase text-gold">
                        ✂ Made to Measure — Customization
                      </p>
                      <dl className="mt-2 grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                        {custom?.bust && (
                          <div><dt className="text-ink-soft">Bust</dt><dd className="text-ink">{custom.bust}&quot;</dd></div>
                        )}
                        {custom?.waist && (
                          <div><dt className="text-ink-soft">Waist</dt><dd className="text-ink">{custom.waist}&quot;</dd></div>
                        )}
                        {custom?.hip && (
                          <div><dt className="text-ink-soft">Hip</dt><dd className="text-ink">{custom.hip}&quot;</dd></div>
                        )}
                        {custom?.length && (
                          <div><dt className="text-ink-soft">Length</dt><dd className="text-ink">{custom.length}&quot;</dd></div>
                        )}
                      </dl>
                      {custom?.instructions && (
                        <p className="mt-2 text-xs text-ink leading-relaxed">
                          <span className="text-ink-soft">Instructions:</span>{" "}
                          {custom.instructions}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
        <dl className="px-6 py-5 border-t border-blush-deep/60 space-y-2 text-sm max-w-xs ml-auto">
          <div className="flex justify-between">
            <dt className="text-ink-soft">Subtotal</dt>
            <dd>{formatPrice(order.subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-ink-soft">Shipping</dt>
            <dd>{order.shippingFee === 0 ? "Free" : formatPrice(order.shippingFee)}</dd>
          </div>
          <div className="flex justify-between text-base border-t border-blush-deep/50 pt-2">
            <dt>Total (COD)</dt>
            <dd className="font-medium">{formatPrice(order.total)}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
