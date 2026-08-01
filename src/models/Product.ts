import { Schema, model, models, type Model, type InferSchemaType } from "mongoose";
import { DEFAULT_CUSTOMIZATION_FIELDS } from "@/lib/utils";

const ProductSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true },
    description: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    compareAtPrice: { type: Number, min: 0, default: null },
    category: { type: Schema.Types.ObjectId, ref: "Category", default: null },
    images: { type: [String], default: [] },
    sizes: { type: [String], default: [] },
    fabric: { type: String, default: "" },
    details: { type: [String], default: [] },
    // Made-to-Measure field labels; empty array disables customization for the product.
    customizationFields: { type: [String], default: () => [...DEFAULT_CUSTOMIZATION_FIELDS] },
    // Manual storefront position (admin drag & drop); null = not yet ordered.
    sortOrder: { type: Number, default: null },
    featured: { type: Boolean, default: false },
    inStock: { type: Boolean, default: true },
  },
  { timestamps: true },
);

ProductSchema.index({ featured: 1, createdAt: -1 });
ProductSchema.index({ category: 1 });

export type ProductDoc = InferSchemaType<typeof ProductSchema>;

export const Product: Model<ProductDoc> =
  models.Product ?? model<ProductDoc>("Product", ProductSchema);
