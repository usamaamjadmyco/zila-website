"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { connectDB } from "@/lib/db";
import { Product } from "@/models/Product";
import { Category } from "@/models/Category";
import { Order } from "@/models/Order";
import { Setting } from "@/models/Setting";
import { ADMIN_COOKIE, verifySessionToken } from "@/lib/auth";
import { productSchema, categorySchema, heroSchema } from "@/lib/validators";
import { slugify, ORDER_STATUSES, type OrderStatus } from "@/lib/utils";

async function requireAdmin(): Promise<void> {
  const store = await cookies();
  const ok = await verifySessionToken(store.get(ADMIN_COOKIE)?.value);
  if (!ok) redirect("/admin/login");
}

export interface ActionState {
  error: string;
}

function revalidateStore() {
  revalidatePath("/", "layout");
}

// ——— Products ———

export async function saveProduct(
  productId: string | null,
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  await requireAdmin();

  const raw = {
    name: String(formData.get("name") ?? ""),
    slug:
      String(formData.get("slug") ?? "").trim() ||
      slugify(String(formData.get("name") ?? "")),
    description: String(formData.get("description") ?? ""),
    price: formData.get("price"),
    compareAtPrice: formData.get("compareAtPrice") || undefined,
    category: String(formData.get("category") ?? ""),
    images: String(formData.get("images") ?? "")
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean),
    sizes: formData.getAll("sizes").map(String),
    fabric: String(formData.get("fabric") ?? ""),
    details: String(formData.get("details") ?? "")
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean),
    customizationFields: String(formData.get("customizationFields") ?? "")
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean),
    featured: formData.get("featured") === "on",
    inStock: formData.get("inStock") === "on",
  };

  const parsed = productSchema.safeParse(raw);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Please check the form." };
  }
  const data = {
    ...parsed.data,
    category: parsed.data.category || null,
    compareAtPrice: parsed.data.compareAtPrice || null,
  };

  await connectDB();
  const duplicate = await Product.findOne({
    slug: data.slug,
    ...(productId ? { _id: { $ne: productId } } : {}),
  }).lean();
  if (duplicate) {
    return { error: `Slug “${data.slug}” is already in use by another product.` };
  }

  if (productId) {
    await Product.findByIdAndUpdate(productId, { $set: data });
  } else {
    // Append new products at the end of the manual order instead of the top.
    const last = await Product.findOne().sort({ sortOrder: -1 }).select("sortOrder").lean();
    await Product.create({ ...data, sortOrder: (last?.sortOrder ?? 0) + 1 });
  }
  revalidateStore();
  redirect("/admin/products");
}

export async function reorderProducts(orderedIds: string[]): Promise<void> {
  await requireAdmin();
  if (
    !Array.isArray(orderedIds) ||
    orderedIds.length === 0 ||
    orderedIds.length > 500 ||
    !orderedIds.every((id) => typeof id === "string" && /^[a-f0-9]{24}$/i.test(id))
  ) {
    return;
  }
  await connectDB();
  await Product.bulkWrite(
    orderedIds.map((id, index) => ({
      updateOne: { filter: { _id: id }, update: { $set: { sortOrder: index } } },
    })),
  );
  revalidateStore();
}

export async function deleteProduct(productId: string): Promise<void> {
  await requireAdmin();
  await connectDB();
  await Product.findByIdAndDelete(productId);
  revalidateStore();
}

// ——— Categories ———

export async function createCategory(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  await requireAdmin();
  const parsed = categorySchema.safeParse({ name: formData.get("name") });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid name" };
  }
  await connectDB();
  const slug = slugify(parsed.data.name);
  const exists = await Category.findOne({ slug }).lean();
  if (exists) return { error: "That category already exists." };
  await Category.create({ name: parsed.data.name, slug });
  revalidateStore();
  return { error: "" };
}

export async function deleteCategory(categoryId: string): Promise<void> {
  await requireAdmin();
  await connectDB();
  await Category.findByIdAndDelete(categoryId);
  await Product.updateMany({ category: categoryId }, { $set: { category: null } });
  revalidateStore();
}

// ——— Appearance ———

export async function saveHeroImages(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  await requireAdmin();

  const raw = {
    images: String(formData.get("images") ?? "")
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean),
  };
  const parsed = heroSchema.safeParse(raw);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Please check the form." };
  }

  await connectDB();
  await Setting.findOneAndUpdate(
    { key: "hero" },
    { $set: { images: parsed.data.images } },
    { upsert: true },
  );
  revalidateStore();
  return { error: "" };
}

// ——— Orders ———

export async function updateOrderStatus(
  orderId: string,
  status: string,
): Promise<void> {
  await requireAdmin();
  if (!ORDER_STATUSES.includes(status as OrderStatus)) return;
  await connectDB();
  await Order.findByIdAndUpdate(orderId, { $set: { status } });
  revalidatePath("/admin", "layout");
}
