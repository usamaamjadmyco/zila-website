import Link from "next/link";
import type { Metadata } from "next";
import { getAdminProducts } from "@/lib/admin-queries";
import { ProductsTable } from "@/components/admin/products-table";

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
        <ProductsTable products={products} />
      )}
    </div>
  );
}
