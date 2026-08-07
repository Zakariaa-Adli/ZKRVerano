import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ANIME } from "../data/anime";
import { TRACKS } from "../data/music";
import { GALLERY_ITEMS } from "../lib/content";
import { getAnimePoster } from "../lib/content";

const ENTRIES = [
  {
    n: "01",
    to: "/anime",
    label: "ANIME",
    title: "The stories I entered",
    meta: `${ANIME.length} titles`,
    accent: "var(--violet)",
  },
  {
    n: "02",
    to: "/music",
    label: "MUSIC",
    title: "On repeat",
    meta: `${TRACKS.length} tracks`,
    accent: "var(--gold)",
  },
  {
    n: "03",
    to: "/gallery",
    label: "GALLERY",
    title: "Visual archive",
    meta: GALLERY_ITEMS.length > 0 ? `${GALLERY_ITEMS.length} images` : "growing",
    accent: "var(--ocean)",
  },
  {
    n: "04",
    to: "/favorites",
    label: "FAVORITES",
    title: "My picks",
    meta: "curated",
    accent: "var(--coral)",
  },
];

/**
 * A magazine table-of-contents, not a card grid: huge index numbers, a
 * single hairline per row, and the row's real accent color washing in
 * from the left on hover — no boxes, no borders, no glass. The signature
 * interaction here is content, not chrome: hovering a row reveals a real
 * thumbnail sliding in from the edge.
 */
export default function ArchiveIndex() {
  const [active, setActive] = useState<number | null>(null);
  const firstPoster = getAnimePoster(ANIME[0]?.slug ?? "");

  return (
    <section className="relative px-6 md:px-12 py-24 md:py-36">
      <span className="font-mono text-[10px] tracking-[0.3em] text-[var(--foam-faint)] block mb-10">
        THE ARCHIVE
      </span>

      <ul role="list" className="border-t border-[var(--foam)]/10">
        {ENTRIES.map((entry, i) => {
          const isActive = active === i;
          return (
            <li key={entry.n} className="relative border-b border-[var(--foam)]/10 overflow-hidden">
              {/* accent wash — slides in from the left, the row's only "chrome" */}
              <motion.div
                className="absolute inset-y-0 left-0 w-full -z-10"
                initial={false}
                animate={{ x: isActive ? "0%" : "-100%" }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                style={{ background: `linear-gradient(90deg, ${entry.accent}22 0%, transparent 75%)` }}
                aria-hidden="true"
              />
              <Link
                to={entry.to}
                className="flex items-center gap-6 md:gap-12 py-8 md:py-10"
                onMouseEnter={() => setActive(i)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(i)}
                onBlur={() => setActive(null)}
              >
                <span
                  className="font-mono text-[11px] md:text-xs tracking-[0.2em] shrink-0 transition-colors duration-300"
                  style={{ color: isActive ? entry.accent : "var(--foam-faint)" }}
                >
                  {entry.n}
                </span>

                <span className="flex-1 min-w-0">
                  <span className="block font-mono text-[9px] tracking-[0.25em] text-[var(--foam-faint)] mb-1">
                    {entry.label}
                  </span>
                  <motion.span
                    className="block font-display italic text-[9vw] md:text-[3.4vw] leading-[0.95] text-[var(--foam)] truncate"
                    animate={{ x: isActive ? 16 : 0 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {entry.title}
                  </motion.span>
                </span>

                <span className="hidden md:block font-mono text-[10px] tracking-[0.15em] text-[var(--foam-dim)] shrink-0">
                  {entry.meta}
                </span>

                {/* the one real "reveal" moment — a thumbnail sliding in,
                    only for the entry that has one */}
                {i === 0 && firstPoster && (
                  <motion.div
                    className="hidden md:block w-14 h-20 shrink-0 overflow-hidden rounded-sm"
                    initial={false}
                    animate={{ opacity: isActive ? 1 : 0, x: isActive ? 0 : 20 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <img src={firstPoster} alt="" className="w-full h-full object-cover" />
                  </motion.div>
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
