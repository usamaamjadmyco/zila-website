"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { useCart } from "./cart-context";
import { cn } from "@/lib/utils";
import type { CategoryDTO } from "@/lib/types";

export function Header({ categories }: { categories: CategoryDTO[] }) {
  const { count, hydrated } = useCart();
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const nav = [
    { href: "/products", label: "Shop All" },
    ...categories.map((c) => ({ href: `/products?category=${c.slug}`, label: c.name })),
  ];

  return (
    <header className="sticky top-0 z-50">
      <div className="bg-ink text-cream text-center text-[11px] tracking-[0.22em] uppercase py-2 px-4">
        Made-to-measure customization · Cash on delivery nationwide
      </div>

      <div className="bg-parchment/95 backdrop-blur border-b border-blush-deep/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-8 flex items-center justify-between h-20">
          <button
            className="lg:hidden p-2 -ml-2 text-ink"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            <span className="block w-6 h-px bg-current mb-1.5" />
            <span className="block w-6 h-px bg-current mb-1.5" />
            <span className="block w-4 h-px bg-current" />
          </button>

          <nav className="hidden lg:flex items-center gap-8">
            {nav.slice(0, 3).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="link-underline text-xs tracking-[0.18em] uppercase text-ink-soft hover:text-ink transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <Link
            href="/"
            className="absolute left-1/2 -translate-x-1/2 text-center group"
          >
            <span className="font-display text-4xl font-medium tracking-[0.35em] text-ink pl-[0.35em] group-hover:text-gold transition-colors">
              ZILA
            </span>
          </Link>

          <div className="flex items-center gap-8">
            <nav className="hidden lg:flex items-center gap-8">
              {nav.slice(3).map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="link-underline text-xs tracking-[0.18em] uppercase text-ink-soft hover:text-ink transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <Link
              href="/cart"
              className="relative text-xs tracking-[0.18em] uppercase text-ink hover:text-gold transition-colors"
            >
              Cart
              <span
                className={cn(
                  "absolute -top-2.5 -right-4 w-[18px] h-[18px] rounded-full bg-gold text-cream text-[10px] leading-[18px] text-center font-sans",
                  (!hydrated || count === 0) && "opacity-0",
                )}
              >
                {count}
              </span>
            </Link>
          </div>
        </div>

        {open && (
          <nav className="lg:hidden border-t border-blush-deep/60 bg-parchment px-6 py-4 flex flex-col gap-4">
            {nav.map((item) => (
              <Link
                key={item.href + pathname}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-sm tracking-[0.15em] uppercase text-ink-soft"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
