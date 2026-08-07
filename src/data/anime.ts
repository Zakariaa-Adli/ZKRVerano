// ---------------------------------------------------------------------
// Notes system — a categorized personal knowledge base, one entry per
// category, per anime. Every category below is exactly what was asked
// for: Themes, Symbolism, Philosophy, Character Psychology, Life
// Lessons, Hidden Meanings, Memorable Scenes, Personal Reflections, Fun
// Facts, World-Building, Moral Conflicts, References. All undefined
// until Zakaria actually writes them — see EDITORIAL_GUIDE.md.
// ---------------------------------------------------------------------

export type NoteCategory =
  | "Themes"
  | "Symbolism"
  | "Philosophy"
  | "Character Psychology"
  | "Life Lessons"
  | "Hidden Meanings"
  | "Memorable Scenes"
  | "Personal Reflections"
  | "Fun Facts"
  | "World-Building"
  | "Moral Conflicts"
  | "References";

export type NoteSection = {
  category: NoteCategory;
  /** his own writing — plain text, paragraphs separated by blank lines */
  content: string;
};

export type AnimeEntry = {
  slug: string;
  title: string;
  /** honest status — never a fabricated watch date. All 11 titles here are
   *  the confirmed real collection; none were flagged as still-exploring
   *  this round, so all are marked WATCHED — flag any individually as
   *  "EXPLORING" if that's not accurate. */
  status: "WATCHED" | "EXPLORING";
  /** widely-documented year the series began airing; omitted where the
   *  specific adaptation is ambiguous (Fullmetal Alchemist has two) */
  year?: number;
  genre: string;

  // ---------------------------------------------------------------------
  // Editorial / personal-voice fields — every one of these is undefined
  // until Zakaria actually writes it. Nothing here is auto-generated or
  // guessed on his behalf. AnimeDetail renders his real content when any
  // exists, and one designed "coming soon" state — showing the full
  // category structure, not a blank gap — when none does. See
  // EDITORIAL_GUIDE.md for exactly how to fill these in.
  // ---------------------------------------------------------------------

  /** the personal knowledge base — any subset of the 12 categories above,
   *  in any order, any length */
  notes?: NoteSection[];
  /** characters that left an impression, name + why (no spoilers) */
  charactersOfNote?: { name: string; note: string }[];
  /** personal rating, always labeled as personal — never implied to be a
   *  critical consensus score. Any scale is fine as long as `outOf` is set. */
  rating?: { value: number; outOf: number };
};

// Slugs match the real folder names under /public/anime/ (slugified —
// see scripts/generate-anime-manifest.mjs), so asset lookups in
// src/lib/content.ts line up automatically. This is the authoritative
// 11-title list — nothing else should be added without new real assets.
export const ANIME: AnimeEntry[] = [
  { slug: "aot", title: "Attack on Titan", status: "WATCHED", year: 2013, genre: "Dark Fantasy" },
  { slug: "berserk-1997", title: "Berserk (1997)", status: "WATCHED", year: 1997, genre: "Dark Fantasy" },
  { slug: "cowboy-bebop", title: "Cowboy Bebop", status: "WATCHED", year: 1998, genre: "Sci-Fi / Neo-Noir" },
  {
    slug: "evangelion",
    title: "Neon Genesis Evangelion",
    status: "WATCHED",
    year: 1995,
    genre: "Mecha / Psychological",
  },
  { slug: "fullmetal-alchemist", title: "Fullmetal Alchemist", status: "WATCHED", genre: "Fantasy / Adventure" },
  { slug: "gto", title: "GTO", status: "WATCHED", year: 1999, genre: "Comedy / Drama" },
  { slug: "hunter-x-hunter", title: "Hunter x Hunter", status: "WATCHED", year: 2011, genre: "Adventure" },
  { slug: "jujutsu-kaisen", title: "Jujutsu Kaisen", status: "WATCHED", year: 2020, genre: "Dark Fantasy" },
  { slug: "monster", title: "Monster", status: "WATCHED", year: 2004, genre: "Psychological Thriller" },
  { slug: "one-piece", title: "One Piece", status: "WATCHED", year: 1999, genre: "Adventure" },
  { slug: "vinland-saga", title: "Vinland Saga", status: "WATCHED", year: 2019, genre: "Historical / Action" },
];

// Every category, in a fixed, deliberate reading order — used to render
// the full structure (filled or empty) consistently on every detail page.
export const NOTE_CATEGORIES: NoteCategory[] = [
  "Themes",
  "Symbolism",
  "Philosophy",
  "Character Psychology",
  "Moral Conflicts",
  "Life Lessons",
  "Hidden Meanings",
  "Memorable Scenes",
  "World-Building",
  "Fun Facts",
  "References",
  "Personal Reflections",
];

export function getAnimeBySlug(slug: string) {
  return ANIME.find((a) => a.slug === slug);
}

// Honest, derived relationships — not a recommendation engine, not
// invented opinion. Two titles are "related" here only if they share an
// exact genre tag already in the real data above.
export function getRelatedAnime(slug: string, max = 3): AnimeEntry[] {
  const entry = getAnimeBySlug(slug);
  if (!entry) return [];
  const genres = entry.genre.split("/").map((g) => g.trim());
  return ANIME.filter(
    (a) => a.slug !== slug && genres.some((g) => a.genre.includes(g))
  ).slice(0, max);
}
