"use client";

/*
 * next/image loader (images.loaderFile in next.config.ts).
 *
 * Licensed photos are resized by the CDNs that host them, and the browser
 * fetches them directly:
 * - Pexels resizes to any width through its `w` query parameter.
 * - Wikimedia serves thumbnails only at fixed widths, and rate-limits servers
 *   that fetch many at once, so photos can't go through our own optimiser.
 * Anything else (local files) goes to the built-in optimiser as usual, where
 * images.remotePatterns still applies.
 */

const PEXELS = "https://images.pexels.com/photos/";
const COMMONS_THUMB = "https://upload.wikimedia.org/wikipedia/commons/thumb/";
/** Widths Wikimedia generates thumbnails at. */
const COMMONS_STEPS = [250, 330, 500, 960, 1280, 1920];

type LoaderProps = { src: string; width: number; quality?: number };

export default function imageLoader({ src, width, quality }: LoaderProps): string {
  if (src.startsWith(PEXELS)) {
    const url = new URL(src);
    url.searchParams.set("auto", "compress");
    url.searchParams.set("cs", "tinysrgb");
    url.searchParams.set("w", String(width));
    return url.toString();
  }

  if (src.startsWith(COMMONS_THUMB)) {
    // .../thumb/a/ab/File.jpg/1280px-File.jpg; the width in src is the largest we may ask for.
    const match = src.match(/^(.*)\/(\d+)px-([^/]+)$/);
    if (match) {
      const [, dir, max, file] = match;
      const largest = Number(max);
      const step = COMMONS_STEPS.find((s) => s >= width && s <= largest) ?? largest;
      return `${dir}/${step}px-${file}`;
    }
  }

  return `/_next/image?url=${encodeURIComponent(src)}&w=${width}&q=${quality ?? 75}`;
}
