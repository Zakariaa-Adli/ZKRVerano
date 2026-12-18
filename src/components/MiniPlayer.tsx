import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import { usePlayer } from "../contexts/usePlayer";

function formatTime(seconds: number): string {
  if (!isFinite(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export default function MiniPlayer() {
  const player = usePlayer();
  const track = player.track;

  if (!track) return null;

  const isActive = player.isPlaying;
  const progress = player.duration > 0 ? (player.currentTime / player.duration) * 100 : 0;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 60, opacity: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="fixed bottom-0 left-0 right-0 z-50 bg-[#0a0a0a]/95 backdrop-blur-md border-t border-[var(--color-sand)]/10"
      >
        <div className="h-[2px] w-full bg-[var(--color-sand)]/10">
          <div
            className="h-full bg-[var(--color-gold)] transition-all duration-150"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="px-4 md:px-8 py-3 flex items-center justify-between gap-4">
          <Link
            to={`/music/${track.slug}`}
            className="flex items-center gap-3 min-w-0 flex-1"
          >
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                player.toggle();
              }}
              className="shrink-0 w-8 h-8 flex items-center justify-center text-[var(--color-warm-white)] hover:text-[var(--color-gold)] transition-colors"
              aria-label={isActive ? "Pause" : "Play"}
            >
              {isActive ? (
                <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
                  <rect x="2" y="1" width="3.5" height="12" rx="1" />
                  <rect x="8.5" y="1" width="3.5" height="12" rx="1" />
                </svg>
              ) : (
                <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
                  <path d="M3 1.5L12 7L3 12.5V1.5Z" />
                </svg>
              )}
            </button>

            <div className="min-w-0">
              <p className="editorial-label text-[var(--color-warm-white)] truncate text-xs">
                {track.title}
              </p>
              <p className="editorial-label text-[var(--color-sand-dim)] truncate text-[9px] mt-0.5">
                {track.artist !== "—" ? track.artist : "UNKNOWN ARTIST"}
              </p>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-3 text-[9px] editorial-label text-[var(--color-sand-dim)]">
            <span>{formatTime(player.currentTime)}</span>
            <span>/</span>
            <span>{formatTime(player.duration)}</span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => player.prev()}
              className="w-7 h-7 flex items-center justify-center text-[var(--color-sand-dim)] hover:text-[var(--color-warm-white)] transition-colors"
              aria-label="Previous track"
            >
              <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
                <path d="M10 1L2 6L10 11V1Z" />
              </svg>
            </button>
            <button
              onClick={() => player.next()}
              className="w-7 h-7 flex items-center justify-center text-[var(--color-sand-dim)] hover:text-[var(--color-warm-white)] transition-colors"
              aria-label="Next track"
            >
              <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
                <path d="M2 1L10 6L2 11V1Z" />
              </svg>
            </button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
