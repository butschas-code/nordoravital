import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-metadata";

/** Metadata for an enerG+ or journal page, with a page-specific share image. */
export function energMetadata({
  locale,
  path,
  title,
  description,
  image,
  imageAlt,
  type,
}: {
  locale: string;
  path: string;
  title: string;
  description: string;
  /** Public image path; landscape images are 2528×1696, portrait 1696×2528 before resizing. */
  image: string;
  imageAlt: string;
  type?: "website" | "article";
}): Metadata {
  return pageMetadata({
    surface: "root",
    locale,
    path,
    title,
    description,
    type,
    image: { url: image, width: 1600, height: 1067, alt: imageAlt },
  });
}
