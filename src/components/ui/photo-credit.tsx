import type { ImageAsset } from "@/types";
import { cn } from "@/lib/format";

/**
 * "Photo by X on Pexels · Pexels Licence", with the photo page and licence
 * linked. CC BY and CC BY-SA photos need both links.
 */
export function PhotoCredit({ image, className }: { image: ImageAsset; className?: string }) {
  const link = "underline underline-offset-2 hover:text-current";
  return (
    <span className={className}>
      {image.sourceUrl ? (
        <a href={image.sourceUrl} className={link} target="_blank" rel="noopener noreferrer">
          {image.credit}
        </a>
      ) : (
        image.credit
      )}
      {" · "}
      {image.licenceUrl ? (
        <a href={image.licenceUrl} className={link} target="_blank" rel="noopener noreferrer license">
          {image.licence}
        </a>
      ) : (
        image.licence
      )}
    </span>
  );
}

/** A small credit line laid over the bottom-right corner of a banner photo. */
export function BannerCredit({ image, className }: { image: ImageAsset; className?: string }) {
  return (
    <p
      className={cn(
        "absolute right-2 bottom-1.5 max-w-[calc(100%-1rem)] truncate rounded bg-black/55 px-1.5 py-0.5 text-xs text-white/90",
        className,
      )}
    >
      <PhotoCredit image={image} />
    </p>
  );
}
