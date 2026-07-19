import Link from "next/link";
import type { Metadata } from "next";
import { getCategories } from "@/lib/queries";
import { ProductForm } from "@/components/admin/product-form";

export const metadata: Metadata = { title: "New Product" };
export const dynamic = "force-dynamic";

export default async function NewProductPage() {
  const categories = await getCategories();

  return (
    <div>
      <Link
        href="/admin/products"
        className="text-[11px] tracking-[0.18em] uppercase text-ink-soft hover:text-gold"
      >
        ← Back to Products
      </Link>
      <h1 className="mt-3 mb-8 font-display text-4xl text-ink">New Product</h1>
      <ProductForm product={null} categories={categories} />
    </div>
  );
}
