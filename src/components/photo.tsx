"use client";

import Image, { type ImageLoader, type ImageProps } from "next/image";
import { PHOTOS, PHOTO_WIDTHS } from "@/lib/energ-plus/photo-manifest";

const BASE = "/images/energ-plus/lifestyle/";

function photoName(src: ImageProps["src"]): string | null {
  if (typeof src !== "string" || !src.startsWith(BASE)) return null;
  const name = src.slice(BASE.length).replace(/\.webp$/, "");
  return name in PHOTOS ? name : null;
}

/** Picks the smallest pre-built width that covers the request (see scripts/lifestyle-variants.sh). */
const staticLoader: ImageLoader = ({ src, width }) => {
  const name = src.slice(BASE.length).replace(/\.webp$/, "");
  const w = PHOTO_WIDTHS.find((x) => x >= width) ?? PHOTO_WIDTHS[PHOTO_WIDTHS.length - 1];
  return `${BASE}w${w}/${name}.webp`;
};

/**
 * next/image for the site. enerG+ lifestyle photos come from pre-built static widths on the CDN
 * (sharp, never resized on demand, so no cold start after a deploy) with a blurred preview while
 * they load. Every other image goes through the normal optimizer.
 */
export default function Photo(props: ImageProps) {
  const name = photoName(props.src);
  if (!name) return <Image {...props} />;
  const { placeholder, ...rest } = props;
  return <Image {...rest} loader={staticLoader} placeholder={placeholder ?? (PHOTOS[name].blur as `data:image/${string}`)} />;
}
