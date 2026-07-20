"use client";

import Image from "next/image";
import { useRef, useState } from "react";

/**
 * Multi-image field: uploads files to S3 via presigned URLs (when configured)
 * and/or accepts pasted image URLs. Emits the list through a hidden textarea
 * (one URL per line) read by the server action.
 */
export function ImageUploader({
  name,
  initial,
}: {
  name: string;
  initial: string[];
}) {
  const [urls, setUrls] = useState<string[]>(initial);
  const [manual, setManual] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  async function uploadFiles(files: FileList | null) {
    if (!files?.length) return;
    setBusy(true);
    setError("");
    try {
      for (const file of Array.from(files)) {
        const res = await fetch("/api/admin/upload", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ filename: file.name, contentType: file.type }),
        });
        const data = (await res.json()) as {
          uploadUrl?: string;
          publicUrl?: string;
          error?: string;
        };
        if (!res.ok || !data.uploadUrl || !data.publicUrl) {
          throw new Error(data.error ?? "Upload failed");
        }
        const put = await fetch(data.uploadUrl, {
          method: "PUT",
          headers: { "Content-Type": file.type },
          body: file,
        });
        if (!put.ok) throw new Error("S3 upload failed — check bucket CORS settings.");
        setUrls((prev) => [...prev, data.publicUrl!]);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setBusy(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  function addManual() {
    const url = manual.trim();
    if (!url) return;
    setUrls((prev) => [...prev, url]);
    setManual("");
  }

  return (
    <div>
      <textarea name={name} value={urls.join("\n")} readOnly hidden />

      {urls.length > 0 && (
        <div className="grid grid-cols-4 sm:grid-cols-6 gap-3 mb-4">
          {urls.map((url, i) => (
            <div key={url + i} className="relative aspect-[3/4] bg-blush border border-blush-deep/60 group">
              <Image src={url} alt="" fill sizes="120px" className="object-cover" unoptimized />
              <button
                type="button"
                onClick={() => setUrls(urls.filter((_, j) => j !== i))}
                className="absolute top-1 right-1 w-5 h-5 bg-ink/80 text-cream text-xs leading-5 opacity-0 group-hover:opacity-100 transition-opacity"
                aria-label="Remove image"
              >
                ×
              </button>
              {i === 0 && (
                <span className="absolute bottom-0 inset-x-0 bg-gold/90 text-cream text-[9px] tracking-[0.15em] uppercase text-center py-0.5">
                  Cover
                </span>
              )}
            </div>
          ))}
        </div>
      )}

      <div className="flex flex-wrap gap-3">
        <label className="cursor-pointer border border-blush-deep bg-parchment px-4 py-2.5 text-xs tracking-[0.15em] uppercase text-ink-soft hover:border-gold hover:text-gold transition-colors">
          {busy ? "Uploading…" : "Upload Images"}
          <input
            ref={fileRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/avif"
            multiple
            hidden
            disabled={busy}
            onChange={(e) => uploadFiles(e.target.files)}
          />
        </label>
        <div className="flex flex-1 min-w-[220px]">
          <input
            type="text"
            value={manual}
            onChange={(e) => setManual(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                addManual();
              }
            }}
            placeholder="…or paste an image URL"
            className="flex-1 border border-blush-deep bg-parchment px-3 py-2.5 text-sm focus:border-gold focus:outline-none"
          />
          <button
            type="button"
            onClick={addManual}
            className="border border-l-0 border-blush-deep px-4 text-xs tracking-[0.15em] uppercase text-ink-soft hover:text-gold"
          >
            Add
          </button>
        </div>
      </div>
      {error && <p className="mt-2 text-sm text-danger">{error}</p>}
      <p className="mt-2 text-xs text-ink-soft">
        First image is the cover. Files upload to cloud storage (R2/S3) when
        credentials are configured.
      </p>
    </div>
  );
}
