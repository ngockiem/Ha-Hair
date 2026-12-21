"use client";

import Image, { type ImageProps } from "next/image";

const WARM_ALABASTER_BLUR =
  "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTYiIGhlaWdodD0iMTIiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjE2IiBoZWlnaHQ9IjEyIiBmaWxsPSIjRjhGMUVFIi8+PC9zdmc+";

type SalonImageProps = Omit<ImageProps, "referrerPolicy"> & {
  fadeIn?: boolean;
};

export function SalonImage({
  className = "",
  // Kept for caller API compatibility; images stay visible immediately with blur placeholder
  // so SSR or slow hydration never leaves them stuck at opacity-0.
  fadeIn: _fadeIn,
  alt,
  src,
  priority,
  quality = 82,
  placeholder,
  blurDataURL,
  ...props
}: SalonImageProps) {
  void _fadeIn;
  const isSvg = typeof src === "string" && src.endsWith(".svg");
  const resolvedPlaceholder =
    placeholder ?? (isSvg || priority ? "empty" : "blur");
  const resolvedBlurDataURL =
    resolvedPlaceholder === "blur"
      ? blurDataURL ?? WARM_ALABASTER_BLUR
      : undefined;

  return (
    <Image
      {...props}
      src={src}
      alt={alt}
      priority={priority}
      quality={quality}
      placeholder={resolvedPlaceholder}
      blurDataURL={resolvedBlurDataURL}
      referrerPolicy="no-referrer"
      className={className}
    />
  );
}
