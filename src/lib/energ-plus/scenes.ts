import type { EnergSceneId } from "@/lib/energ-plus/copy/types";

const L = "/images/energ-plus/lifestyle";

/**
 * Wide landscape photographs (3:2) for full-bleed parallax bands. Only these, never portrait
 * images, go into a band; `position` keeps the people in frame when the band crops the photo.
 */
export const ENERG_SCENES: Record<EnergSceneId, { src: string; position: string }> = {
  coastMorning: { src: `${L}/band-coast-morning-v3.webp`, position: "object-[25%_45%]" },
  sleep: { src: `${L}/band-sleep-v3.webp`, position: "object-[50%_40%]" },
  airport: { src: `${L}/band-travel-v3.webp`, position: "object-[85%_40%]" },
  kitchenDance: { src: `${L}/band-kitchen-dance-v3.webp`, position: "object-[50%_40%]" },
  greenhouse: { src: `${L}/band-greenhouse-v3.webp`, position: "object-[50%_35%]" },
  forestFriends: { src: `${L}/band-forest-friends-v3.webp`, position: "object-[50%_40%]" },
  lakeStretch: { src: `${L}/band-lake-stretch-v3.webp`, position: "object-[50%_45%]" },
  riverBike: { src: `${L}/band-river-bike-v3.webp`, position: "object-[35%_45%]" },
};

/** Portrait (2:3) lifestyle photos. These need a tall frame so the whole person and the garment stay visible. */
const PORTRAIT = new Set([
  "pants-forest-v3", "pants-nordic-walk-v3", "pants-yoga-v3", "shirt-cycling-v3", "shirt-gym-v3",
  "shirt-terrace-v3", "socks-desk-v3", "socks-detail-v3", "socks-travel-v3", "socks-kitchen-v3",
]);

export function isPortraitImage(src: string): boolean {
  const name = src.split("/").pop()?.replace(/\.\w+$/, "") ?? "";
  return PORTRAIT.has(name);
}

/**
 * Landscape version of a portrait photo, extended at the sides so the whole person and the
 * garment fit a wide frame. Falls back to the original when no wide version exists.
 */
const WIDE = new Set<string>([
  "socks-desk-v3", "socks-travel-v3", "pants-inside-v3", "socks-detail-v3",
  "shirt-cycling-v3", "pants-nordic-walk-v3", "shirt-gym-v3", "shirt-terrace-v3",
]);

export function wideVersion(src: string): string {
  const name = src.split("/").pop()?.replace(/\.\w+$/, "") ?? "";
  return WIDE.has(name) ? src.replace(/\.webp$/, "-wide.webp") : src;
}

/** object-position for a cover-cropped photo: portraits keep the head in frame. */
export function coverFocus(src: string): string {
  return isPortraitImage(src) ? "object-[50%_15%]" : "object-center";
}
