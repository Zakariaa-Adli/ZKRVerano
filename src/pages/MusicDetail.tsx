import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { getTrackBySlug, TRACKS, getRelatedTracks } from "../data/music";
import { usePlayer } from "../contexts/usePlayer";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { usePageMeta } from "../hooks/usePageMeta";
import ReadingProgress from "../components/ReadingProgress";

function formatTime(seconds: number) {
  if (!isFinite(seconds) || seconds < 0) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

const BARS = Array.from({ length: 44 }, (_, i) => 14 + Math.round(Math.abs(Math.sin(i * 0.7) * Math.cos(i * 0.31)) * 34));

function Waveform({ playing }: { playing: boolean }) {
  return (
    <div className="flex items-end gap-[3px] h-12 md:h-14" aria-hidden="true">
      {BARS.map((h, i) => (
        <span
          key={i}
          className={`w-[3px] rounded-full origin-bottom ${playing ? "eq-bar" : ""}`}
          style={{
            height: `${h}px`,
            background: playing ? "var(--color-coral)" : "rgba(255,196,138,0.4)",
            animationDelay: playing ? `${(i % 7) * 0.11}s` : undefined,
            animationDuration: playing ? "1s" : undefined,
            transform: playing ? undefined : "scaleY(0.55)",
          }}
        />
      ))}
    </div>
  );
}

/**
 * Music detail — Single sleeve.
 * A warm plum band with the track set in wide lowercase sans (deliberately
 * different from the anime room's serif), a live waveform, a real seek bar
 * with tabular times, and the personal notes on a paper back-panel.
 */
export default function MusicDetail() {
  const { slug } = useParams();
  const track = slug ? getTrackBySlug(slug) : undefined;
  const reduced = useReducedMotion();
  const player = usePlayer();
  const isThisTrack = player.track?.slug === slug;

  usePageMeta({
    title: track ? `${track.title} — ZKR VERANO` : "Not Found — ZKR VERANO",
    description: track
      ? `${track.title}${track.artist !== "—" ? ` by ${track.artist}` : ""} — from Zakaria's personal summer soundtrack.`
      : "This track is not part of the ZKR VERANO archive.",
    type: track ? "article" : "website",
    noindex: !track,
  });

  if (!track) {
    return (
      <section className="relative min-h-[70svh] bg-plum text-foam px-6 pt-44 pb-32">
        <div className="shell">
          <p className="display italic text-3xl mb-6">This track isn&rsquo;t in the archive.</p>
          <Link to="/music" className="label text-muted-dark hover:text-foam">
            ← Back to Sunset radio
          </Link>
        </div>
      </section>
    );
  }

  const isPlaying = isThisTrack && player.isPlaying;
  const errored = isThisTrack && player.errored;
  const index = TRACKS.findIndex((t) => t.slug === track.slug);
  const prevTrack = TRACKS[(index - 1 + TRACKS.length) % TRACKS.length];
  const nextTrack = TRACKS[(index + 1) % TRACKS.length];
  const related = getRelatedTracks(track.slug);
  const duration = isThisTrack ? player.duration : 0;
  const currentTime = isThisTrack ? player.currentTime : 0;

  return (
    <section
      className="relative min-h-[90svh] bg-plum text-foam"
      style={{ background: "radial-gradient(70% 50% at 50% 0%, rgba(255,107,74,0.26) 0%, rgba(255,196,138,0.05) 45%, rgba(26,15,18,0) 78%), var(--color-plum)" }}
    >
      <ReadingProgress color="var(--color-coral)" />
      <div className="shell pt-32 md:pt-40 pb-24 md:pb-32">
        <Link to="/music" className="label inline-flex items-center min-h-11 text-foam/80 hover:text-coral transition-colors">
          ← Sunset radio
        </Link>

        {/* Sleeve front */}
        <div className="mt-10 md:mt-14 border-t border-white/12 pt-8 md:pt-10">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 label">
            <span className="text-coral tabular">
              Track {String(index + 1).padStart(2, "0")} / {String(TRACKS.length).padStart(2, "0")}
            </span>
            <span className="text-foam/35" aria-hidden="true">
              /
            </span>
            <span className={errored ? "text-coral" : "text-body-dark"}>
              {errored ? "Unavailable" : isPlaying ? "Now playing" : isThisTrack ? "Paused" : "Ready"}
            </span>
          </div>

          <motion.h1
            initial={reduced ? undefined : { clipPath: "inset(0 0 100% 0)" }}
            animate={reduced ? undefined : { clipPath: "inset(0 0 0% 0)" }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="font-sans font-semibold tracking-[-0.035em] lowercase text-[13vw] md:text-[6.4vw] leading-[0.92] mt-5 max-w-5xl"
          >
            {track.title.toLowerCase()}
          </motion.h1>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-6">
            {track.artist !== "—" && (
              <span className="font-sans text-lg md:text-xl text-foam font-medium">{track.artist}</span>
            )}
            {track.genre && (
              <span className="label rounded-full border border-amber/60 text-amber px-3 py-1">{track.genre}</span>
            )}
            <span className="label text-muted-dark">From the summer archive</span>
          </div>
        </div>

        {/* Waveform + controls */}
        <div className="mt-12 md:mt-16 max-w-3xl">
          <Waveform playing={isPlaying} />

          {errored ? (
            <p className="label text-coral max-w-md mt-6 normal-case tracking-[0.04em] text-[13px]">
              This file couldn&rsquo;t be played — it may be missing or in a format this browser can&rsquo;t decode.
            </p>
          ) : (
            <div className="flex items-center gap-4 md:gap-5 mt-7">
              <button
                onClick={() => player.play(track.slug)}
                aria-label={isPlaying ? `Pause ${track.title}` : `Play ${track.title}`}
                className="shrink-0 w-16 h-16 md:w-[72px] md:h-[72px] rounded-full bg-coral text-plum flex items-center justify-center hover:bg-[#ff7d61] active:scale-95 transition-all duration-200 shadow-[0_18px_40px_-14px_rgba(255,107,74,0.55)]"
              >
                {isPlaying ? (
                  <svg width="20" height="20" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
                    <rect x="2" y="1" width="3.5" height="12" rx="0.8" />
                    <rect x="8.5" y="1" width="3.5" height="12" rx="0.8" />
                  </svg>
                ) : (
                  <svg width="20" height="20" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
                    <path d="M3 1.5L12 7L3 12.5V1.5Z" />
                  </svg>
                )}
              </button>
              <span className="label text-muted-dark tabular w-10 text-right">{formatTime(currentTime)}</span>
              <input
                type="range"
                min={0}
                max={duration || 0}
                step={0.1}
                value={Math.min(currentTime, duration || 0)}
                onChange={(e) => isThisTrack && player.seek(Number(e.target.value))}
                aria-label={`Seek ${track.title}`}
                disabled={!isThisTrack}
                className="seek flex-1"
              />
              <span className="label text-muted-dark tabular w-10">{formatTime(duration)}</span>
            </div>
          )}
        </div>

        {/* Back panel — personal note */}
        <div className="mt-16 md:mt-24 max-w-3xl">
          <span className="label text-amber block mb-4">Notes on this track</span>
          <div className="room-paper bg-paper text-inktext p-6 md:p-10">
            {track.notes ? (
              <p className="display text-2xl md:text-[1.9rem] leading-[1.35] whitespace-pre-line">{track.notes}</p>
            ) : (
              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
                <p className="display italic text-2xl md:text-3xl leading-tight text-muted-light">
                  No notes on {track.title} yet.
                </p>
                <span className="label text-printred shrink-0">Coming soon</span>
              </div>
            )}
          </div>
        </div>

        {related.length > 0 && (
          <div className="mt-16 md:mt-20 max-w-3xl">
            <span className="label text-muted-dark block mb-4">Related tracks</span>
            <ul role="list" className="border-t border-white/12">
              {related.map((r) => (
                <li key={r.slug} className="border-b border-white/12">
                  <Link to={`/music/${r.slug}`} className="group flex items-center justify-between gap-4 min-h-11 py-4">
                    <span className="font-sans font-medium text-lg truncate group-hover:text-coral transition-colors">
                      {r.title.toLowerCase()}
                    </span>
                    <span className="label text-muted-dark shrink-0">
                      {r.artist !== "—" ? r.artist : r.genre}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Prev / next */}
        <nav aria-label="Previous and next track" className="grid sm:grid-cols-2 gap-4 mt-20 md:mt-24 pt-8 border-t border-white/12 max-w-3xl">
          <Link to={`/music/${prevTrack.slug}`} className="group p-4 border border-white/10 hover:border-coral/60 transition-colors">
            <span className="label text-muted-dark block">← Previous</span>
            <span className="block font-sans font-medium text-lg leading-tight mt-1 truncate group-hover:text-coral transition-colors lowercase">
              {prevTrack.title.toLowerCase()}
            </span>
          </Link>
          <Link to={`/music/${nextTrack.slug}`} className="group p-4 border border-white/10 hover:border-coral/60 transition-colors sm:text-right">
            <span className="label text-muted-dark block">Next →</span>
            <span className="block font-sans font-medium text-lg leading-tight mt-1 truncate group-hover:text-coral transition-colors lowercase">
              {nextTrack.title.toLowerCase()}
            </span>
          </Link>
        </nav>
      </div>
    </section>
  );
}
