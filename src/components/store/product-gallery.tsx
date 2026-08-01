"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function ProductGallery({ images, name }: { images: string[]; name: string }) {
  const list = images.length > 0 ? images : ["/products/cream.svg"];
  const [active, setActive] = useState(0);

  return (
    <div>
      <div className="relative aspect-[3/4] bg-blush border border-blush-deep/50">
        <Image
          key={list[active]}
          src={list[active]}
          alt={`${name} — view ${active + 1}`}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover fade-in"
        />
        {list.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => setActive((active - 1 + list.length) % list.length)}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-parchment/85 border border-blush-deep/60 text-ink hover:text-gold hover:border-gold flex items-center justify-center transition-colors"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => setActive((active + 1) % list.length)}
              aria-label="Next image"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-parchment/85 border border-blush-deep/60 text-ink hover:text-gold hover:border-gold flex items-center justify-center transition-colors"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </>
        )}
      </div>
      {list.length > 1 && (
        <div className="mt-3 grid grid-cols-5 gap-3">
          {list.map((src, i) => (
            <button
              key={src + i}
              onClick={() => setActive(i)}
              className={cn(
                "relative aspect-[3/4] bg-blush border transition-colors",
                i === active
                  ? "border-gold"
                  : "border-transparent hover:border-blush-deep",
              )}
              aria-label={`View image ${i + 1}`}
            >
              <Image
                src={src}
                alt=""
                fill
                sizes="10vw"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
