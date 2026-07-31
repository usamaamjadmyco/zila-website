"use client";

import { useState } from "react";

/**
 * Editable list of Made-to-Measure field labels for a product. Emits the
 * labels through a hidden textarea (one per line) read by the server action.
 */
export function CustomizationFieldsEditor({
  name,
  initial,
}: {
  name: string;
  initial: string[];
}) {
  const [fields, setFields] = useState<string[]>(initial);
  const [draft, setDraft] = useState("");

  function addField() {
    const label = draft.trim();
    if (!label || fields.includes(label) || fields.length >= 10) return;
    setFields([...fields, label]);
    setDraft("");
  }

  return (
    <div>
      <textarea name={name} value={fields.join("\n")} readOnly hidden />

      {fields.length > 0 ? (
        <div className="flex flex-wrap gap-2">
          {fields.map((f) => (
            <span
              key={f}
              className="inline-flex items-center gap-2 border border-gold/40 bg-gold-pale/40 px-3 py-1.5 text-xs text-ink"
            >
              {f}
              <button
                type="button"
                onClick={() => setFields(fields.filter((x) => x !== f))}
                aria-label={`Remove ${f}`}
                className="text-ink-soft hover:text-danger leading-none"
              >
                ×
              </button>
            </span>
          ))}
        </div>
      ) : (
        <p className="text-xs text-ink-soft">
          No measurement fields — Made-to-Measure is disabled for this product.
        </p>
      )}

      <div className="mt-3 flex">
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              addField();
            }
          }}
          placeholder="Add a field, e.g. Sleeve (in)"
          maxLength={40}
          className="flex-1 max-w-xs border border-blush-deep bg-parchment px-3 py-2.5 text-sm focus:border-gold focus:outline-none"
        />
        <button
          type="button"
          onClick={addField}
          className="border border-l-0 border-blush-deep px-4 text-xs tracking-[0.15em] uppercase text-ink-soft hover:text-gold"
        >
          Add
        </button>
      </div>
      <p className="mt-2 text-xs text-ink-soft">
        Customers see these measurement fields on the product page. Remove all
        to disable Made-to-Measure for this product.
      </p>
    </div>
  );
}
