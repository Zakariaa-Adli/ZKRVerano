import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TRACKS, MUSIC_DIR } from "../data/music";
import { useReducedMotion } from "../hooks/useReducedMotion";

function formatTime(seconds: number) {
  if (!isFinite(seconds) || seconds < 0) return "--:--";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

/** Animated bars standing in for album art / a waveform — never a fake cover. */
function Waveform({ playing }: { playing: boolean }) {
  const reduced = useReducedMotion();
  const bars = [6, 10, 4, 14, 8, 11, 5, 9, 13, 6, 10, 7];
  return (
    <div className="flex items-end gap-[3px] h-5" aria-hidden="true">
      {bars.map((h, i) => (
        <span
          key={i}
          className="w-[3px] rounded-full bg-[var(--gold)]"
          style={{
            height: playing && !reduced ? undefined : `${h}px`,
            animation:
              playing && !reduced
                ? `wave 1s ease-in-out ${i * 0.07}s infinite alternate`
                : "none",
          }}
        />
      ))}
      <style>{`
        @keyframes wave {
          0% { height: 4px; }
          100% { height: 18px; }
        }
      `}</style>
    </div>
  );
}

export default function MusicArchive() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [errored, setErrored] = useState<Record<string, boolean>>({});

  const active = activeIndex !== null ? TRACKS[activeIndex] : null;

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onTime = () => setCurrentTime(audio.currentTime);
    const onLoaded = () => setDuration(audio.duration);
    const onEnded = () => setIsPlaying(false);
    const onError = () => {
      setIsPlaying(false);
      if (active) setErrored((e) => ({ ...e, [active.file]: true }));
    };

    audio.addEventListener("timeupdate", onTime);
    audio.addEventListener("loadedmetadata", onLoaded);
    audio.addEventListener("ended", onEnded);
    audio.addEventListener("error", onError);
    return () => {
      audio.removeEventListener("timeupdate", onTime);
      audio.removeEventListener("loadedmetadata", onLoaded);
      audio.removeEventListener("ended", onEnded);
      audio.removeEventListener("error", onError);
    };
  }, [active]);

  function toggle(i: number) {
    const audio = audioRef.current;
    if (!audio) return;
    const track = TRACKS[i];

    if (activeIndex === i) {
      if (isPlaying) {
        audio.pause();
        setIsPlaying(false);
      } else {
        audio.play().then(() => setIsPlaying(true)).catch(() =>
          setErrored((e) => ({ ...e, [track.file]: true }))
        );
      }
      return;
    }

    setActiveIndex(i);
    setCurrentTime(0);
    setDuration(0);
    requestAnimationFrame(() => {
      audio.play().then(() => setIsPlaying(true)).catch(() =>
        setErrored((e) => ({ ...e, [track.file]: true }))
      );
    });
  }

  function seek(e: React.ChangeEvent<HTMLInputElement>) {
    const audio = audioRef.current;
    if (!audio || !duration) return;
    const t = Number(e.target.value);
    audio.currentTime = t;
    setCurrentTime(t);
  }

  return (
    <section
      id="music"
      aria-label="Music archive"
      className="relative px-6 md:px-10 py-28 md:py-36 overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, var(--ink) 0%, var(--ink-deep) 100%)",
      }}
    >
      <div
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          background:
            "radial-gradient(ellipse 55% 35% at 10% 100%, rgba(254,222,112,0.10) 0%, rgba(254,222,112,0) 60%)",
        }}
      />

      <audio
        ref={audioRef}
        src={active ? MUSIC_DIR + encodeURIComponent(active.file) : undefined}
        preload="none"
      />

      <div className="relative mb-16 md:mb-20">
        <span className="font-mono text-[11px] tracking-[0.25em] text-[var(--gold)]">
          ARCHIVE — 03
        </span>
        <h2 className="font-display italic text-[13vw] md:text-[5.5vw] leading-[0.9] text-[var(--foam)] mt-3">
          ON REPEAT
        </h2>
      </div>

      {/* NOW PLAYING panel */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="relative mb-14 rounded-2xl border border-[var(--foam)]/10 px-6 md:px-8 py-6 backdrop-blur-md"
            style={{ background: "rgba(23,59,100,0.18)" }}
          >
            <div className="flex items-center justify-between gap-4 flex-wrap">
              <div className="flex items-center gap-4 min-w-0">
                <Waveform playing={isPlaying} />
                <div className="min-w-0">
                  <p className="font-mono text-[9px] tracking-[0.2em] text-[var(--foam-dim)]">
                    {isPlaying ? "NOW PLAYING" : "PAUSED"}
                  </p>
                  <p className="font-display italic text-xl md:text-2xl text-[var(--foam)] truncate">
                    {active.title}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 flex-1 min-w-[180px] max-w-sm">
                <span className="font-mono text-[10px] text-[var(--foam-dim)] w-9">
                  {formatTime(currentTime)}
                </span>
                <input
                  type="range"
                  min={0}
                  max={duration || 0}
                  value={currentTime}
                  onChange={seek}
                  aria-label={`Seek ${active.title}`}
                  className="flex-1 accent-[var(--gold)] h-1"
                />
                <span className="font-mono text-[10px] text-[var(--foam-dim)] w-9">
                  {formatTime(duration)}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <ul role="list" className="relative border-t border-[var(--foam)]/10">
        {TRACKS.map((track, i) => {
          const isActive = activeIndex === i;
          const hasError = errored[track.file];
          return (
            <li key={track.file} className="border-b border-[var(--foam)]/10">
              <button
                onClick={() => !hasError && toggle(i)}
                disabled={hasError}
                aria-label={
                  hasError
                    ? `${track.title} — audio unavailable`
                    : isActive && isPlaying
                    ? `Pause ${track.title}`
                    : `Play ${track.title}`
                }
                className={`group w-full flex items-center gap-4 py-4 md:py-5 text-left transition-colors disabled:opacity-30 disabled:cursor-not-allowed ${
                  isActive ? "text-[var(--gold)]" : "text-[var(--foam)]"
                }`}
              >
                <span
                  className={`shrink-0 w-8 h-8 rounded-full border flex items-center justify-center font-mono text-[10px] transition-colors ${
                    isActive
                      ? "border-[var(--gold)] text-[var(--gold)]"
                      : "border-[var(--foam)]/25 group-hover:border-[var(--foam)]/60"
                  }`}
                >
                  {hasError ? "!" : isActive && isPlaying ? "II" : "▶"}
                </span>

                <span className="font-display text-[5vw] md:text-[1.4vw] leading-tight truncate flex-1">
                  {track.title}
                </span>

                {track.artist !== "—" && (
                  <span className="hidden sm:inline font-mono text-[10px] tracking-[0.15em] text-[var(--foam-dim)]">
                    {track.artist.toUpperCase()}
                  </span>
                )}
                {track.genre && (
                  <span className="hidden md:inline font-mono text-[10px] tracking-[0.15em] text-[var(--violet)]">
                    {track.genre}
                  </span>
                )}
              </button>
              {hasError && (
                <p className="font-mono text-[10px] text-[var(--coral)] pb-3 pl-12">
                  Audio unavailable — file not found at {MUSIC_DIR}
                  {track.file}
                </p>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
