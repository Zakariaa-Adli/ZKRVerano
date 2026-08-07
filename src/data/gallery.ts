export type GalleryCategory =
  | "Anime Posters"
  | "Wallpapers"
  | "Screenshots"
  | "Music Covers"
  | "Summer Photos";

export const CATEGORIES: GalleryCategory[] = [
  "Anime Posters",
  "Wallpapers",
  "Screenshots",
  "Music Covers",
  "Summer Photos",
];

export type GalleryItem = {
  id: string;
  category: GalleryCategory;
  src: string;
  alt: string;
};

// No gallery images exist in the project yet — /logo/zkr.jpg is the ZKR
// identity mark (used in Nav/About), not a gallery photo, so it isn't
// duplicated in here. Add real entries to this array as images land under
// /public/gallery/<category>/... — nothing here is invented or stocked in
// as a placeholder.
export const GALLERY_ITEMS: GalleryItem[] = [];
