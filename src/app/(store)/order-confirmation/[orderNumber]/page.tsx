import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { connectDB } from "@/lib/db";
import { Order } from "@/models/Order";
import { serialize, formatPrice } from "@/lib/utils";
import { hasCustomization, type OrderDTO } from "@/lib/types";

export const metadata: Metadata = { title: "Order Confirmed" };

export default async function OrderConfirmationPage({
  params,
}: {
  params: Promise<{ orderNumber: string }>;
}) {
  const { orderNumber } = await params;
  await connectDB();
  const doc = await Order.findOne({ orderNumber: orderNumber.toUpperCase() }).lean();
  if (!doc) notFound();
  const order = serialize<OrderDTO>(doc);

  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-8 py-20 text-center">
      <p className="divider-dot text-gold w-40 mx-auto" aria-hidden />
      <p className="mt-8 font-urdu text-4xl text-gold" aria-hidden>
        شکریہ
      </p>
      <h1 className="mt-4 font-display text-5xl text-ink">Thank you, {order.customer.name.split(" ")[0]}.</h1>
      <p className="mt-4 text-ink-soft leading-relaxed">
        Your order <span className="text-ink font-medium">{order.orderNumber}</span> has
        been placed. Our team will call you at{" "}
        <span className="text-ink">{order.customer.phone}</span> to confirm before
        we begin preparing it.
      </p>

      <div className="mt-12 text-left bg-parchment border border-blush-deep/60 p-7">
        <h2 className="font-display text-2xl text-ink mb-5">Order Summary</h2>
        <ul className="space-y-4">
          {order.items.map((item, i) => (
            <li key={i} className="flex gap-4">
              <div className="relative w-14 aspect-[3/4] bg-blush shrink-0">
                {item.image && (
                  <Image src={item.image} alt={item.name} fill sizes="56px" className="object-cover" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-ink">{item.name}</p>
                <p className="text-xs text-ink-soft mt-0.5">
                  Qty {item.quantity}
                  {item.size && ` · Size ${item.size}`}
                </p>
                {hasCustomization(item.customization) && (
                  <p className="text-xs text-gold mt-0.5">
                    Made to measure — our tailors have your details.
                  </p>
                )}
              </div>
              <p className="text-sm text-ink shrink-0">
                {formatPrice(item.price * item.quantity)}
              </p>
            </li>
          ))}
        </ul>
        <dl className="mt-6 space-y-2 text-sm border-t border-blush-deep/60 pt-4">
          <div className="flex justify-between">
            <dt className="text-ink-soft">Subtotal</dt>
            <dd>{formatPrice(order.subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-ink-soft">Shipping</dt>
            <dd>{order.shippingFee === 0 ? "Free" : formatPrice(order.shippingFee)}</dd>
          </div>
          <div className="flex justify-between text-base border-t border-blush-deep/60 pt-3">
            <dt>Total — Cash on Delivery</dt>
            <dd className="font-medium">{formatPrice(order.total)}</dd>
          </div>
        </dl>
        <p className="mt-5 text-xs text-ink-soft">
          Delivering to: {order.customer.address}, {order.customer.city}
        </p>
      </div>

      <Link
        href="/products"
        className="inline-block mt-10 bg-ink text-cream text-xs tracking-[0.22em] uppercase px-8 py-4 hover:bg-gold transition-colors"
      >
        Continue Shopping
      </Link>
    </div>
  );
}
