import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getProductBySlug, getRelatedProducts } from "@/lib/queries";
import { ProductGallery } from "@/components/store/product-gallery";
import { AddToCartForm } from "@/components/store/add-to-cart-form";
import { ProductCard } from "@/components/store/product-card";
import { formatPrice } from "@/lib/utils";
import Link from "next/link";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Not Found" };
  return { title: product.name, description: product.description.slice(0, 160) };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const related = await getRelatedProducts(product);
  const categoryName =
    typeof product.category === "object" && product.category
      ? product.category.name
      : null;
  const categorySlug =
    typeof product.category === "object" && product.category
      ? product.category.slug
      : null;
  const onSale =
    product.compareAtPrice != null && product.compareAtPrice > product.price;

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-8 py-12">
      <nav className="text-[11px] tracking-[0.15em] uppercase text-ink-soft mb-8">
        <Link href="/" className="hover:text-gold">Home</Link>
        <span className="mx-2 text-gold">·</span>
        <Link href="/products" className="hover:text-gold">Shop</Link>
        {categoryName && categorySlug && (
          <>
            <span className="mx-2 text-gold">·</span>
            <Link href={`/products?category=${categorySlug}`} className="hover:text-gold">
              {categoryName}
            </Link>
          </>
        )}
      </nav>

      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
        <ProductGallery images={product.images} name={product.name} />

        <div className="lg:pt-4">
          {categoryName && <p className="eyebrow">{categoryName}</p>}
          <h1 className="mt-2 font-display text-4xl sm:text-5xl leading-tight text-ink">
            {product.name}
          </h1>
          <p className="mt-4 text-xl text-ink">
            {formatPrice(product.price)}
            {onSale && (
              <>
                <span className="ml-3 text-base line-through text-ink-soft/60">
                  {formatPrice(product.compareAtPrice!)}
                </span>
                <span className="ml-3 align-middle bg-gold text-cream text-[10px] tracking-[0.2em] uppercase px-2.5 py-1">
                  Sale
                </span>
              </>
            )}
          </p>

          <p className="divider-dot text-gold/70 w-32 mt-6" aria-hidden />

          <p className="mt-6 text-ink-soft leading-relaxed">{product.description}</p>

          <AddToCartForm product={product} />

          {(product.fabric || product.details.length > 0) && (
            <div className="mt-10 border-t border-blush-deep/60 pt-6">
              <p className="text-[11px] tracking-[0.2em] uppercase text-ink-soft mb-4">
                Details &amp; Fabric
              </p>
              <ul className="space-y-2 text-sm text-ink-soft">
                {product.fabric && (
                  <li>
                    <span className="text-ink">Fabric:</span> {product.fabric}
                  </li>
                )}
                {product.details.map((d) => (
                  <li key={d} className="flex gap-2.5">
                    <span className="text-gold mt-px">·</span>
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-24">
          <div className="text-center mb-10">
            <p className="eyebrow">Complete the Look</p>
            <h2 className="mt-2 font-display text-3xl text-ink">You May Also Love</h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 sm:gap-x-6 gap-y-10">
            {related.map((p) => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
