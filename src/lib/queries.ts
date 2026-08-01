import { connectDB } from "./db";
import { Product } from "@/models/Product";
import { Category } from "@/models/Category";
import { Setting } from "@/models/Setting";
import { serialize, HERO_DEFAULTS } from "./utils";
import type { CategoryDTO, ProductDTO } from "./types";

export async function getCategories(): Promise<CategoryDTO[]> {
  await connectDB();
  const docs = await Category.find().sort({ name: 1 }).lean();
  return serialize<CategoryDTO[]>(docs);
}

/** Hero images for the homepage; falls back to the bundled defaults until the admin saves their own. */
export async function getHeroImages(): Promise<string[]> {
  await connectDB();
  const doc = await Setting.findOne({ key: "hero" }).lean();
  return doc ? doc.images : HERO_DEFAULTS;
}

export async function getProducts(opts?: {
  categorySlug?: string;
  featured?: boolean;
  limit?: number;
}): Promise<ProductDTO[]> {
  await connectDB();
  const filter: Record<string, unknown> = {};
  if (opts?.featured) filter.featured = true;
  if (opts?.categorySlug) {
    const category = await Category.findOne({ slug: opts.categorySlug }).lean();
    if (!category) return [];
    filter.category = category._id;
  }
  let query = Product.find(filter).sort({ sortOrder: 1, createdAt: -1 }).populate("category");
  if (opts?.limit) query = query.limit(opts.limit);
  const docs = await query.lean();
  return serialize<ProductDTO[]>(docs);
}

export async function getProductBySlug(slug: string): Promise<ProductDTO | null> {
  await connectDB();
  const doc = await Product.findOne({ slug }).populate("category").lean();
  return doc ? serialize<ProductDTO>(doc) : null;
}

export async function getRelatedProducts(product: ProductDTO): Promise<ProductDTO[]> {
  await connectDB();
  const categoryId =
    typeof product.category === "object" && product.category
      ? product.category._id
      : product.category;
  const docs = await Product.find({
    _id: { $ne: product._id },
    ...(categoryId ? { category: categoryId } : {}),
  })
    .sort({ createdAt: -1 })
    .limit(4)
    .populate("category")
    .lean();
  return serialize<ProductDTO[]>(docs);
}
