import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { ADMIN_COOKIE, verifySessionToken } from "@/lib/auth";
import { AdminSidebar } from "@/components/admin/sidebar";

export const metadata: Metadata = {
  title: { default: "Admin", template: "%s · Zila Admin" },
  robots: { index: false, follow: false },
};

export default async function AdminLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  // Defense in depth — proxy.ts already guards /admin routes.
  const store = await cookies();
  const authed = await verifySessionToken(store.get(ADMIN_COOKIE)?.value);
  if (!authed) redirect("/admin/login");

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-cream">
      <AdminSidebar />
      <main className="flex-1 min-w-0 px-5 sm:px-10 py-8 lg:py-10">{children}</main>
    </div>
  );
}
