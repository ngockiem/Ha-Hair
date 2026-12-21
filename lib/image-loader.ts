import type { ImageLoaderProps } from "next/image";

export default function githubPagesImageLoader({
  src,
  width,
  quality,
}: ImageLoaderProps): string {
  // Keep local/static paths clean for GitHub Pages static export while satisfying Next.js loader checks.
  void width;
  void quality;
  return src;
}
