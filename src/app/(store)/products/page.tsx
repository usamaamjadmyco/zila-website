import Link from "next/link";
import type { Metadata } from "next";
import { getCategories, getProducts } from "@/lib/queries";
import { ProductCard } from "@/components/store/product-card";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Shop" };

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const [categories, products] = await Promise.all([
    getCategories(),
    getProducts({ categorySlug: category }),
  ]);
  const active = categories.find((c) => c.slug === category);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-8 py-14">
      <div className="text-center">
        <p className="eyebrow">The Collection</p>
        <h1 className="mt-2 font-display text-5xl text-ink">
          {active ? active.name : "Shop All"}
        </h1>
      </div>

      <div className="mt-10 flex flex-wrap justify-center gap-2">
        <Link
          href="/products"
          className={cn(
            "px-5 py-2 text-[11px] tracking-[0.2em] uppercase border transition-colors",
            !active
              ? "bg-ink text-cream border-ink"
              : "border-blush-deep text-ink-soft hover:border-gold hover:text-gold",
          )}
        >
          All
        </Link>
        {categories.map((c) => (
          <Link
            key={c._id}
            href={`/products?category=${c.slug}`}
            className={cn(
              "px-5 py-2 text-[11px] tracking-[0.2em] uppercase border transition-colors",
              active?.slug === c.slug
                ? "bg-ink text-cream border-ink"
                : "border-blush-deep text-ink-soft hover:border-gold hover:text-gold",
            )}
          >
            {c.name}
          </Link>
        ))}
      </div>

      {products.length === 0 ? (
        <div className="py-32 text-center">
          <p className="divider-dot text-gold w-32 mx-auto" aria-hidden />
          <p className="mt-6 font-display text-2xl text-ink">Nothing here yet</p>
          <p className="mt-2 text-sm text-ink-soft">
            New pieces are on their way — check back soon.
          </p>
        </div>
      ) : (
        <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-x-4 sm:gap-x-6 gap-y-10">
          {products.map((p, i) => (
            <ProductCard key={p._id} product={p} priority={i < 4} />
          ))}
        </div>
      )}
    </div>
  );
}
