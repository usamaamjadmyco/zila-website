"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "./cart-context";
import { cn, DEFAULT_CUSTOMIZATION_FIELDS } from "@/lib/utils";
import type { Customization, ProductDTO } from "@/lib/types";
import { hasCustomization } from "@/lib/types";

export function AddToCartForm({ product }: { product: ProductDTO }) {
  const { addItem } = useCart();
  const [size, setSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [customOpen, setCustomOpen] = useState(false);
  const [values, setValues] = useState<Record<string, string>>({});
  const [instructions, setInstructions] = useState("");
  const [error, setError] = useState("");
  const [added, setAdded] = useState(false);

  const needsSize = product.sizes.length > 0;
  // Legacy products (created before per-product fields) fall back to the
  // standard set; an explicitly saved empty list disables Made-to-Measure.
  const fields = product.customizationFields ?? DEFAULT_CUSTOMIZATION_FIELDS;
  const customizable = fields.length > 0;

  const custom: Customization = {
    measurements: fields
      .map((label) => ({ label, value: (values[label] ?? "").trim() }))
      .filter((m) => m.value),
    instructions: instructions.trim(),
  };
  const customProvided = hasCustomization(custom);
  const useCustom = customizable && customOpen && customProvided;

  function handleAdd() {
    setError("");
    if (needsSize && !size && !useCustom) {
      setError(
        customizable
          ? "Please select a size — or add your custom measurements below."
          : "Please select a size.",
      );
      return;
    }
    addItem({
      productId: product._id,
      slug: product.slug,
      name: product.name,
      price: product.price,
      image: product.images[0] ?? "/products/cream.svg",
      quantity,
      size: useCustom ? "" : size,
      customization: useCustom ? custom : undefined,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 3500);
  }

  return (
    <div className="mt-8">
      {needsSize && (
        <div>
          <p className="text-[11px] tracking-[0.2em] uppercase text-ink-soft mb-3">
            Size
          </p>
          <div className="flex flex-wrap gap-2">
            {product.sizes.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSize(size === s ? "" : s)}
                disabled={useCustom}
                className={cn(
                  "w-12 h-12 border text-sm transition-colors disabled:opacity-35",
                  size === s
                    ? "bg-ink text-cream border-ink"
                    : "border-blush-deep text-ink hover:border-gold",
                )}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ——— Customization ——— */}
      {customizable && (
        <div className="mt-7 border border-gold/40 bg-gold-pale/40">
          <button
            type="button"
            onClick={() => setCustomOpen(!customOpen)}
            className="w-full flex items-center justify-between px-5 py-4 text-left"
          >
            <span>
              <span className="block text-[11px] tracking-[0.2em] uppercase text-gold">
                Made to Measure
              </span>
              <span className="block mt-1 text-sm text-ink-soft">
                Custom size or special customization? Tell us here.
              </span>
            </span>
            <span className="font-display text-2xl text-gold leading-none">
              {customOpen ? "−" : "+"}
            </span>
          </button>

          {customOpen && (
            <div className="px-5 pb-5">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {fields.map((label) => (
                  <label key={label} className="block">
                    <span className="text-[10px] tracking-[0.15em] uppercase text-ink-soft">
                      {label}
                    </span>
                    <input
                      type="text"
                      inputMode="decimal"
                      value={values[label] ?? ""}
                      onChange={(e) =>
                        setValues({ ...values, [label]: e.target.value })
                      }
                      placeholder="—"
                      className="mt-1 w-full border border-blush-deep bg-parchment px-3 py-2.5 text-sm focus:border-gold focus:outline-none"
                    />
                  </label>
                ))}
              </div>
              <label className="block mt-3">
                <span className="text-[10px] tracking-[0.15em] uppercase text-ink-soft">
                  Special instructions
                </span>
                <textarea
                  value={instructions}
                  onChange={(e) => setInstructions(e.target.value)}
                  rows={3}
                  placeholder="e.g. full sleeves, higher neckline, add matching dupatta…"
                  className="mt-1 w-full border border-blush-deep bg-parchment px-3 py-2.5 text-sm focus:border-gold focus:outline-none resize-none"
                />
              </label>
              {customProvided && (
                <p className="mt-2 text-xs text-gold">
                  ✓ This piece will be tailored to your details.
                </p>
              )}
            </div>
          )}
        </div>
      )}

      {/* ——— Quantity + CTA ——— */}
      <div className="mt-7 flex items-stretch gap-3">
        <div className="flex items-center border border-blush-deep">
          <button
            type="button"
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            className="w-11 h-full text-lg text-ink-soft hover:text-ink"
            aria-label="Decrease quantity"
          >
            −
          </button>
          <span className="w-8 text-center text-sm">{quantity}</span>
          <button
            type="button"
            onClick={() => setQuantity(Math.min(20, quantity + 1))}
            className="w-11 h-full text-lg text-ink-soft hover:text-ink"
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>
        <button
          type="button"
          onClick={handleAdd}
          disabled={!product.inStock}
          className="flex-1 bg-ink text-cream text-xs tracking-[0.22em] uppercase py-4 hover:bg-gold transition-colors disabled:opacity-40 disabled:hover:bg-ink"
        >
          {product.inStock ? "Add to Cart" : "Sold Out"}
        </button>
      </div>

      {error && <p className="mt-3 text-sm text-danger">{error}</p>}
      {added && (
        <p className="mt-3 text-sm text-success">
          Added to your cart —{" "}
          <Link href="/cart" className="underline underline-offset-4">
            view cart
          </Link>
          .
        </p>
      )}
    </div>
  );
}
