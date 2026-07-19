"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart, lineKey } from "@/components/store/cart-context";
import { formatPrice, shippingFor, FREE_SHIPPING_THRESHOLD } from "@/lib/utils";
import { hasCustomization } from "@/lib/types";

export default function CartPage() {
  const { items, hydrated, removeItem, updateQuantity, subtotal } = useCart();
  const shipping = shippingFor(subtotal);

  if (!hydrated) {
    return <div className="py-40 text-center text-ink-soft text-sm">Loading your cart…</div>;
  }

  if (items.length === 0) {
    return (
      <div className="py-32 text-center px-4">
        <p className="divider-dot text-gold w-32 mx-auto" aria-hidden />
        <h1 className="mt-6 font-display text-4xl text-ink">Your cart is empty</h1>
        <p className="mt-3 text-sm text-ink-soft">
          Beautiful things are waiting for you.
        </p>
        <Link
          href="/products"
          className="inline-block mt-8 bg-ink text-cream text-xs tracking-[0.22em] uppercase px-8 py-4 hover:bg-gold transition-colors"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-8 py-14">
      <div className="text-center mb-12">
        <p className="eyebrow">Almost Yours</p>
        <h1 className="mt-2 font-display text-5xl text-ink">Your Cart</h1>
      </div>

      <div className="grid lg:grid-cols-[1fr_360px] gap-12 items-start">
        <ul className="divide-y divide-blush-deep/50 border-y border-blush-deep/50">
          {items.map((item) => {
            const key = lineKey(item);
            const custom = hasCustomization(item.customization);
            return (
              <li key={key} className="py-6 flex gap-5">
                <Link
                  href={`/products/${item.slug}`}
                  className="relative w-24 aspect-[3/4] bg-blush shrink-0"
                >
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="96px"
                    className="object-cover"
                  />
                </Link>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between gap-4">
                    <Link
                      href={`/products/${item.slug}`}
                      className="font-display text-xl text-ink hover:text-gold transition-colors leading-snug"
                    >
                      {item.name}
                    </Link>
                    <button
                      onClick={() => removeItem(key)}
                      className="text-[11px] tracking-[0.15em] uppercase text-ink-soft hover:text-danger transition-colors shrink-0"
                    >
                      Remove
                    </button>
                  </div>
                  <p className="mt-1 text-sm text-ink-soft">{formatPrice(item.price)}</p>
                  {item.size && (
                    <p className="mt-1 text-xs text-ink-soft">Size: {item.size}</p>
                  )}
                  {custom && (
                    <div className="mt-2 inline-block bg-gold-pale/60 border border-gold/30 px-3 py-1.5">
                      <p className="text-[10px] tracking-[0.18em] uppercase text-gold">
                        Made to Measure
                      </p>
                      <p className="text-xs text-ink-soft mt-0.5">
                        {[
                          item.customization?.bust && `Bust ${item.customization.bust}"`,
                          item.customization?.waist && `Waist ${item.customization.waist}"`,
                          item.customization?.hip && `Hip ${item.customization.hip}"`,
                          item.customization?.length && `Length ${item.customization.length}"`,
                        ]
                          .filter(Boolean)
                          .join(" · ") || "Custom instructions added"}
                      </p>
                    </div>
                  )}
                  <div className="mt-3 flex items-center border border-blush-deep w-fit">
                    <button
                      onClick={() => updateQuantity(key, item.quantity - 1)}
                      className="w-9 h-9 text-ink-soft hover:text-ink"
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>
                    <span className="w-8 text-center text-sm">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(key, Math.min(20, item.quantity + 1))}
                      className="w-9 h-9 text-ink-soft hover:text-ink"
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        <aside className="bg-parchment border border-blush-deep/60 p-7 lg:sticky lg:top-32">
          <h2 className="font-display text-2xl text-ink">Order Summary</h2>
          <dl className="mt-5 space-y-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-ink-soft">Subtotal</dt>
              <dd>{formatPrice(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-ink-soft">Shipping</dt>
              <dd>{shipping === 0 ? "Free" : formatPrice(shipping)}</dd>
            </div>
            {shipping > 0 && (
              <p className="text-xs text-gold">
                Free shipping on orders above {formatPrice(FREE_SHIPPING_THRESHOLD)}.
              </p>
            )}
            <div className="flex justify-between border-t border-blush-deep/60 pt-3 text-base">
              <dt>Total</dt>
              <dd className="font-medium">{formatPrice(subtotal + shipping)}</dd>
            </div>
          </dl>
          <Link
            href="/checkout"
            className="block mt-6 bg-ink text-cream text-center text-xs tracking-[0.22em] uppercase py-4 hover:bg-gold transition-colors"
          >
            Proceed to Checkout
          </Link>
          <p className="mt-3 text-center text-xs text-ink-soft">
            Cash on Delivery · Nationwide
          </p>
        </aside>
      </div>
    </div>
  );
}
