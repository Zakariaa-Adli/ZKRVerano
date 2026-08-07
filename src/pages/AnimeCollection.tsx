import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ANIME } from "../data/anime";
import { getAnimePoster } from "../lib/content";
import { useReducedMotion } from "../hooks/useReducedMotion";
import Marquee from "../components/Marquee";
import { usePageMeta } from "../hooks/usePageMeta";

const MARKS = ["#22d3ee", "#a855f7", "#ffb454", "#ff6b35", "#2a1a38"];

/**
 * A field journal, not a poster wall: each entry is a full-width row
 * that alternates which side the image sits on, with the poster bleeding
 * toward the page edge rather than sitting inside a bounded card. Rhythm
 * comes from that alternation and from massive index numbers, not from a
 * repeated grid unit.
 */
export default function AnimeCollection() {
  usePageMeta("Anime — ZKR VERANO", "An editorial archive of the anime Zakaria has actually watched.");
  const reduced = useReducedMotion();
  const genres = Array.from(new Set(ANIME.flatMap((a) => a.genre.split("/").map((g) => g.trim()))));

  return (
    <section className="relative pt-40 pb-32 bg-[var(--ink)] min-h-[80svh]">
      <div className="px-6 md:px-12 mb-10">
        <span className="font-mono text-[10px] tracking-[0.3em] text-[var(--violet)]">02 — ARCHIVE</span>
        <h1 className="font-display italic text-[15vw] md:text-[6vw] leading-[0.88] text-[var(--foam)] mt-3">
          The stories
          <br />I entered
        </h1>
      </div>

      <div className="border-y border-[var(--foam)]/10 mb-8 py-3">
        <Marquee duration={22}>
          {genres.map((g, i) => (
            <span key={i} className="flex items-center shrink-0">
              <span className="font-mono text-[10px] tracking-[0.2em] text-[var(--violet)] px-5">{g.toUpperCase()}</span>
              <span className="text-[var(--foam)]/15" aria-hidden="true">·</span>
            </span>
          ))}
        </Marquee>
      </div>

      <div>
        {ANIME.map((entry, i) => {
          const poster = getAnimePoster(entry.slug);
          const mark = MARKS[i % MARKS.length];
          const imageOnRight = i % 2 === 0;

          return (
            <motion.div
              key={entry.slug}
              initial={reduced ? undefined : { opacity: 0, y: 24 }}
              whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="border-t border-[var(--foam)]/10 last:border-b"
            >
              <Link
                to={`/anime/${entry.slug}`}
                className={`group flex flex-col md:flex-row items-center gap-6 md:gap-10 px-6 md:px-12 py-10 md:py-14 ${
                  imageOnRight ? "" : "md:flex-row-reverse"
                }`}
              >
                {/* image — bleeds toward the page edge, no card border */}
                <div className={`w-full md:w-[30%] shrink-0 ${imageOnRight ? "md:pr-6" : "md:pl-6"}`}>
                  <div className="aspect-[3/4] w-full max-w-[220px] mx-auto md:mx-0 overflow-hidden">
                    {poster ? (
                      <img
                        src={poster}
                        alt=""
                        loading="lazy"
                        className="img-reveal w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                      />
                    ) : (
                      <div className="w-full h-full flex items-end p-4" style={{ background: mark + "14" }}>
                        <span className="w-[3px] h-10" style={{ background: mark }} aria-hidden="true" />
                      </div>
                    )}
                  </div>
                </div>

                {/* text */}
                <div className={`flex-1 min-w-0 ${imageOnRight ? "" : "md:text-right"}`}>
                  <span className="font-mono text-[10px] text-[var(--foam-faint)] block mb-2">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h2 className="underline-draw font-display italic text-[9vw] md:text-[3.4vw] leading-[0.95] text-[var(--foam)] group-hover:text-[var(--violet)] transition-colors duration-500 truncate">
                    {entry.title}
                  </h2>
                  <div
                    className={`flex flex-wrap gap-x-6 gap-y-1 mt-4 font-mono text-[10px] tracking-[0.15em] text-[var(--foam-dim)] ${
                      imageOnRight ? "" : "md:justify-end"
                    }`}
                  >
                    <span>{entry.genre}</span>
                    {entry.year && <span>{entry.year}</span>}
                    <span style={{ color: entry.status === "WATCHED" ? "var(--gold)" : "var(--coral)" }}>
                      {entry.status}
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
