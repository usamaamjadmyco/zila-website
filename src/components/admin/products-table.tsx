"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, useTransition } from "react";
import { deleteProduct, reorderProducts } from "@/actions/admin";
import { DeleteButton } from "./delete-button";
import { formatPrice } from "@/lib/utils";
import type { ProductDTO } from "@/lib/types";

/**
 * Admin products table with manual ordering: drag rows by the handle, or use
 * the ↑ / ↓ buttons. The new order saves automatically and controls how
 * products appear in the store.
 */
export function ProductsTable({ products }: { products: ProductDTO[] }) {
  const [items, setItems] = useState(products);
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");
  const [, startTransition] = useTransition();

  useEffect(() => {
    // Re-sync when the server list changes (e.g. after a delete).
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setItems(products);
  }, [products]);

  function commit(next: ProductDTO[]) {
    setItems(next);
    setError("");
    startTransition(async () => {
      try {
        await reorderProducts(next.map((p) => p._id));
        setSaved(true);
        setTimeout(() => setSaved(false), 2500);
      } catch {
        setError("Could not save the order — please reload and try again.");
      }
    });
  }

  function move(from: number, to: number) {
    if (from === to || to < 0 || to >= items.length) return;
    const next = [...items];
    const [moved] = next.splice(from, 1);
    next.splice(to, 0, moved);
    commit(next);
  }

  return (
    <div>
      <div className="mt-6 flex items-center justify-between gap-4">
        <p className="text-xs text-ink-soft">
          Drag the ⠿ handle (or use ↑ ↓) to change the order — this is how
          products appear in the store.
        </p>
        {saved && <p className="text-xs text-success shrink-0">Order saved ✓</p>}
        {error && <p className="text-xs text-danger shrink-0">{error}</p>}
      </div>

      <div className="mt-3 overflow-x-auto border border-blush-deep/60 bg-parchment">
        <table className="w-full text-sm min-w-[760px]">
          <thead>
            <tr className="text-left text-[10px] tracking-[0.2em] uppercase text-ink-soft border-b border-blush-deep/60">
              <th className="px-3 py-3.5 font-normal w-20">Order</th>
              <th className="px-5 py-3.5 font-normal">Product</th>
              <th className="px-5 py-3.5 font-normal">Category</th>
              <th className="px-5 py-3.5 font-normal">Price</th>
              <th className="px-5 py-3.5 font-normal">Status</th>
              <th className="px-5 py-3.5 font-normal">Featured</th>
              <th className="px-5 py-3.5 font-normal text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-blush-deep/40">
            {items.map((p, i) => {
              const categoryName =
                typeof p.category === "object" && p.category ? p.category.name : "—";
              return (
                <tr
                  key={p._id}
                  draggable
                  onDragStart={() => setDragIndex(i)}
                  onDragEnd={() => setDragIndex(null)}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    if (dragIndex !== null) move(dragIndex, i);
                    setDragIndex(null);
                  }}
                  className={`hover:bg-cream/60 ${dragIndex === i ? "opacity-40" : ""}`}
                >
                  <td className="px-3 py-3">
                    <div className="flex items-center gap-1.5">
                      <span
                        className="cursor-grab text-ink-soft/70 text-lg leading-none select-none"
                        title="Drag to reorder"
                        aria-hidden
                      >
                        ⠿
                      </span>
                      <div className="flex flex-col">
                        <button
                          type="button"
                          onClick={() => move(i, i - 1)}
                          disabled={i === 0}
                          aria-label={`Move ${p.name} up`}
                          className="px-1 text-ink-soft hover:text-gold disabled:opacity-25 leading-none"
                        >
                          ↑
                        </button>
                        <button
                          type="button"
                          onClick={() => move(i, i + 1)}
                          disabled={i === items.length - 1}
                          aria-label={`Move ${p.name} down`}
                          className="px-1 text-ink-soft hover:text-gold disabled:opacity-25 leading-none"
                        >
                          ↓
                        </button>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <div className="relative w-10 aspect-[3/4] bg-blush shrink-0">
                        {p.images[0] && (
                          <Image
                            src={p.images[0]}
                            alt=""
                            fill
                            sizes="40px"
                            className="object-cover"
                          />
                        )}
                      </div>
                      <div className="min-w-0">
                        <p className="text-ink font-medium truncate">{p.name}</p>
                        <p className="text-xs text-ink-soft truncate">/{p.slug}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-ink-soft">{categoryName}</td>
                  <td className="px-5 py-3">{formatPrice(p.price)}</td>
                  <td className="px-5 py-3">
                    <span
                      className={`text-[10px] tracking-[0.15em] uppercase ${p.inStock ? "text-success" : "text-danger"}`}
                    >
                      {p.inStock ? "In stock" : "Sold out"}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-ink-soft">{p.featured ? "★" : "—"}</td>
                  <td className="px-5 py-3">
                    <div className="flex justify-end gap-4">
                      <Link
                        href={`/products/${p.slug}`}
                        target="_blank"
                        className="text-[11px] tracking-[0.15em] uppercase text-ink-soft hover:text-gold"
                      >
                        View
                      </Link>
                      <Link
                        href={`/admin/products/${p._id}/edit`}
                        className="text-[11px] tracking-[0.15em] uppercase text-ink-soft hover:text-gold"
                      >
                        Edit
                      </Link>
                      <DeleteButton
                        label="Delete"
                        confirmText={`Delete “${p.name}”? This cannot be undone.`}
                        onDelete={() => deleteProduct(p._id)}
                      />
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
