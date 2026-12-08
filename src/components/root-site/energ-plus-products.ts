import { IMAGE_PATHS } from "@/lib/public-images";
import type { RootProductId } from "@/lib/root-site-content";

/** Image file and intrinsic size for each featured enerG+ product. */
export const ENERG_PLUS_PRODUCT_IMAGES: Record<
  RootProductId,
  { src: string; width: number; height: number }
> = {
  "power-pants": { src: IMAGE_PATHS.energPlus.powerPants, width: 380, height: 460 },
  "power-shirt": { src: IMAGE_PATHS.energPlus.powerShirt, width: 405, height: 482 },
  "power-socks-plus": { src: IMAGE_PATHS.energPlus.powerSocksPlus, width: 370, height: 530 },
};
