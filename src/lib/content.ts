// Build-time content registry.
//
// Two discovery mechanisms are used here, deliberately:
//
// 1. `import.meta.glob` for anything under src/assets/gallery/.
// 2. A generated JSON manifest (`animeAssets.generated.json`) for anything
//    under /public/anime/ — built by scripts/generate-anime-manifest.mjs,
//    wired into vite.config.ts.
// 3. A generated optimized-image manifest (`optAssets.generated.json`) —
//    built by scripts/optimize-images.mjs. It maps each original asset to
//    its enhanced WebP (and AVIF where generated) derivatives under
//    /public/opt. When an entry is missing, pages fall back to the
//    original file, so the app never breaks on a missing derivative.

import animeManifest from "../data/animeAssets.generated.json";
import optManifest from "../data/optAssets.generated.json";
import { ANIME } from "../data/anime";

type AnimeAssetEntry = {
  folder: string;
  cover: string | null;
  poster: string | null;
  gallery: string[];
};

export type ImageAsset = {
  src: string;
  srcSet?: string;
  width?: number;
  height?: number;
  avifSrc?: string;
  avifSrcSet?: string;
};

type OptGalleryEntry = ImageAsset & { original: string };

type OptAnimeEntry = {
  poster: ImageAsset | null;
  cover: ImageAsset | null;
  gallery: OptGalleryEntry[];
};

type OptManifest = {
  anime: Record<string, OptAnimeEntry>;
  hero: (ImageAsset & { avifSrcSet?: string }) | null;
};

const MANIFEST = animeManifest as Record<string, AnimeAssetEntry>;
const OPT = optManifest as unknown as OptManifest;

export const HERO_IMAGE: ImageAsset = OPT.hero ?? { src: "/hero/beach.gif" };

export function getAnimePoster(slug: string): string | undefined {
  return MANIFEST[slug]?.poster ?? undefined;
}

export function getAnimeCover(slug: string): string | undefined {
  return MANIFEST[slug]?.cover ?? undefined;
}

export function getAnimeGallery(slug: string): string[] {
  return MANIFEST[slug]?.gallery ?? [];
}

/** Optimized poster + srcset for an anime, with a safe original fallback. */
export function getPosterAsset(slug: string): ImageAsset | undefined {
  const opt = OPT.anime[slug]?.poster;
  if (opt) return opt;
  const original = getAnimePoster(slug);
  return original ? { src: original } : undefined;
}

/** Optimized cover/background + srcset (and AVIF where available). */
export function getCoverAsset(slug: string): ImageAsset | undefined {
  const opt = OPT.anime[slug]?.cover;
  if (opt) return opt;
  const original = getAnimeCover(slug);
  return original ? { src: original } : undefined;
}

/** Optimized gallery images, in the same order as the original manifest. */
export function getGalleryAssets(slug: string): ImageAsset[] {
  const opt = OPT.anime[slug]?.gallery ?? [];
  if (opt.length > 0) return opt;
  return getAnimeGallery(slug).map((src) => ({ src }));
}

// Flat lookup: original gallery URL → optimized asset (used by Gallery).
const OPT_GALLERY_BY_ORIGINAL = new Map<string, ImageAsset>();
for (const entry of Object.values(OPT.anime)) {
  for (const item of entry.gallery) {
    OPT_GALLERY_BY_ORIGINAL.set(item.original, item);
  }
}

// ---------------------------------------------------------------------------
// Gallery — src/assets/gallery/<category>/* plus every real anime gallery
// image from /public/anime/*/gallery/ (not duplicated on disk, merged here)
// ---------------------------------------------------------------------------

export type GalleryCategory = "Summer" | "Anime" | "Music" | "Screenshots" | "Wallpapers";

const CATEGORY_BY_FOLDER: Record<string, GalleryCategory> = {
  summer: "Summer",
  music: "Music",
  screenshots: "Screenshots",
  wallpapers: "Wallpapers",
};

export type GalleryItem = {
  id: string;
  category: GalleryCategory;
  src: string;
  alt: string;
  asset?: ImageAsset;
  /** set only for images sourced from an anime's own gallery — lets the
   *  Gallery page link back to where the image actually belongs */
  sourceSlug?: string;
  sourceTitle?: string;
};

const galleryFiles = import.meta.glob("/src/assets/gallery/**/*.{png,jpg,jpeg,webp,gif}", {
  eager: true,
  import: "default",
}) as Record<string, string>;

const folderItems: GalleryItem[] = Object.entries(galleryFiles)
  .map(([path, src]) => {
    const match = path.match(/\/gallery\/([^/]+)\/([^/]+)$/);
    if (!match) return null;
    const [, folder, filename] = match;
    const category = CATEGORY_BY_FOLDER[folder.toLowerCase()];
    if (!category) return null;
    const alt = filename.replace(/\.[^.]+$/, "").replace(/[-_]/g, " ");
    return { id: path, category, src, alt };
  })
  .filter((item): item is GalleryItem => item !== null);

const animeGalleryItems: GalleryItem[] = Object.entries(MANIFEST).flatMap(([slug, entry]) => {
  const title = ANIME.find((a) => a.slug === slug)?.title ?? entry.folder;
  return entry.gallery.map((src, i) => ({
    id: `anime-${slug}-${i}`,
    category: "Anime" as GalleryCategory,
    src,
    alt: `${title} — gallery image`,
    asset: OPT_GALLERY_BY_ORIGINAL.get(src),
    sourceSlug: slug,
    sourceTitle: title,
  }));
});

export const GALLERY_ITEMS: GalleryItem[] = [...folderItems, ...animeGalleryItems].sort((a, b) =>
  a.id.localeCompare(b.id)
);

// Only categories that actually contain a real file — never an empty
// filter button waiting for content that doesn't exist yet.
export const GALLERY_CATEGORIES: GalleryCategory[] = (
  ["Summer", "Anime", "Music", "Screenshots", "Wallpapers"] as GalleryCategory[]
).filter((cat) => GALLERY_ITEMS.some((item) => item.category === cat));
