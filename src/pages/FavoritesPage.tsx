import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ANIME } from "../data/anime";
import { TRACKS } from "../data/music";
import { getAnimeCover } from "../lib/content";
import { usePageMeta } from "../hooks/usePageMeta";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { useIsDesktop } from "../hooks/useIsDesktop";
import { usePlayer } from "../contexts/usePlayer";
import TiltCard from "../components/TiltCard";

// Only categories with real, provided data are shown. Openings, endings,
// and character favorites aren't in the brief yet, so they're intentionally
// left out rather than filled with invented picks.
export default function FavoritesPage() {
  usePageMeta("Favorites — ZKR VERANO", "The anime and music Zakaria keeps coming back to.");
  const reduced = useReducedMotion();
  const isDesktop = useIsDesktop();
  const player = usePlayer();
  const watchedAnime = ANIME.filter((a) => a.status === "WATCHED");
  const namedArtists = TRACKS.filter((t) => t.genre);

  return (
    <section className="relative px-6 md:px-12 pt-40 pb-32 bg-[var(--ink)] min-h-[80svh] overflow-hidden">
      <div className="mb-8 border-b border-[var(--foam)]/10 pb-8">
        <span className="font-mono text-[10px] tracking-[0.3em] text-[var(--coral)]">05 — ARCHIVE</span>
        <h1 className="font-display italic text-[13vw] md:text-[5vw] leading-[0.9] text-[var(--foam)] mt-3">
          My picks
        </h1>
        <p className="font-mono text-[11px] tracking-[0.1em] text-[var(--foam-dim)] mt-5 max-w-md normal-case">
          Not a ranking — just what I keep coming back to.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16">
        <div>
          <h2 className="font-mono text-[10px] tracking-[0.3em] text-[var(--foam-faint)] mt-14 mb-2 pb-4 border-b border-[var(--foam)]/10">
            FAVORITE ANIME
          </h2>
          <ul role="list">
            {watchedAnime.map((a, i) => {
              const cover = getAnimeCover(a.slug);
              return (
                <motion.li
                  key={a.slug}
                  className="border-b border-[var(--foam)]/10"
                  initial={reduced ? undefined : { opacity: 0, x: -12 }}
                  whileInView={reduced ? undefined : { opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: 0.5, delay: (i % 8) * 0.04, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Link to={`/anime/${a.slug}`} className="group flex items-center gap-5 py-4">
                    <span className="font-mono text-[10px] w-6 shrink-0 text-[var(--foam-faint)] group-hover:text-[var(--coral)] transition-colors">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="underline-draw font-display italic text-[6.5vw] md:text-[2vw] leading-tight text-[var(--foam)] group-hover:text-[var(--coral)] transition-colors flex-1 min-w-0">
                      {a.title}
                    </span>
                    {/* the cover stays hidden until you linger — a private
                        collection you page through, not a poster wall
                        thrown up front */}
                    {cover && isDesktop && (
                      <div
                        aria-hidden="true"
                        className="shrink-0 w-0 opacity-0 overflow-hidden group-hover:w-16 group-hover:opacity-100 transition-all duration-500 ease-out"
                      >
                        <TiltCard className="w-16 aspect-[3/4] rounded-sm overflow-hidden" max={8}>
                          <img src={cover} alt="" className="w-full h-full object-cover" />
                        </TiltCard>
                      </div>
                    )}
                  </Link>
                </motion.li>
              );
            })}
          </ul>
        </div>

        <div className="mt-16 md:mt-0">
          <h2 className="font-mono text-[10px] tracking-[0.3em] text-[var(--foam-faint)] mt-14 mb-2 pb-4 border-b border-[var(--foam)]/10">
            SONGS I KEEP PLAYING
          </h2>
          <ul role="list">
            {namedArtists.map((t, i) => {
              const isActive = player.track?.slug === t.slug;
              const playing = isActive && player.isPlaying;
              return (
                <motion.li
                  key={t.slug}
                  className="border-b border-[var(--foam)]/10"
                  initial={reduced ? undefined : { opacity: 0, x: -12 }}
                  whileInView={reduced ? undefined : { opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: 0.5, delay: (i % 8) * 0.04, ease: [0.16, 1, 0.3, 1] }}
                >
                  <button
                    onClick={() => player.play(t.slug)}
                    className="group w-full flex items-center gap-5 py-4 text-left"
                    aria-label={playing ? `Pause ${t.title}` : `Play ${t.title}`}
                  >
                    <span
                      className="font-mono text-[10px] w-6 shrink-0 transition-colors"
                      style={{ color: isActive ? "var(--coral)" : "var(--foam-faint)" }}
                    >
                      {playing ? "II" : "▶"}
                    </span>
                    <span
                      className="underline-draw font-display italic text-[6.5vw] md:text-[2vw] leading-tight transition-colors flex-1 min-w-0"
                      style={{ color: isActive ? "var(--coral)" : "var(--foam)" }}
                    >
                      {t.title}
                      <span className="font-mono text-[10px] tracking-[0.15em] text-[var(--foam-dim)] ml-3 not-italic">
                        {t.artist.toUpperCase()}
                      </span>
                    </span>
                  </button>
                </motion.li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
