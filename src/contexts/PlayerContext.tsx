import { useEffect, useRef, useState, type ReactNode } from "react";
import { TRACKS, MUSIC_DIR } from "../data/music";
import { PlayerContext } from "./player-context-store";

// A single <audio> element lives here, at the top of the app (see
// Layout.tsx), so playback survives route navigation — the whole point of
// a persistent player instead of a per-page one.
export function PlayerProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [slug, setSlug] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [errored, setErrored] = useState(false);

  const track = slug ? TRACKS.find((t) => t.slug === slug) ?? null : null;

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const onTime = () => setCurrentTime(audio.currentTime);
    const onLoaded = () => setDuration(audio.duration);
    const onEnded = () => setIsPlaying(false);
    const onError = () => {
      setIsPlaying(false);
      setErrored(true);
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
  }, [slug]);

  function play(nextSlug: string) {
    const audio = audioRef.current;
    if (!audio) return;
    if (nextSlug === slug) {
      toggle();
      return;
    }
    setSlug(nextSlug);
    setCurrentTime(0);
    setDuration(0);
    setErrored(false);
    // src updates declaratively via the `key`-less audio element below;
    // wait a tick for React to apply the new src before calling play().
    requestAnimationFrame(() => {
      audio.play().then(() => setIsPlaying(true)).catch(() => setErrored(true));
    });
  }

  function toggle() {
    const audio = audioRef.current;
    if (!audio || !slug || errored) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play().then(() => setIsPlaying(true)).catch(() => setErrored(true));
    }
  }

  function seek(time: number) {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = time;
    setCurrentTime(time);
  }

  function step(delta: 1 | -1) {
    if (!slug) return;
    const index = TRACKS.findIndex((t) => t.slug === slug);
    const nextTrack = TRACKS[(index + delta + TRACKS.length) % TRACKS.length];
    play(nextTrack.slug);
  }

  return (
    <PlayerContext.Provider
      value={{
        track,
        isPlaying,
        currentTime,
        duration,
        errored,
        play,
        toggle,
        seek,
        next: () => step(1),
        prev: () => step(-1),
      }}
    >
      <audio ref={audioRef} src={track ? MUSIC_DIR + encodeURIComponent(track.file) : undefined} preload="none" />
      {children}
    </PlayerContext.Provider>
  );
}
