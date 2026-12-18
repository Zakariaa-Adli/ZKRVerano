import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { TRACKS } from "../data/music";
import { usePlayer } from "../contexts/usePlayer";
import { useReducedMotion } from "../hooks/useReducedMotion";

const FEATURED = TRACKS.slice(0, 5);

/**
 * Home — Sunset Radio.
 * A warm plum panel with a real circular record (CSS only) that spins
 * only while something is actually playing, next to five playable rows.
 */
export default function MusicSpotlight() {
  const player = usePlayer();
  const reduced = useReducedMotion();

  return (
    <section
      aria-label="Music spotlight"
      className="relative bg-plum text-foam py-24 md:py-32 overflow-hidden"
      style={{ background: "radial-gradient(70% 70% at 85% 0%, rgba(255,107,74,0.22) 0%, rgba(26,15,18,0) 62%), var(--color-plum)" }}
    >
      <div className="shell">
        <div className="flex items-end justify-between gap-6 mb-10 md:mb-14">
          <div>
            <span className="label text-coral block mb-2">Sunset radio — 03</span>
            <h2 className="font-sans font-semibold tracking-[-0.03em] text-4xl md:text-5xl lowercase">
              on repeat
            </h2>
          </div>
          <Link to="/music" className="label text-muted-dark hover:text-foam transition-colors shrink-0 hidden sm:block">
            All {TRACKS.length} tracks →
          </Link>
        </div>

        <div className="grid md:grid-cols-12 gap-12 md:gap-10 items-center">
          {/* The record */}
          <div className="md:col-span-5 flex justify-center">
            <Record playing={Boolean(player.track && player.isPlaying)} reduced={reduced} />
          </div>

          <div className="md:col-span-7">
            <ul role="list" className="border-t border-white/12">
              {FEATURED.map((t) => {
                const isActive = player.track?.slug === t.slug;
                const playing = isActive && player.isPlaying;
                return (
                  <li key={t.slug} className="border-b border-white/12">
                    <div className="flex items-center gap-4 py-1.5 group">
                      <button
                        onClick={() => player.play(t.slug)}
                        className={`shrink-0 w-11 h-11 rounded-full border flex items-center justify-center transition-colors ${
                          isActive
                            ? "border-coral bg-coral text-plum"
                            : "border-white/25 text-foam hover:border-coral hover:text-coral"
                        }`}
                        aria-label={playing ? `Pause ${t.title}` : `Play ${t.title}`}
                      >
                        {playing ? (
                          <svg width="11" height="11" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
                            <rect x="2" y="1" width="3.5" height="12" rx="0.8" />
                            <rect x="8.5" y="1" width="3.5" height="12" rx="0.8" />
                          </svg>
                        ) : (
                          <svg width="11" height="11" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
                            <path d="M3 1.5L12 7L3 12.5V1.5Z" />
                          </svg>
                        )}
                      </button>
                      <Link
                        to={`/music/${t.slug}`}
                        className={`self-stretch flex items-center min-h-11 flex-1 min-w-0 truncate font-sans font-semibold tracking-[-0.01em] text-lg md:text-xl transition-all duration-300 group-hover:translate-x-1 ${
                          isActive ? "text-coral" : "text-foam group-hover:text-coral"
                        }`}
                      >
                        {t.title.toLowerCase()}
                      </Link>
                      {playing && (
                        <span className="flex items-end gap-[3px] h-3.5 text-coral shrink-0" aria-hidden="true">
                          <span className="eq-bar" />
                          <span className="eq-bar" />
                          <span className="eq-bar" />
                        </span>
                      )}
                      {t.artist !== "—" && (
                        <span className="hidden sm:block label text-muted-dark shrink-0 normal-case tracking-[0.08em]">
                          {t.artist}
                        </span>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>

            <Link
              to="/music"
              className="hairline-draw inline-flex items-center min-h-11 mt-6 label text-muted-dark hover:text-foam transition-colors"
            >
              Open the full tracklist →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function Record({ playing, reduced }: { playing: boolean; reduced: boolean }) {
  return (
    <motion.div
      className="relative w-60 h-60 md:w-[22rem] md:h-[22rem] rounded-full shrink-0"
      style={{
        background:
          "repeating-radial-gradient(circle, #2a1a1f 0px, #2a1a1f 2px, #120a0d 3px, #120a0d 5px)",
        boxShadow: "0 0 0 1px rgba(255,196,138,0.14), 0 36px 80px -30px rgba(0,0,0,0.8)",
      }}
      animate={!reduced && playing ? { rotate: 360 } : { rotate: 0 }}
      transition={playing && !reduced ? { duration: 7, ease: "linear", repeat: Infinity } : { duration: 0.4 }}
    >
      <div className="relative w-full h-full rounded-full flex items-center justify-center bg-coral overflow-hidden">
        {/* Center label with subtle border and depth */}
        <div className="absolute inset-0 w-full h-full rounded-full border-2 border-coral/20 blur-sm" />
        <img src="/logo/zkr.jpg" alt="ZKR" className="relative w-[90%] h-[90%] max-w-[120px] max-h-[120px] m-auto object-contain" />
        {/* Subtle inner ring for depth */}
        <div className="absolute inset-0 w-full h-full rounded-full border border-coral/10 opacity-70" />
      </div>
    </motion.div>
  );
}
