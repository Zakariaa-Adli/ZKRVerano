import { motion } from "framer-motion";
import { ANIME } from "../data/anime";
import { TRACKS } from "../data/music";
import { useReducedMotion } from "../hooks/useReducedMotion";

// Only categories with real, provided data are shown. Openings, endings,
// and character favorites aren't in the brief yet, so they're intentionally
// left out rather than filled with invented picks — add them here once
// that data exists.
export default function Favorites() {
  const reduced = useReducedMotion();
  const watchedAnime = ANIME.filter((a) => a.status === "WATCHED");
  const namedArtists = TRACKS.filter((t) => t.genre);

  return (
    <section
      id="favorites"
      aria-label="Favorites"
      className="relative px-6 md:px-10 py-28 md:py-36 overflow-hidden"
      style={{ background: "linear-gradient(180deg, var(--ink-deep) 0%, var(--ink) 100%)" }}
    >
      <div
        className="absolute inset-0 pointer-events-none opacity-30"
        style={{
          background:
            "radial-gradient(ellipse 50% 40% at 90% 10%, rgba(255,122,89,0.14) 0%, rgba(255,122,89,0) 60%)",
        }}
      />

      <div className="relative mb-16">
        <span className="font-mono text-[11px] tracking-[0.25em] text-[var(--coral)]">
          ARCHIVE — 05
        </span>
        <h2 className="font-display italic text-[13vw] md:text-[5.5vw] leading-[0.9] text-[var(--foam)] mt-3">
          MY PICKS
        </h2>
      </div>

      <div className="relative grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
        <motion.div
          initial={reduced ? undefined : { opacity: 0, y: 24 }}
          whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-2xl border border-[var(--violet)]/20 p-8 md:p-10 backdrop-blur-sm"
          style={{ background: "rgba(155,138,251,0.05)" }}
        >
          <h3 className="font-mono text-xs tracking-[0.2em] text-[var(--violet)] mb-8">
            FAVORITE ANIME
          </h3>
          <ul role="list" className="space-y-4">
            {watchedAnime.map((a) => (
              <li
                key={a.title}
                className="font-display text-[6vw] md:text-[1.7vw] leading-tight text-[var(--foam)] border-b border-[var(--foam)]/10 pb-4"
              >
                {a.title}
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={reduced ? undefined : { opacity: 0, y: 24 }}
          whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-2xl border border-[var(--gold)]/20 p-8 md:p-10 backdrop-blur-sm"
          style={{ background: "rgba(254,222,112,0.05)" }}
        >
          <h3 className="font-mono text-xs tracking-[0.2em] text-[var(--gold)] mb-8">
            FAVORITE SONGS
          </h3>
          <ul role="list" className="space-y-4">
            {namedArtists.map((t) => (
              <li
                key={t.file}
                className="font-display text-[6vw] md:text-[1.7vw] leading-tight text-[var(--foam)] border-b border-[var(--foam)]/10 pb-4"
              >
                {t.title}
                <span className="font-mono text-[10px] tracking-[0.15em] text-[var(--foam-dim)] ml-3">
                  {t.artist.toUpperCase()}
                </span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
