import Link from "next/link";
import type { CategoryDTO } from "@/lib/types";

export function Footer({ categories }: { categories: CategoryDTO[] }) {
  return (
    <footer className="mt-24 bg-ink text-cream/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-8 pt-16 pb-4 text-center">
        <p className="font-display text-5xl tracking-[0.35em] text-cream pl-[0.35em]">
          ZILA
        </p>
        <p className="mt-5 mx-auto max-w-md text-sm leading-relaxed text-cream/60">
          Elegant pret, formals and stitched pieces for the modern Pakistani
          woman — with made-to-measure customization on every order.
        </p>
      </div>

      <div className="mx-auto max-w-2xl px-4 sm:px-8 py-12 grid gap-12 sm:grid-cols-2 text-center sm:text-left">
        <div>
          <p className="eyebrow mb-4">Shop</p>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link href="/products" className="hover:text-gold-light transition-colors">
                All Products
              </Link>
            </li>
            {categories.map((c) => (
              <li key={c._id}>
                <Link
                  href={`/products?category=${c.slug}`}
                  className="hover:text-gold-light transition-colors"
                >
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="eyebrow mb-4">Care</p>
          <ul className="space-y-2.5 text-sm text-cream/60">
            <li>Cash on Delivery nationwide</li>
            <li>Made-to-measure sizing</li>
            <li>hello@zila.pk</li>
            <li>Karachi, Pakistan</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] tracking-[0.18em] uppercase text-cream/40">
          <p>© {new Date().getFullYear()} Zila. All rights reserved.</p>
          <p className="font-urdu text-xl leading-none text-gold-light normal-case" aria-hidden>
            زلہ
          </p>
          <p>Crafted with love in Pakistan</p>
        </div>
      </div>
    </footer>
  );
}
