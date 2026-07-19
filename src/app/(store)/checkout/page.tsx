"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { useCart, lineKey } from "@/components/store/cart-context";
import { placeOrder } from "@/actions/checkout";
import { formatPrice, shippingFor } from "@/lib/utils";
import { hasCustomization } from "@/lib/types";

const inputClass =
  "mt-1.5 w-full border border-blush-deep bg-parchment px-4 py-3 text-sm focus:border-gold focus:outline-none";

export default function CheckoutPage() {
  const { items, hydrated, subtotal, clear } = useCart();
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const shipping = shippingFor(subtotal);

  if (!hydrated) {
    return <div className="py-40 text-center text-ink-soft text-sm">Preparing checkout…</div>;
  }

  if (items.length === 0 && !submitting) {
    return (
      <div className="py-32 text-center px-4">
        <h1 className="font-display text-4xl text-ink">Nothing to check out</h1>
        <Link
          href="/products"
          className="inline-block mt-8 bg-ink text-cream text-xs tracking-[0.22em] uppercase px-8 py-4 hover:bg-gold transition-colors"
        >
          Shop the Collection
        </Link>
      </div>
    );
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    const form = new FormData(e.currentTarget);
    const result = await placeOrder({
      name: String(form.get("name") ?? ""),
      phone: String(form.get("phone") ?? ""),
      email: String(form.get("email") ?? ""),
      address: String(form.get("address") ?? ""),
      city: String(form.get("city") ?? ""),
      note: String(form.get("note") ?? ""),
      items: items.map((i) => ({
        productId: i.productId,
        quantity: i.quantity,
        size: i.size ?? "",
        customization: i.customization,
      })),
    });

    if (result.ok) {
      clear();
      router.push(`/order-confirmation/${result.orderNumber}`);
    } else {
      setError(result.error);
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-8 py-14">
      <div className="text-center mb-12">
        <p className="eyebrow">One Last Step</p>
        <h1 className="mt-2 font-display text-5xl text-ink">Checkout</h1>
      </div>

      <form onSubmit={handleSubmit} className="grid lg:grid-cols-[1fr_380px] gap-12 items-start">
        <div>
          <h2 className="font-display text-2xl text-ink mb-6">Delivery Details</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <label className="block sm:col-span-2">
              <span className="text-[11px] tracking-[0.18em] uppercase text-ink-soft">
                Full Name *
              </span>
              <input name="name" required minLength={2} className={inputClass} placeholder="Ayesha Khan" />
            </label>
            <label className="block">
              <span className="text-[11px] tracking-[0.18em] uppercase text-ink-soft">
                Phone *
              </span>
              <input
                name="phone"
                required
                type="tel"
                pattern="[0-9+\-\s()]{10,20}"
                className={inputClass}
                placeholder="0300 1234567"
              />
            </label>
            <label className="block">
              <span className="text-[11px] tracking-[0.18em] uppercase text-ink-soft">
                Email (optional)
              </span>
              <input name="email" type="email" className={inputClass} placeholder="you@example.com" />
            </label>
            <label className="block sm:col-span-2">
              <span className="text-[11px] tracking-[0.18em] uppercase text-ink-soft">
                Complete Address *
              </span>
              <input
                name="address"
                required
                minLength={8}
                className={inputClass}
                placeholder="House, street, area"
              />
            </label>
            <label className="block">
              <span className="text-[11px] tracking-[0.18em] uppercase text-ink-soft">
                City *
              </span>
              <input name="city" required minLength={2} className={inputClass} placeholder="Karachi" />
            </label>
            <label className="block sm:col-span-2">
              <span className="text-[11px] tracking-[0.18em] uppercase text-ink-soft">
                Order Note (optional)
              </span>
              <textarea
                name="note"
                rows={3}
                className={`${inputClass} resize-none`}
                placeholder="Anything we should know?"
              />
            </label>
          </div>

          <div className="mt-8 border border-gold/40 bg-gold-pale/40 px-5 py-4">
            <p className="text-[11px] tracking-[0.2em] uppercase text-gold">
              Cash on Delivery
            </p>
            <p className="mt-1 text-sm text-ink-soft">
              Pay {formatPrice(subtotal + shipping)} in cash when your order
              arrives at your doorstep. Our team will call to confirm your order.
            </p>
          </div>
        </div>

        <aside className="bg-parchment border border-blush-deep/60 p-7 lg:sticky lg:top-32">
          <h2 className="font-display text-2xl text-ink">Your Order</h2>
          <ul className="mt-5 space-y-4">
            {items.map((item) => (
              <li key={lineKey(item)} className="flex gap-3.5">
                <div className="relative w-14 aspect-[3/4] bg-blush shrink-0">
                  <Image src={item.image} alt={item.name} fill sizes="56px" className="object-cover" />
                  <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-ink text-cream text-[10px] leading-5 text-center">
                    {item.quantity}
                  </span>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm text-ink leading-snug truncate">{item.name}</p>
                  <p className="text-xs text-ink-soft mt-0.5">
                    {item.size && `Size ${item.size}`}
                    {hasCustomization(item.customization) && (
                      <span className="text-gold"> Made to measure</span>
                    )}
                  </p>
                  <p className="text-xs text-ink mt-0.5">
                    {formatPrice(item.price * item.quantity)}
                  </p>
                </div>
              </li>
            ))}
          </ul>
          <dl className="mt-6 space-y-2.5 text-sm border-t border-blush-deep/60 pt-4">
            <div className="flex justify-between">
              <dt className="text-ink-soft">Subtotal</dt>
              <dd>{formatPrice(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-ink-soft">Shipping</dt>
              <dd>{shipping === 0 ? "Free" : formatPrice(shipping)}</dd>
            </div>
            <div className="flex justify-between text-base border-t border-blush-deep/60 pt-3">
              <dt>Total</dt>
              <dd className="font-medium">{formatPrice(subtotal + shipping)}</dd>
            </div>
          </dl>

          {error && <p className="mt-4 text-sm text-danger">{error}</p>}

          <button
            type="submit"
            disabled={submitting}
            className="w-full mt-6 bg-ink text-cream text-xs tracking-[0.22em] uppercase py-4 hover:bg-gold transition-colors disabled:opacity-50"
          >
            {submitting ? "Placing Order…" : "Place Order (COD)"}
          </button>
        </aside>
      </form>
    </div>
  );
}
