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
