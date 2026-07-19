import type { Metadata } from "next";
import { getCategories } from "@/lib/queries";
import { connectDB } from "@/lib/db";
import { Product } from "@/models/Product";
import { deleteCategory } from "@/actions/admin";
import { DeleteButton } from "@/components/admin/delete-button";
import { CategoryForm } from "@/components/admin/category-form";

export const metadata: Metadata = { title: "Categories" };
export const dynamic = "force-dynamic";

export default async function AdminCategoriesPage() {
  const categories = await getCategories();
  await connectDB();
  const counts = await Promise.all(
    categories.map((c) => Product.countDocuments({ category: c._id })),
  );

  return (
    <div className="max-w-2xl">
      <p className="eyebrow">Organise</p>
      <h1 className="mt-1 font-display text-4xl text-ink">Categories</h1>

      <div className="mt-8">
        <CategoryForm />
      </div>

      <ul className="mt-6 divide-y divide-blush-deep/40 border border-blush-deep/60 bg-parchment">
        {categories.length === 0 && (
          <li className="px-5 py-8 text-center text-sm text-ink-soft">
            No categories yet.
          </li>
        )}
        {categories.map((c, i) => (
          <li key={c._id} className="px-5 py-4 flex items-center justify-between gap-4">
            <div>
              <p className="text-ink font-medium">{c.name}</p>
              <p className="text-xs text-ink-soft">
                /{c.slug} · {counts[i]} product{counts[i] === 1 ? "" : "s"}
              </p>
            </div>
            <DeleteButton
              label="Delete"
              confirmText={`Delete “${c.name}”? Products in it will become uncategorised.`}
              onDelete={deleteCategory.bind(null, c._id)}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
