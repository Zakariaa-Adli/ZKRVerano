import { createContext } from "react";
import type { Track } from "../data/music";

export type PlayerState = {
  track: Track | null;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  errored: boolean;
  play: (slug: string) => void;
  toggle: () => void;
  seek: (time: number) => void;
  next: () => void;
  prev: () => void;
};

export const PlayerContext = createContext<PlayerState | null>(null);
