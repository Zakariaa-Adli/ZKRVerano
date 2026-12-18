import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ANIME } from "../data/anime";
import { TRACKS } from "../data/music";
import { GALLERY_ITEMS, getPosterAsset, type ImageAsset } from "../lib/content";

type Entry = {
  n: string;
  to: string;
  label: string;
  title: string;
  meta: string;
  accent: string;
  preview?: ImageAsset;
};

/**
 * The archive index — a table of rooms, not a card grid. Each row is a
 * number, a serif title, its honest count, and on hover an accent wash
 * with a real thumbnail from that room.
 */
export default function ArchiveIndex() {
  const [active, setActive] = useState<number | null>(null);

  const entries: Entry[] = [
    {
      n: "01",
      to: "/anime",
      label: "Night screening",
      title: "The stories I entered",
      meta: `${ANIME.length} titles`,
      accent: "var(--color-violet)",
      preview: getPosterAsset(ANIME[ANIME.length - 1]?.slug ?? ""),
    },
    {
      n: "02",
      to: "/music",
      label: "Sunset radio",
      title: "On repeat",
      meta: `${TRACKS.length} tracks`,
      accent: "var(--color-coral)",
    },
    {
      n: "03",
      to: "/gallery",
      label: "Contact sheet",
      title: "Visual archive",
      meta: GALLERY_ITEMS.length > 0 ? `${GALLERY_ITEMS.length} frames` : "growing",
      accent: "var(--color-amber)",
      preview: GALLERY_ITEMS[0]?.asset,
    },
    {
      n: "04",
      to: "/favorites",
      label: "Keepsake",
      title: "My picks",
      meta: "what I return to",
      accent: "var(--color-coral)",
    },
    {
      n: "05",
      to: "/about",
      label: "The letter",
      title: "Who keeps this",
      meta: "about",
      accent: "var(--color-cyan)",
    },
  ];

  return (
    <section aria-label="Archive index" className="relative bg-ink text-foam">
      <div className="shell pb-24 md:pb-32">
        <ul className="border-t border-white/12">
          {entries.map((entry, i) => {
            const isActive = active === i;
            return (
              <li key={entry.n} className="relative border-b border-white/12 overflow-hidden">
                <motion.div
                  className="absolute inset-y-0 left-0 w-full -z-0 pointer-events-none"
                  initial={false}
                  animate={{ x: isActive ? "0%" : "-100%" }}
                  transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
                  style={{ background: `linear-gradient(90deg, ${entry.accent}1f 0%, transparent 78%)` }}
                  aria-hidden="true"
                />
                <Link
                  to={entry.to}
                  className="relative flex items-center gap-5 md:gap-10 py-7 md:py-9"
                  onMouseEnter={() => setActive(i)}
                  onMouseLeave={() => setActive(null)}
                  onFocus={() => setActive(i)}
                  onBlur={() => setActive(null)}
                >
                  <span
                    className="label shrink-0 tabular transition-colors duration-300"
                    style={{ color: isActive ? entry.accent : "var(--color-muted-dark)" }}
                  >
                    {entry.n}
                  </span>

                  <span className="flex-1 min-w-0">
                    <span className="label text-muted-dark block mb-1.5">{entry.label}</span>
                    <motion.span
                      className="block display text-[8.5vw] md:text-[3.6vw] leading-[0.98] truncate"
                      animate={isActive ? { x: 12 } : { x: 0 }}
                      transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
                    >
                      {entry.title}
                    </motion.span>
                  </span>

                  <span className="hidden md:block label text-muted-dark shrink-0">{entry.meta}</span>

                  {entry.preview && (
                    <motion.span
                      className="hidden md:block w-16 h-20 shrink-0 overflow-hidden plate"
                      initial={false}
                      animate={{ opacity: isActive ? 1 : 0, x: isActive ? 0 : 16 }}
                      transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
                      aria-hidden="true"
                    >
                      <img
                        src={entry.preview.src}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover"
                      />
                    </motion.span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
