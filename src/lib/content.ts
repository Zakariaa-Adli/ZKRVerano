// Build-time content registry.
//
// Two different discovery mechanisms are used here, deliberately:
//
// 1. `import.meta.glob` for anything under src/assets/gallery/ — Vite can
//    statically walk its own module graph, so files there are picked up
//    automatically. (Every glob pattern below is a literal string — Vite
//    parses these calls statically and rejects template/dynamic patterns.)
//
// 2. A generated JSON manifest (`animeAssets.generated.json`) for anything
//    under /public/anime/ — Vite's glob only sees src/, never /public, so
//    a plain Node fs scan (scripts/generate-anime-manifest.mjs, wired into
//    vite.config.ts) produces this file at build/dev time instead. See
//    that script for how folders are discovered and slugged.

import animeManifest from "../data/animeAssets.generated.json";
import { ANIME } from "../data/anime";

type AnimeAssetEntry = {
  folder: string;
  cover: string | null;
  poster: string | null;
  gallery: string[];
};

const MANIFEST = animeManifest as Record<string, AnimeAssetEntry>;

export function getAnimePoster(slug: string): string | undefined {
  return MANIFEST[slug]?.poster ?? undefined;
}

export function getAnimeCover(slug: string): string | undefined {
  return MANIFEST[slug]?.cover ?? undefined;
}

export function getAnimeGallery(slug: string): string[] {
  return MANIFEST[slug]?.gallery ?? [];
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
