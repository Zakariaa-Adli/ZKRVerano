import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ANIME } from "../data/anime";

const HUES = ["#3e78a8", "#9b8afb", "#fede70", "#ff7a59", "#173b64"];

export default function AnimeArchive() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section
      id="anime"
      aria-label="Anime archive"
      className="relative px-6 md:px-10 py-28 md:py-36 bg-[var(--ink)] overflow-hidden"
    >
      {/* atmospheric backdrop glow */}
      <div
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 80% 0%, rgba(155,138,251,0.12) 0%, rgba(155,138,251,0) 60%)",
        }}
      />

      <div className="relative flex items-end justify-between mb-16 md:mb-24 flex-wrap gap-6">
        <div>
          <span className="font-mono text-[11px] tracking-[0.25em] text-[var(--violet)]">
            ARCHIVE — 02
          </span>
          <h2 className="font-display italic text-[13vw] md:text-[5.5vw] leading-[0.9] text-[var(--foam)] mt-3">
            THE STORIES
            <br />I ENTERED
          </h2>
        </div>
        <span className="hidden md:block font-mono text-xs tracking-[0.2em] text-[var(--foam-dim)] max-w-[220px] text-right">
          A curated record — not a database.
        </span>
      </div>

      <ul role="list" className="relative border-t border-[var(--foam)]/10">
        {ANIME.map((entry, i) => {
          const isActive = active === i;
          return (
            <li key={entry.title} className="border-b border-[var(--foam)]/10">
              <button
                className="group relative w-full text-left py-7 md:py-9 flex items-center justify-between gap-4"
                onMouseEnter={() => setActive(i)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(i)}
                onBlur={() => setActive(null)}
                aria-label={`${entry.title}, ${entry.status.toLowerCase()}`}
              >
                <motion.div
                  className="absolute inset-0 -z-10 rounded-lg"
                  initial={false}
                  animate={{ opacity: isActive ? 1 : 0 }}
                  transition={{ duration: 0.4 }}
                  style={{
                    background: `linear-gradient(90deg, ${HUES[i % HUES.length]}22 0%, transparent 70%)`,
                  }}
                  aria-hidden="true"
                />
                <div className="flex items-baseline gap-4 md:gap-6 min-w-0">
                  <span className="font-mono text-[10px] text-[var(--foam-dim)]/50 shrink-0">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <motion.span
                    className="font-display text-[7vw] md:text-[3vw] leading-none text-[var(--foam)] truncate"
                    animate={{ x: isActive ? 18 : 0 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {entry.title}
                  </motion.span>
                </div>
                <div className="flex flex-col items-end gap-1 shrink-0 ml-4 font-mono text-[10px] md:text-xs tracking-[0.15em] text-[var(--foam-dim)]">
                  <span>{entry.genre}</span>
                  <span className="flex items-center gap-2">
                    {entry.year && <span>{entry.year}</span>}
                    <span
                      className={
                        entry.status === "WATCHED"
                          ? "text-[var(--gold)]"
                          : "text-[var(--coral)]"
                      }
                    >
                      {entry.status}
                    </span>
                  </span>
                </div>
              </button>

              {/* hover preview panel — editorial detail, not a poster card */}
              <AnimatePresence initial={false}>
                {isActive && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden hidden md:block"
                  >
                    <div
                      className="mb-6 rounded-xl border border-[var(--foam)]/10 px-8 py-6 backdrop-blur-sm"
                      style={{ background: `${HUES[i % HUES.length]}0d` }}
                    >
                      <p className="font-mono text-[11px] tracking-[0.15em] text-[var(--foam-dim)]">
                        {entry.genre.toUpperCase()}
                        {entry.year ? ` · ${entry.year}` : ""} ·{" "}
                        <span
                          className={
                            entry.status === "WATCHED"
                              ? "text-[var(--gold)]"
                              : "text-[var(--coral)]"
                          }
                        >
                          {entry.status}
                        </span>
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
