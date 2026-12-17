import type { ImageLoaderProps } from "next/image";

/**
 * Serves Google Drive lh3 images directly from Google's CDN resized as WebP,
 * bypassing Next.js /_next/image server-side re-encoding overhead.
 */
export function driveAwareImageLoader({
  src,
  width,
  quality,
}: ImageLoaderProps): string {
  if (src.startsWith("https://lh3.googleusercontent.com/d/")) {
    const base = src.split("=")[0];
    return `${base}=w${width}-rw`;
  }
  return `/_next/image?url=${encodeURIComponent(src)}&w=${width}&q=${
    quality || 75
  }`;
}
