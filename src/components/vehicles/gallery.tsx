"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/format";
import type { ImageAsset } from "@/types";
import { PhotoCredit } from "@/components/ui/photo-credit";

export function Gallery({ images }: { images: ImageAsset[] }) {
  const [index, setIndex] = useState(0);
  const current = images[index];
  return (
    <figure>
      <div className="aspect-[8/5] overflow-hidden rounded-card border border-border bg-bg">
        <Image
          src={current.src}
          alt={current.alt}
          width={current.width}
          height={current.height}
          sizes="(min-width: 1024px) 700px, 100vw"
          preload={index === 0}
          loading="eager"
          className="size-full object-cover"
        />
      </div>
      {images.length > 1 && (
        <ul className="mt-3 flex gap-3" aria-label="Choose an image">
          {images.map((img, i) => (
            <li key={img.src}>
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-pressed={i === index}
                aria-label={`Show image ${i + 1} of ${images.length}: ${img.alt}`}
                className={cn(
                  "block h-16 w-24 overflow-hidden rounded-xl border-2 bg-surface transition-colors duration-200 sm:h-20 sm:w-32",
                  i === index ? "border-primary" : "border-border hover:border-ink-muted",
                )}
              >
                <Image src={img.src} alt="" width={img.width} height={img.height} sizes="128px" className="size-full object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}
      <figcaption className="mt-2 text-sm text-ink-muted">
        <PhotoCredit image={current} />. Photos show the model; the colour you get may differ.
      </figcaption>
    </figure>
  );
}
