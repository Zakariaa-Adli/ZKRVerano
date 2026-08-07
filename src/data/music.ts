export type Track = {
  slug: string;
  /** exact filename inside /public/Music — must match disk exactly */
  file: string;
  title: string;
  /** "—" when the filename doesn't state an artist; never guessed */
  artist: string;
  /** only set for artists explicitly named in the brief; otherwise omitted */
  genre?: string;
  /** personal note on this track, in his own words — undefined until
   *  Zakaria actually writes one; never generated on his behalf */
  notes?: string;
};

// Every file below is named directly in the project brief as living in
// /public/Music. Title/artist are read off the filename itself — nothing
// here is inferred or guessed. Genre is only set for the five artists the
// brief explicitly ties to ZKR's taste (KAROL G, Bad Bunny, PNL, Morphine,
// Mobydick); every other track intentionally has no genre tag.
export const TRACKS: Track[] = [
  { slug: "barbade", file: "Barbade.mp3", title: "Barbade", artist: "—" },
  {
    slug: "bayen-habeit",
    file: "Bayen Habeit (Inspired by Amr Diab) - Amr Diab.m4a",
    title: "Bayen Habeit (Inspired by Amr Diab)",
    artist: "Amr Diab",
  },
  { slug: "bebe", file: "Bebe.m4a", title: "Bebe", artist: "—" },
  { slug: "bella", file: "Bella.m4a", title: "Bella", artist: "—" },
  { slug: "besoin-damour", file: "Besoin d'amour.m4a", title: "Besoin d'amour", artist: "—" },
  { slug: "binga", file: "Binga.m4a", title: "Binga", artist: "—" },
  {
    slug: "bouh",
    file: "Bouh !, Mobydick.mp3",
    title: "Bouh !",
    artist: "Mobydick",
    genre: "MOROCCAN RAP",
  },
  { slug: "despues-de-la-playa", file: "Después de la Playa.mp3", title: "Después de la Playa", artist: "—" },
  { slug: "el-apagon", file: "El Apagón.mp3", title: "El Apagón", artist: "—" },
  {
    slug: "hips-dont-lie",
    file: "Hips Don't Lie (feat. Wyclef Jean) - Shakira.m4a",
    title: "Hips Don't Lie (feat. Wyclef Jean)",
    artist: "Shakira",
  },
  { slug: "hot", file: "Hot.m4a", title: "Hot", artist: "—" },
  {
    slug: "la-selha",
    file: "La Selha (with Tagne, Koba LaD).m4a",
    title: "La Selha (with Tagne, Koba LaD)",
    artist: "—",
  },
  {
    slug: "leavemealone-remix",
    file: "leavemealone (Anton Khabbaz Remix)(1).m4a",
    title: "leavemealone (Anton Khabbaz Remix)",
    artist: "—",
  },
  {
    slug: "mientras-me-curo-del-cora",
    file: "Mientras Me Curo Del Cora KAROL G.m4a",
    title: "Mientras Me Curo Del Cora",
    artist: "KAROL G",
    genre: "LATIN",
  },
  { slug: "provenza", file: "PROVENZA.mp3", title: "PROVENZA", artist: "—" },
  { slug: "qusad-einy", file: "Qusad Einy.m4a", title: "Qusad Einy", artist: "—" },
  {
    slug: "slowly",
    file: "Slowly (feat. Louis Vi) Chris Luno.m4a",
    title: "Slowly (feat. Louis Vi)",
    artist: "Chris Luno",
  },
  { slug: "speed-demon", file: "SPEED DEMON - Justin Bieber.m4a", title: "SPEED DEMON", artist: "Justin Bieber" },
  { slug: "spre-mare", file: "Spre Mare.m4a", title: "Spre Mare", artist: "—" },
  { slug: "sun-is-up", file: "Sun is up.m4a", title: "Sun is up", artist: "—" },
  { slug: "teadar-tetkalem", file: "Teadar Tetkalem.m4a", title: "Teadar Tetkalem", artist: "—" },
];

export const MUSIC_DIR = "/Music/";

export function getTrackBySlug(slug: string) {
  return TRACKS.find((t) => t.slug === slug);
}

// Honest, derived relationships — same as getRelatedAnime in
// src/data/anime.ts: never a recommendation engine, never invented
// taste. A track is only "related" here if it genuinely shares a real
// genre tag or a real named artist with another track already in the
// archive — most tracks won't have any matches, since only two currently
// carry a genre tag. That's expected, not a bug.
export function getRelatedTracks(slug: string, max = 3): Track[] {
  const track = getTrackBySlug(slug);
  if (!track) return [];
  return TRACKS.filter((t) => {
    if (t.slug === slug) return false;
    if (track.genre && t.genre === track.genre) return true;
    if (track.artist !== "—" && t.artist === track.artist) return true;
    return false;
  }).slice(0, max);
}
