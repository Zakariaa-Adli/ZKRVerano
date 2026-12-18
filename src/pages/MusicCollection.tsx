import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { TRACKS } from "../data/music";
import { usePlayer } from "../contexts/usePlayer";
import Marquee from "../components/Marquee";
import { usePageMeta } from "../hooks/usePageMeta";
import { useReducedMotion } from "../hooks/useReducedMotion";

/**
 * A listening session, not a track shelf + index stack: a record that
 * stays with you down the left column (sticky on desktop) reacting to
 * whatever's actually playing, next to the full tracklist running the
 * whole remaining height — a genuinely different structure from the
 * anime field-journal page, not the same layout in a different color.
 */
export default function MusicCollection() {
  usePageMeta("Music — ZKR VERANO", "A personal summer soundtrack archive with real, playable tracks.");
  const reduced = useReducedMotion();
  const player = usePlayer();

  return (
    <section className="relative pt-40 pb-32 min-h-[80svh]">
      <div className="px-6 md:px-12 mb-10">
        <span className="font-mono text-[10px] tracking-[0.3em] text-[var(--gold)]">03 — ARCHIVE</span>
        <h1 className="font-display italic text-[13vw] md:text-[5vw] leading-[0.9] text-[var(--foam)] mt-3">
          On repeat
        </h1>
      </div>

      <div className="border-y border-[var(--foam)]/10 mb-10 py-3">
        <Marquee duration={32}>
          {TRACKS.map((t) => (
            <span key={t.slug} className="flex items-center shrink-0">
              <span className="font-mono text-[10px] tracking-[0.2em] text-[var(--gold)] px-5">{t.title.toUpperCase()}</span>
              <span className="text-[var(--foam)]/15" aria-hidden="true">·</span>
            </span>
          ))}
        </Marquee>
      </div>

      <div className="px-6 md:px-12 grid grid-cols-1 md:grid-cols-[320px_1fr] gap-10 md:gap-16">
        {/* the record — sticky on desktop, spins for whatever's playing */}
        <div className="md:sticky md:top-32 md:self-start flex flex-col items-center md:items-start gap-6">
          <Record playing={Boolean(player.track && player.isPlaying)} reduced={reduced} />
          <div className="text-center md:text-left">
            <p className="font-mono text-[9px] tracking-[0.2em] text-[var(--foam-faint)] mb-1">
              {player.track ? (player.isPlaying ? "NOW PLAYING" : "PAUSED") : "NOTHING PLAYING"}
            </p>
            <p className="font-display italic text-lg text-[var(--foam)]">
              {player.track?.title ?? "Press play on a track"}
            </p>
          </div>
        </div>

        {/* the list — full height, no card boundary */}
        <ul role="list" className="border-t border-[var(--foam)]/10">
          {TRACKS.map((track, i) => {
            const active = player.track?.slug === track.slug;
            const playing = active && player.isPlaying;
            return (
              <motion.li
                key={track.slug}
                className="border-b border-[var(--foam)]/10 group"
                initial={reduced ? undefined : { opacity: 0, x: -12 }}
                whileInView={reduced ? undefined : { opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5, delay: (i % 12) * 0.03, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="flex items-baseline gap-4 md:gap-6 py-5 md:py-6">
                  <button
                    onClick={() => player.play(track.slug)}
                    aria-label={playing ? `Pause ${track.title}` : `Play ${track.title}`}
                    className={`shrink-0 w-6 h-6 rounded-full border flex items-center justify-center font-mono text-[8px] transition-colors ${
                      active ? "border-[var(--gold)] text-[var(--gold)]" : "border-[var(--foam)]/20 text-[var(--foam-dim)] group-hover:border-[var(--foam)]/50"
                    }`}
                  >
                    {playing ? "II" : "▶"}
                  </button>
                  <span className="font-mono text-[11px] text-[var(--foam-faint)] w-6 shrink-0">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <Link
                    to={`/music/${track.slug}`}
                    className={`underline-draw font-display italic text-[6.5vw] md:text-[1.8vw] leading-none transition-colors duration-500 flex-1 min-w-0 truncate ${
                      active ? "text-[var(--gold)]" : "text-[var(--foam)] group-hover:text-[var(--gold)]"
                    }`}
                  >
                    {track.title}
                  </Link>
                  {track.artist !== "—" && (
                    <span className="hidden sm:block font-mono text-[10px] tracking-[0.15em] text-[var(--foam-dim)] shrink-0">
                      {track.artist.toUpperCase()}
                    </span>
                  )}
                  {track.genre && (
                    <span className="hidden md:block font-mono text-[10px] tracking-[0.15em] text-[var(--violet)] shrink-0 w-28 text-right">
                      {track.genre}
                    </span>
                  )}
                </div>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function Record({ playing, reduced }: { playing: boolean; reduced: boolean }) {
  return (
    <motion.div
      className="relative w-40 h-40 md:w-full md:aspect-square rounded-full shrink-0"
      style={{
        background:
          "repeating-radial-gradient(circle, var(--surface) 0px, var(--surface) 2px, var(--ink-deep) 3px, var(--ink-deep) 5px)",
        boxShadow: "0 0 0 1px var(--glass-border), 0 20px 60px -20px rgba(255,180,84,0.25)",
      }}
      animate={!reduced && playing ? { rotate: 360 } : { rotate: 0 }}
      transition={playing && !reduced ? { duration: 6, ease: "linear", repeat: Infinity } : { duration: 0.4 }}
    >
      <div
        className="absolute inset-0 m-auto w-14 h-14 md:w-20 md:h-20 rounded-full flex items-center justify-center"
        style={{ background: "var(--ink)", border: "1px solid var(--glass-border)" }}
      >
        <span className="w-2 h-2 rounded-full" style={{ background: "var(--gold)" }} aria-hidden="true" />
      </div>
    </motion.div>
  );
}
