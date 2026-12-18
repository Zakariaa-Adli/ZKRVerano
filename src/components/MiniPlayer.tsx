import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import { usePlayer } from "../contexts/usePlayer";

function formatTime(seconds: number): string {
  if (!isFinite(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

/**
 * Persistent mini player. Sits above the page, below the nav, and survives
 * route changes because it lives outside the router outlet. The title link
 * and the buttons are siblings (no interactive element nested in another).
 */
export default function MiniPlayer() {
  const player = usePlayer();
  const track = player.track;

  if (!track) return null;

  const playing = player.isPlaying;
  const progress = player.duration > 0 ? (player.currentTime / player.duration) * 100 : 0;

  return (
    <AnimatePresence>
      <motion.aside
        key="mini-player"
        aria-label="Now playing"
        initial={{ y: 64, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 64, opacity: 0 }}
        transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
        className="fixed bottom-0 left-0 right-0 z-50 bg-ink/95 backdrop-blur-md border-t border-white/10 text-foam"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <div className="h-[2px] w-full bg-white/10" aria-hidden="true">
          <div
            className="h-full bg-coral transition-[width] duration-200 ease-linear"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="shell py-2.5 flex items-center gap-3 md:gap-6">
          <button
            onClick={() => player.toggle()}
            className="shrink-0 w-11 h-11 rounded-full bg-coral text-ink flex items-center justify-center hover:bg-[#ff7d61] active:scale-95 transition"
            aria-label={playing ? `Pause ${track.title}` : `Play ${track.title}`}
          >
            {playing ? (
              <svg width="13" height="13" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
                <rect x="2" y="1" width="3.5" height="12" rx="0.8" />
                <rect x="8.5" y="1" width="3.5" height="12" rx="0.8" />
              </svg>
            ) : (
              <svg width="13" height="13" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
                <path d="M3 1.5L12 7L3 12.5V1.5Z" />
              </svg>
            )}
          </button>

          <Link to={`/music/${track.slug}`} className="min-w-0 flex-1 group">
            <p className="text-[15px] font-medium leading-tight truncate group-hover:text-coral transition-colors">
              {track.title}
            </p>
            <p className="label text-muted-dark truncate mt-0.5">
              {track.artist !== "—" ? track.artist : "Unknown artist"}
            </p>
          </Link>

          <div className="hidden md:flex items-center gap-2 label text-muted-dark tabular">
            <span>{formatTime(player.currentTime)}</span>
            <span aria-hidden="true">/</span>
            <span>{formatTime(player.duration)}</span>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              onClick={() => player.prev()}
              className="w-11 h-11 flex items-center justify-center text-muted-dark hover:text-foam transition-colors"
              aria-label="Previous track"
            >
              <svg width="13" height="13" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
                <path d="M10 1L2 6L10 11V1Z" />
              </svg>
            </button>
            <button
              onClick={() => player.next()}
              className="w-11 h-11 flex items-center justify-center text-muted-dark hover:text-foam transition-colors"
              aria-label="Next track"
            >
              <svg width="13" height="13" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
                <path d="M2 1L10 6L2 11V1Z" />
              </svg>
            </button>
          </div>
        </div>
      </motion.aside>
    </AnimatePresence>
  );
}
