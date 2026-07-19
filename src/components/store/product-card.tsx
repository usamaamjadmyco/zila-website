import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/utils";
import type { ProductDTO } from "@/lib/types";

export function ProductCard({
  product,
  priority = false,
}: {
  product: ProductDTO;
  priority?: boolean;
}) {
  const categoryName =
    typeof product.category === "object" && product.category
      ? product.category.name
      : null;
  const onSale =
    product.compareAtPrice != null && product.compareAtPrice > product.price;

  return (
    <Link href={`/products/${product.slug}`} className="group block">
      <div className="img-zoom relative aspect-[3/4] bg-blush">
        <Image
          src={product.images[0] ?? "/products/cream.svg"}
          alt={product.name}
          fill
          priority={priority}
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover"
        />
        {onSale && (
          <span className="absolute top-3 left-3 bg-gold text-cream text-[10px] tracking-[0.2em] uppercase px-2.5 py-1">
            Sale
          </span>
        )}
        {!product.inStock && (
          <span className="absolute top-3 right-3 bg-ink/85 text-cream text-[10px] tracking-[0.2em] uppercase px-2.5 py-1">
            Sold Out
          </span>
        )}
      </div>
      <div className="pt-4 text-center">
        {categoryName && (
          <p className="text-[10px] tracking-[0.25em] uppercase text-gold mb-1">
            {categoryName}
          </p>
        )}
        <h3 className="font-display text-lg text-ink group-hover:text-gold transition-colors leading-snug">
          {product.name}
        </h3>
        <p className="mt-1 text-sm text-ink-soft">
          <span className="text-ink">{formatPrice(product.price)}</span>
          {onSale && (
            <span className="ml-2 line-through text-ink-soft/60">
              {formatPrice(product.compareAtPrice!)}
            </span>
          )}
        </p>
      </div>
    </Link>
  );
}
