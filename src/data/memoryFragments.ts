import { ANIME } from "./anime";
import { TRACKS } from "./music";

const FEATURED_ANIME = ANIME.find((a) => a.slug === "berserk-1997") ?? ANIME[0];
const FEATURED_TRACK = TRACKS[0];
// Drop the "(1997)" disambiguator for the sentence — a spoken line
// wouldn't say the year, and the real title still links to the right
// entry via slug regardless.
const FEATURED_ANIME_TITLE = FEATURED_ANIME.title.replace(/\s*\(\d{4}\)\s*$/, "");

export type Tier = "micro" | "small" | "medium" | "large" | "huge";

export type Fragment = {
  id: string;
  text: string;
  tier: Tier;
  font: "display" | "mono";
  italic?: boolean;
  color: string;
  rotate: number;
  /** desktop-only absolute placement, in % of the pinned viewport */
  top: number;
  left: number;
  align?: "left" | "right";
  /** the scroll-progress window (0–1 of the whole sequence) this fragment settles within */
  range: [number, number];
  /** where it drifts in from before settling */
  fromX: number;
  fromY: number;
  fromRotate: number;
  /** if unset, the fragment fades back to a low resting opacity once a later movement arrives */
  holdUntilEnd?: boolean;
  portal?: {
    to: string;
    kind: "anime" | "music" | "gallery" | "favorites" | "about";
    /** required for kind "music" — plays the real featured track */
    slug?: string;
  };
  sublabel?: string;
};

// Three movements, one continuous sentence. Nothing here is a fabricated
// stat or a placeholder — the anime and track are the real featured
// entries used elsewhere in the archive.
export const FRAGMENTS: Fragment[] = [
  {
    id: "f1",
    text: "Not everything",
    tier: "small",
    font: "mono",
    color: "var(--foam-dim)",
    rotate: 0,
    top: 12,
    left: 6,
    range: [0, 0.12],
    fromX: -6,
    fromY: 10,
    fromRotate: -2,
  },
  {
    id: "f2",
    text: "survives",
    tier: "large",
    font: "display",
    italic: true,
    color: "var(--foam)",
    rotate: -1,
    top: 19,
    left: 29,
    range: [0.03, 0.16],
    fromX: 4,
    fromY: 14,
    fromRotate: 4,
  },
  {
    id: "f3",
    text: "a year.",
    tier: "small",
    font: "mono",
    color: "var(--foam-faint)",
    rotate: 0,
    top: 13,
    left: 68,
    align: "right",
    range: [0.06, 0.18],
    fromX: 8,
    fromY: -8,
    fromRotate: 2,
  },
  {
    id: "f4",
    text: "Some of it does.",
    tier: "medium",
    font: "display",
    italic: true,
    color: "var(--foam)",
    rotate: -2,
    top: 33,
    left: 9,
    range: [0.14, 0.28],
    fromX: -10,
    fromY: 16,
    fromRotate: -5,
  },
  {
    id: "f5",
    text: "I rewatched",
    tier: "small",
    font: "mono",
    color: "var(--foam-dim)",
    rotate: 0,
    top: 45,
    left: 7,
    range: [0.22, 0.34],
    fromX: -6,
    fromY: 10,
    fromRotate: 0,
  },
  {
    id: "f6",
    text: FEATURED_ANIME_TITLE.toUpperCase(),
    tier: "huge",
    font: "display",
    italic: true,
    color: "var(--violet)",
    rotate: -4,
    top: 39,
    left: 29,
    range: [0.26, 0.46],
    fromX: 14,
    fromY: 26,
    fromRotate: 10,
    holdUntilEnd: true,
    portal: { to: `/anime/${FEATURED_ANIME.slug}`, kind: "anime" },
    sublabel: "before anything else",
  },
  {
    id: "f7",
    text: "and then",
    tier: "small",
    font: "mono",
    color: "var(--foam-dim)",
    rotate: 0,
    top: 66,
    left: 33,
    range: [0.42, 0.53],
    fromX: -8,
    fromY: 12,
    fromRotate: -3,
  },
  {
    id: "f8",
    text: FEATURED_TRACK.title,
    tier: "huge",
    font: "display",
    italic: true,
    color: "var(--gold)",
    rotate: 3,
    top: 55,
    left: 55,
    range: [0.46, 0.64],
    fromX: -16,
    fromY: 24,
    fromRotate: -9,
    holdUntilEnd: true,
    portal: { to: "/music", kind: "music", slug: FEATURED_TRACK.slug },
    sublabel: "on repeat until it wore out",
  },
  {
    id: "f9",
    text: "a photograph",
    tier: "medium",
    font: "display",
    italic: true,
    color: "var(--ocean)",
    rotate: -2,
    top: 83,
    left: 9,
    range: [0.66, 0.8],
    fromX: -10,
    fromY: 18,
    fromRotate: -4,
    holdUntilEnd: true,
    portal: { to: "/gallery", kind: "gallery" },
    sublabel: "stayed open for weeks",
  },
  {
    id: "f10",
    text: "and the ones I'd choose again",
    tier: "medium",
    font: "display",
    italic: true,
    color: "var(--coral)",
    rotate: 1,
    top: 90,
    left: 34,
    range: [0.78, 0.94],
    fromX: 12,
    fromY: 20,
    fromRotate: 6,
    holdUntilEnd: true,
    portal: { to: "/favorites", kind: "favorites" },
  },
  {
    id: "f11",
    text: "the long version, if you want it →",
    tier: "micro",
    font: "mono",
    color: "var(--foam-faint)",
    rotate: 0,
    top: 6,
    left: 78,
    align: "right",
    range: [0.88, 1],
    fromX: 10,
    fromY: -6,
    fromRotate: 0,
    holdUntilEnd: true,
    portal: { to: "/about", kind: "about" },
  },
];
