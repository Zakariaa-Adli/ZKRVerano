import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { TRACKS } from "../data/music";
import { usePlayer } from "../contexts/usePlayer";
import { usePageMeta } from "../hooks/usePageMeta";
import { useReducedMotion } from "../hooks/useReducedMotion";

/**
 * Music — Sunset Radio.
 * Warm plum dusk. On desktop a perfect-circle record stays with you down
 * the left column and spins only while a track plays; on the right are
 * the playable rows. On mobile the record sits above the list, smaller.
 */
export default function MusicCollection() {
  usePageMeta({
    title: "Music — ZKR VERANO",
    description: "A personal summer soundtrack archive with real, playable tracks.",
  });
  const reduced = useReducedMotion();
  const player = usePlayer();
  const playing = Boolean(player.track && player.isPlaying);

  return (
    <section
      className="relative min-h-[80svh] bg-plum text-foam pt-32 md:pt-40 pb-24 md:pb-32"
      style={{ background: "radial-gradient(65% 45% at 50% 0%, rgba(255,107,74,0.24) 0%, rgba(255,196,138,0.06) 45%, rgba(26,15,18,0) 75%), var(--color-plum)" }}
    >
      <div className="shell">
        {/* Header */}
        <div className="grid md:grid-cols-12 gap-6 items-end pb-10 md:pb-14 border-b border-white/12">
          <div className="md:col-span-8">
            <span className="label text-coral block mb-4">03 — Sunset radio</span>
            <h1 className="font-sans font-semibold tracking-[-0.035em] lowercase text-[15vw] md:text-[7vw] leading-[0.9]">
              on repeat
            </h1>
          </div>
          <div className="md:col-span-4 md:text-right">
            <p className="font-sans font-semibold text-6xl md:text-7xl leading-none text-coral tracking-tight">
              {TRACKS.length}
            </p>
            <p className="label text-muted-dark mt-2">tracks, all playable</p>
            <p className="text-body-dark text-[15px] leading-relaxed mt-4 max-w-xs md:ml-auto">
              The music room. Press play on any row — the record keeps spinning while you walk
              around the rest of the archive.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-[320px_minmax(0,1fr)] lg:grid-cols-[360px_minmax(0,1fr)] gap-12 md:gap-14 lg:gap-20 pt-12 md:pt-16">
          {/* The record — sticky on desktop, always a perfect circle */}
          <div className="md:sticky md:top-28 md:self-start flex flex-col items-center md:items-start gap-7">
            <div className="w-48 md:w-full max-w-[340px] shrink-0">
              <Record playing={playing} reduced={reduced} />
            </div>

            <div className="text-center md:text-left w-full max-w-[340px]">
              <p className="label text-coral flex items-center justify-center md:justify-start gap-2 mb-2">
                <span
                  aria-hidden="true"
                  className="w-1.5 h-1.5 rounded-full bg-coral inline-block"
                  style={{ opacity: playing ? 1 : 0.35 }}
                />
                {player.track ? (playing ? "Now playing" : "Paused") : "Nothing playing yet"}
              </p>
              <p className="font-sans font-semibold text-xl leading-tight truncate">
                {player.track ? player.track.title.toLowerCase() : "Pick a track to start"}
              </p>
              <p className="label text-muted-dark mt-1.5 truncate">
                {player.track
                  ? player.track.artist !== "—"
                    ? player.track.artist
                    : "Unknown artist"
                  : `${TRACKS.length} songs in the archive`}
              </p>
            </div>
          </div>

          {/* Tracklist */}
          <ul role="list" className="border-t border-white/12">
            {TRACKS.map((track, i) => {
              const active = player.track?.slug === track.slug;
              const isPlaying = active && player.isPlaying;
              return (
                <motion.li
                  key={track.slug}
                  initial={reduced ? undefined : { opacity: 0, y: 10 }}
                  whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
                  className={`border-b border-white/12 transition-colors duration-200 ${
                    active ? "bg-[#ff6b4a]/10" : "hover:bg-white/[0.045]"
                  }`}
                >
                  <div className="grid grid-cols-[44px_26px_minmax(0,1fr)_auto] items-center gap-3 md:gap-4 px-1.5 min-h-[64px] group">
                    <button
                      onClick={() => player.play(track.slug)}
                      aria-label={isPlaying ? `Pause ${track.title}` : `Play ${track.title}`}
                      className={`w-11 h-11 rounded-full border flex items-center justify-center transition-all duration-200 active:scale-95 ${
                        active
                          ? "border-coral bg-coral text-plum"
                          : "border-white/25 text-foam hover:border-coral hover:text-coral hover:bg-coral/10"
                      }`}
                    >
                      {isPlaying ? (
                        <svg width="12" height="12" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
                          <rect x="2" y="1" width="3.5" height="12" rx="0.8" />
                          <rect x="8.5" y="1" width="3.5" height="12" rx="0.8" />
                        </svg>
                      ) : (
                        <svg width="12" height="12" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
                          <path d="M3 1.5L12 7L3 12.5V1.5Z" />
                        </svg>
                      )}
                    </button>

                    <span className={`label tabular ${active ? "text-coral" : "text-muted-dark"}`}>
                      {String(i + 1).padStart(2, "0")}
                    </span>

                    <Link
                      to={`/music/${track.slug}`}
                      className={`self-stretch flex items-center min-h-11 font-sans font-medium text-base md:text-[1.05rem] leading-snug truncate transition-all duration-300 group-hover:translate-x-1 ${
                        active ? "text-coral" : "text-foam group-hover:text-coral"
                      }`}
                    >
                      {track.title.toLowerCase()}
                    </Link>

                    <div className="flex items-center gap-3 md:gap-4 pr-2 shrink-0">
                      {isPlaying && (
                        <span className="flex items-end gap-[3px] h-3.5 text-coral" aria-hidden="true">
                          <span className="eq-bar" />
                          <span className="eq-bar" />
                          <span className="eq-bar" />
                        </span>
                      )}
                      {track.artist !== "—" && (
                        <span className="hidden sm:block label text-muted-dark normal-case tracking-[0.06em] max-w-[160px] truncate">
                          {track.artist}
                        </span>
                      )}
                      {track.genre && (
                        <span className="hidden lg:block label text-amber/90 text-[0.6875rem]">{track.genre}</span>
                      )}
                    </div>
                  </div>
                </motion.li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Record({ playing, reduced }: { playing: boolean; reduced: boolean }) {
  return (
    <motion.div
      className="relative w-full aspect-square rounded-full"
      style={{
        background:
          "repeating-radial-gradient(circle, #2a1a1f 0px, #2a1a1f 2px, #120a0d 3px, #120a0d 5px)",
        boxShadow: "0 0 0 1px rgba(255,196,138,0.16), 0 40px 80px -32px rgba(0,0,0,0.85)",
      }}
      animate={!reduced && playing ? { rotate: 360 } : { rotate: 0 }}
      transition={playing && !reduced ? { duration: 7, ease: "linear", repeat: Infinity } : { duration: 0.4 }}
    >
      <div className="absolute inset-0 m-auto w-[34%] aspect-square rounded-full flex flex-col items-center justify-center gap-1 bg-coral text-plum">
        <span className="font-sans font-bold text-xl md:text-2xl leading-none tracking-tight">ZKR</span>
        <span className="label text-[0.5625rem] tracking-[0.2em] leading-none">verano</span>
      </div>
    </motion.div>
  );
}
