import { collectionAssetPaths, collectionSlugs, type CollectionSlug } from "@/lib/assets";

export const galleryImages = Object.fromEntries(
  collectionSlugs.map((slug) => [slug, collectionAssetPaths(slug).gallery]),
) as Record<CollectionSlug, string[]>;

export const brochurePdfs = Object.fromEntries(
  collectionSlugs.map((slug) => [slug, collectionAssetPaths(slug).brochure]),
) as Record<CollectionSlug, string>;
