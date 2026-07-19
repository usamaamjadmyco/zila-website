import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { getAdminProducts } from "@/lib/admin-queries";
import { deleteProduct } from "@/actions/admin";
import { DeleteButton } from "@/components/admin/delete-button";
import { formatPrice } from "@/lib/utils";

export const metadata: Metadata = { title: "Products" };
export const dynamic = "force-dynamic";

export default async function AdminProductsPage() {
  const products = await getAdminProducts();

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Catalogue</p>
          <h1 className="mt-1 font-display text-4xl text-ink">Products</h1>
        </div>
        <Link
          href="/admin/products/new"
          className="bg-ink text-cream text-xs tracking-[0.2em] uppercase px-6 py-3.5 hover:bg-gold transition-colors"
        >
          + New Product
        </Link>
      </div>

      {products.length === 0 ? (
        <p className="mt-8 text-sm text-ink-soft border border-dashed border-blush-deep p-10 text-center">
          No products yet. Create your first piece or run <code>npm run seed</code>.
        </p>
      ) : (
        <div className="mt-6 overflow-x-auto border border-blush-deep/60 bg-parchment">
          <table className="w-full text-sm min-w-[720px]">
            <thead>
              <tr className="text-left text-[10px] tracking-[0.2em] uppercase text-ink-soft border-b border-blush-deep/60">
                <th className="px-5 py-3.5 font-normal">Product</th>
                <th className="px-5 py-3.5 font-normal">Category</th>
                <th className="px-5 py-3.5 font-normal">Price</th>
                <th className="px-5 py-3.5 font-normal">Status</th>
                <th className="px-5 py-3.5 font-normal">Featured</th>
                <th className="px-5 py-3.5 font-normal text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-blush-deep/40">
              {products.map((p) => {
                const categoryName =
                  typeof p.category === "object" && p.category ? p.category.name : "—";
                return (
                  <tr key={p._id} className="hover:bg-cream/60">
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
                          onDelete={deleteProduct.bind(null, p._id)}
                        />
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
