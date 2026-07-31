"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { logout } from "@/actions/auth";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/admin", label: "Dashboard", exact: true },
  { href: "/admin/orders", label: "Orders" },
  { href: "/admin/products", label: "Products" },
  { href: "/admin/categories", label: "Categories" },
  { href: "/admin/customers", label: "Customers" },
  { href: "/admin/appearance", label: "Appearance" },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-full lg:w-60 lg:min-h-screen bg-ink text-cream/80 flex lg:flex-col shrink-0">
      <div className="hidden lg:block px-7 py-8 border-b border-cream/10">
        <Link href="/admin">
          <span className="font-display text-2xl tracking-[0.3em] text-cream pl-[0.3em]">ZILA</span>
          <span className="block text-[10px] tracking-[0.25em] uppercase text-gold-light mt-1">
            Admin Panel
          </span>
        </Link>
      </div>

      <nav className="flex lg:flex-col flex-1 overflow-x-auto lg:overflow-visible lg:py-4">
        {LINKS.map((link) => {
          const active = link.exact
            ? pathname === link.href
            : pathname.startsWith(link.href);
          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "px-6 lg:px-7 py-3.5 text-xs tracking-[0.18em] uppercase whitespace-nowrap border-l-2 transition-colors",
                active
                  ? "border-gold-light text-cream bg-cream/5"
                  : "border-transparent text-cream/55 hover:text-cream",
              )}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>

      <div className="lg:border-t border-cream/10 lg:p-4 flex items-center">
        <Link
          href="/"
          target="_blank"
          className="px-4 py-3.5 lg:py-2 text-[11px] tracking-[0.15em] uppercase text-cream/45 hover:text-cream whitespace-nowrap"
        >
          View Store ↗
        </Link>
        <form action={logout}>
          <button className="px-4 py-3.5 lg:py-2 text-[11px] tracking-[0.15em] uppercase text-cream/45 hover:text-gold-light whitespace-nowrap">
            Sign Out
          </button>
        </form>
      </div>
    </aside>
  );
}
