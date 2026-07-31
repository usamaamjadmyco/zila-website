"use client";

import { useActionState } from "react";
import { saveProduct, type ActionState } from "@/actions/admin";
import { ImageUploader } from "./image-uploader";
import { CustomizationFieldsEditor } from "./customization-fields-editor";
import { PRODUCT_SIZES, DEFAULT_CUSTOMIZATION_FIELDS } from "@/lib/utils";
import type { CategoryDTO, ProductDTO } from "@/lib/types";

const inputClass =
  "mt-1.5 w-full border border-blush-deep bg-parchment px-4 py-3 text-sm focus:border-gold focus:outline-none";
const labelClass = "text-[11px] tracking-[0.18em] uppercase text-ink-soft";

export function ProductForm({
  product,
  categories,
}: {
  product: ProductDTO | null;
  categories: CategoryDTO[];
}) {
  const action = saveProduct.bind(null, product?._id ?? null);
  const [state, formAction, pending] = useActionState<ActionState, FormData>(
    action,
    { error: "" },
  );

  const rawCategory = product?.category;
  const categoryId =
    typeof rawCategory === "object" && rawCategory !== null
      ? rawCategory._id
      : (rawCategory ?? "");

  return (
    <form action={formAction} className="max-w-3xl space-y-6">
      <div className="grid sm:grid-cols-2 gap-4">
        <label className="block sm:col-span-2">
          <span className={labelClass}>Product Name *</span>
          <input name="name" required defaultValue={product?.name} className={inputClass} />
        </label>
        <label className="block">
          <span className={labelClass}>Slug (URL)</span>
          <input
            name="slug"
            defaultValue={product?.slug}
            placeholder="auto-generated from name"
            className={inputClass}
          />
        </label>
        <label className="block">
          <span className={labelClass}>Category</span>
          <select name="category" defaultValue={categoryId} className={inputClass}>
            <option value="">— None —</option>
            {categories.map((c) => (
              <option key={c._id} value={c._id}>
                {c.name}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className={labelClass}>Price (PKR) *</span>
          <input
            name="price"
            type="number"
            min={1}
            required
            defaultValue={product?.price}
            className={inputClass}
          />
        </label>
        <label className="block">
          <span className={labelClass}>Compare-at Price (optional)</span>
          <input
            name="compareAtPrice"
            type="number"
            min={0}
            defaultValue={product?.compareAtPrice ?? ""}
            className={inputClass}
          />
        </label>
        <label className="block sm:col-span-2">
          <span className={labelClass}>Description *</span>
          <textarea
            name="description"
            required
            rows={4}
            defaultValue={product?.description}
            className={`${inputClass} resize-none`}
          />
        </label>
        <label className="block">
          <span className={labelClass}>Fabric</span>
          <input name="fabric" defaultValue={product?.fabric} className={inputClass} />
        </label>
        <label className="block">
          <span className={labelClass}>Details (one per line)</span>
          <textarea
            name="details"
            rows={3}
            defaultValue={product?.details.join("\n")}
            className={`${inputClass} resize-none`}
          />
        </label>
      </div>

      <div>
        <span className={labelClass}>Images *</span>
        <div className="mt-2">
          <ImageUploader name="images" initial={product?.images ?? []} />
        </div>
      </div>

      <div>
        <span className={labelClass}>Available Sizes</span>
        <div className="mt-2 flex flex-wrap gap-4">
          {PRODUCT_SIZES.map((s) => (
            <label key={s} className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                name="sizes"
                value={s}
                defaultChecked={product?.sizes.includes(s)}
                className="accent-[#8a7a52]"
              />
              {s}
            </label>
          ))}
          <span className="text-xs text-ink-soft self-center">
            (leave unchecked for unstitched fabric)
          </span>
        </div>
      </div>

      <div>
        <span className={labelClass}>Made-to-Measure Fields</span>
        <div className="mt-2">
          <CustomizationFieldsEditor
            name="customizationFields"
            initial={product?.customizationFields ?? DEFAULT_CUSTOMIZATION_FIELDS}
          />
        </div>
      </div>

      <div className="flex gap-8">
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            name="featured"
            defaultChecked={product?.featured}
            className="accent-[#8a7a52]"
          />
          Featured on homepage
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            name="inStock"
            defaultChecked={product?.inStock ?? true}
            className="accent-[#8a7a52]"
          />
          In stock
        </label>
      </div>

      {state.error && <p className="text-sm text-danger">{state.error}</p>}

      <button
        type="submit"
        disabled={pending}
        className="bg-ink text-cream text-xs tracking-[0.22em] uppercase px-10 py-4 hover:bg-gold transition-colors disabled:opacity-50"
      >
        {pending ? "Saving…" : product ? "Save Changes" : "Create Product"}
      </button>
    </form>
  );
}
