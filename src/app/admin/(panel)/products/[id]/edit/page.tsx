import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getCategories } from "@/lib/queries";
import { getAdminProductById } from "@/lib/admin-queries";
import { ProductForm } from "@/components/admin/product-form";

export const metadata: Metadata = { title: "Edit Product" };
export const dynamic = "force-dynamic";

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [product, categories] = await Promise.all([
    getAdminProductById(id),
    getCategories(),
  ]);
  if (!product) notFound();

  return (
    <div>
      <Link
        href="/admin/products"
        className="text-[11px] tracking-[0.18em] uppercase text-ink-soft hover:text-gold"
      >
        ← Back to Products
      </Link>
      <h1 className="mt-3 mb-8 font-display text-4xl text-ink">Edit Product</h1>
      <ProductForm product={product} categories={categories} />
    </div>
  );
}
