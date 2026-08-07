import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { getTrackBySlug, TRACKS, getRelatedTracks } from "../data/music";
import { usePlayer } from "../contexts/usePlayer";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { usePageMeta } from "../hooks/usePageMeta";
import ReadingProgress from "../components/ReadingProgress";
import Magnetic from "../components/Magnetic";

function formatTime(seconds: number) {
  if (!isFinite(seconds) || seconds < 0) return "--:--";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

function Waveform({ playing }: { playing: boolean }) {
  const reduced = useReducedMotion();
  const bars = [10, 18, 7, 24, 14, 20, 9, 16, 22, 11, 19, 13, 8, 21, 15, 6, 17, 12];
  return (
    <div className="flex items-end gap-[3px] h-14" aria-hidden="true">
      {bars.map((h, i) => (
        <span
          key={i}
          className="w-1 bg-[var(--gold)]"
          style={{
            height: playing && !reduced ? undefined : `${h}px`,
            opacity: playing ? 0.9 : 0.35,
            animation: playing && !reduced ? `wave-lg 1.1s ease-in-out ${i * 0.05}s infinite alternate` : "none",
          }}
        />
      ))}
      <style>{`
        @keyframes wave-lg {
          0% { height: 6px; }
          100% { height: 52px; }
        }
      `}</style>
    </div>
  );
}

export default function MusicDetail() {
  const { slug } = useParams();
  const track = slug ? getTrackBySlug(slug) : undefined;
  const reduced = useReducedMotion();
  const player = usePlayer();
  const isThisTrack = player.track?.slug === slug;

  usePageMeta(
    track ? `${track.title} — ZKR VERANO` : "Not Found — ZKR VERANO",
    track ? `${track.title}${track.artist !== "—" ? ` by ${track.artist}` : ""} — from Zakaria's personal summer soundtrack.` : undefined
  );

  if (!track) {
    return (
      <section className="relative px-6 md:px-12 pt-44 pb-32 min-h-[70svh] bg-[var(--ink)]">
        <p className="font-display italic text-2xl text-[var(--foam)] mb-6">This track isn't in the archive.</p>
        <Link to="/music" className="underline-draw font-mono text-[11px] tracking-[0.2em] text-[var(--foam-dim)]">
          ← BACK TO MUSIC
        </Link>
      </section>
    );
  }

  const isPlaying = isThisTrack && player.isPlaying;
  const errored = isThisTrack && player.errored;

  const index = TRACKS.findIndex((t) => t.slug === track.slug);
  const prevTrack = TRACKS[(index - 1 + TRACKS.length) % TRACKS.length];
  const nextTrack = TRACKS[(index + 1) % TRACKS.length];
  const related = getRelatedTracks(track.slug);

  return (
    <section
      className="relative min-h-[90svh] bg-[var(--ink)]"
      style={{ background: "linear-gradient(180deg, var(--ink) 0%, var(--ink-deep) 100%)" }}
    >
      <ReadingProgress color="var(--gold)" />
      <div className="px-6 md:px-12 pt-40 pb-40">
        <Link to="/music" className="underline-draw font-mono text-[11px] tracking-[0.2em] text-[var(--foam-dim)]">
          ← BACK TO MUSIC
        </Link>

        <div className="mt-16 border-t border-[var(--foam)]/10 pt-10">
          <p className="font-mono text-[10px] tracking-[0.3em] text-[var(--foam-faint)]">
            TRACK {String(index + 1).padStart(2, "0")} / {String(TRACKS.length).padStart(2, "0")} ·{" "}
            <span className={errored ? "text-[var(--coral)]" : "text-[var(--gold)]"}>
              {errored ? "UNAVAILABLE" : isPlaying ? "NOW PLAYING" : isThisTrack ? "PAUSED" : "READY"}
            </span>
          </p>

          <motion.h1
            initial={reduced ? undefined : { clipPath: "inset(0 0 100% 0)" }}
            animate={reduced ? undefined : { clipPath: "inset(0 0 0% 0)" }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="font-display italic text-[12vw] md:text-[5.5vw] leading-[0.95] text-[var(--foam)] mt-4 max-w-3xl"
          >
            {track.title}
          </motion.h1>

          <div className="flex flex-wrap gap-x-8 gap-y-2 mt-6 font-mono text-[11px] tracking-[0.15em] text-[var(--foam-dim)]">
            {track.artist !== "—" && <span>{track.artist.toUpperCase()}</span>}
            {track.genre && <span className="text-[var(--violet)]">{track.genre}</span>}
          </div>
        </div>

        <div className="mt-16 mb-10">
          <Waveform playing={isPlaying} />
        </div>

        {isThisTrack && errored ? (
          <p className="font-mono text-xs text-[var(--coral)] max-w-md">
            This file couldn't be played — it may be missing or in a format this browser can't decode.
          </p>
        ) : (
          <div className="flex items-center gap-4 max-w-lg">
            <Magnetic strength={0.4}>
              <button
                onClick={() => player.play(track.slug)}
                aria-label={isPlaying ? `Pause ${track.title}` : `Play ${track.title}`}
                className="shrink-0 w-12 h-12 rounded-full border border-[var(--gold)]/50 flex items-center justify-center font-mono text-xs text-[var(--gold)] hover:border-[var(--gold)] transition-colors"
              >
                {isPlaying ? "II" : "▶"}
              </button>
            </Magnetic>
            <span className="font-mono text-[10px] text-[var(--foam-dim)] w-9">
              {formatTime(isThisTrack ? player.currentTime : 0)}
            </span>
            <input
              type="range"
              min={0}
              max={isThisTrack ? player.duration || 0 : 0}
              value={isThisTrack ? player.currentTime : 0}
              onChange={(e) => isThisTrack && player.seek(Number(e.target.value))}
              aria-label={`Seek ${track.title}`}
              className="flex-1 accent-[var(--gold)] h-1"
            />
            <span className="font-mono text-[10px] text-[var(--foam-dim)] w-9">
              {formatTime(isThisTrack ? player.duration : 0)}
            </span>
          </div>
        )}

        {/* personal note — real content if written, one elegant "coming
            soon" moment otherwise. Never generated on his behalf. */}
        {track.notes ? (
          <div className="mt-20 max-w-2xl">
            <span className="font-mono text-[10px] tracking-[0.3em] text-[var(--violet)] block mb-6">
              NOTES
            </span>
            <p className="font-display italic text-[6vw] md:text-[1.8vw] leading-[1.4] text-[var(--foam)] whitespace-pre-line">
              {track.notes}
            </p>
          </div>
        ) : (
          <div className="mt-20 max-w-xl">
            <span className="font-mono text-[10px] tracking-[0.3em] text-[var(--violet)] block mb-6">
              NOTES
            </span>
            <p className="font-display italic text-[5.5vw] md:text-[1.6vw] leading-[1.4] text-[var(--foam-dim)]">
              No notes on {track.title} yet.
            </p>
            <p className="font-mono text-[10px] tracking-[0.15em] text-[var(--foam-faint)] mt-4">
              COMING SOON
            </p>
          </div>
        )}

        {related.length > 0 && (
          <div className="mt-20 max-w-2xl">
            <span className="font-mono text-[10px] tracking-[0.3em] text-[var(--foam-faint)] block mb-6 pb-4 border-b border-[var(--foam)]/10">
              RELATED TRACKS
            </span>
            <ul role="list" className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link to={`/music/${r.slug}`} className="underline-draw group block">
                    <span className="font-display italic text-lg text-[var(--foam)] group-hover:text-[var(--gold)] transition-colors">
                      {r.title}
                    </span>
                    {r.artist !== "—" && (
                      <span className="block font-mono text-[10px] tracking-[0.15em] text-[var(--foam-dim)] mt-1">
                        {r.artist.toUpperCase()}
                      </span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="flex items-center justify-between mt-24 pt-8 border-t border-[var(--foam)]/10 max-w-2xl">
          <Link to={`/music/${prevTrack.slug}`} className="underline-draw font-mono text-[10px] tracking-[0.15em] text-[var(--foam-dim)]">
            ← {prevTrack.title}
          </Link>
          <Link to={`/music/${nextTrack.slug}`} className="underline-draw font-mono text-[10px] tracking-[0.15em] text-[var(--foam-dim)]">
            {nextTrack.title} →
          </Link>
        </div>
      </div>
    </section>
  );
}