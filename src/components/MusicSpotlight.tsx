import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { TRACKS } from "../data/music";
import { usePlayer } from "../contexts/usePlayer";
import { useReducedMotion } from "../hooks/useReducedMotion";

const FEATURED = TRACKS.slice(0, 5);

/**
 * A spinning record, not a poster — deliberately the opposite visual
 * language from AnimeSpotlight's image-and-text spread, so the two
 * sections never feel like the same template with different colors.
 * The record actually spins when that track is the one currently
 * playing via the global player — a real, functional signature
 * interaction, not decoration.
 */
export default function MusicSpotlight() {
  const player = usePlayer();
  const reduced = useReducedMotion();

  return (
    <section className="relative px-6 md:px-12 py-24 md:py-36 overflow-hidden">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 items-center">
        {/* the record — pure CSS, no image asset needed */}
        <div className="md:col-span-5 flex justify-center md:justify-start">
          <Record playing={Boolean(player.track && player.isPlaying)} reduced={reduced} />
        </div>

        <div className="md:col-span-7">
          <span className="font-mono text-[10px] tracking-[0.3em] text-[var(--gold)] block mb-4">
            NOW SPINNING
          </span>
          <h2 className="font-display italic text-[10vw] md:text-[4vw] leading-[0.95] text-[var(--foam)] mb-10">
            On repeat
          </h2>

          <ul role="list" className="border-t border-[var(--foam)]/10">
            {FEATURED.map((t, i) => {
              const isActive = player.track?.slug === t.slug;
              return (
                <li key={t.slug} className="border-b border-[var(--foam)]/10">
                  <button
                    onClick={() => player.play(t.slug)}
                    className="w-full flex items-center gap-4 py-4 text-left group"
                    aria-label={isActive && player.isPlaying ? `Pause ${t.title}` : `Play ${t.title}`}
                  >
                    <span
                      className="font-mono text-[10px] w-5 shrink-0 transition-colors"
                      style={{ color: isActive ? "var(--gold)" : "var(--foam-faint)" }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className="font-display italic text-lg md:text-xl flex-1 min-w-0 truncate transition-colors"
                      style={{ color: isActive ? "var(--gold)" : "var(--foam)" }}
                    >
                      {t.title}
                    </span>
                    <span className="font-mono text-[9px] tracking-[0.15em] text-[var(--foam-faint)] group-hover:text-[var(--foam-dim)] transition-colors shrink-0">
                      {isActive && player.isPlaying ? "II PLAYING" : "▶ PLAY"}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          <Link
            to="/music"
            className="underline-draw inline-block mt-8 font-mono text-[10px] tracking-[0.2em] text-[var(--foam-dim)] hover:text-[var(--gold)]"
          >
            FULL ARCHIVE →
          </Link>
        </div>
      </div>
    </section>
  );
}

function Record({ playing, reduced }: { playing: boolean; reduced: boolean }) {
  return (
    <motion.div
      className="relative w-56 h-56 md:w-72 md:h-72 rounded-full shrink-0"
      style={{
        background:
          "repeating-radial-gradient(circle, var(--surface) 0px, var(--surface) 2px, var(--ink-deep) 3px, var(--ink-deep) 5px)",
        boxShadow: "0 0 0 1px var(--glass-border), 0 20px 60px -20px rgba(255,180,84,0.25)",
      }}
      animate={!reduced && playing ? { rotate: 360 } : { rotate: 0 }}
      transition={playing && !reduced ? { duration: 6, ease: "linear", repeat: Infinity } : { duration: 0.4 }}
    >
      <div
        className="absolute inset-0 m-auto w-20 h-20 md:w-24 md:h-24 rounded-full flex items-center justify-center"
        style={{ background: "var(--ink)", border: "1px solid var(--glass-border)" }}
      >
        <span className="w-2.5 h-2.5 rounded-full" style={{ background: "var(--gold)" }} aria-hidden="true" />
      </div>
    </motion.div>
  );
}
