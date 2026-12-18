import Marquee from "./Marquee";
import { ANIME } from "../data/anime";

// Real content only — the actual anime titles in the archive and the room
// names used across the site. Nothing here is a made-up statistic.
const ITEMS = [
  "ZKR VERANO — 2026",
  ...ANIME.map((a) => a.title.toUpperCase()),
  "MUSIC",
  "GALLERY",
  "FAVORITES",
  "ABOUT",
];

export default function TickerBand() {
  return (
    <div className="border-b border-white/10 bg-ink-2 py-3.5 text-muted-dark">
      <Marquee duration={46}>
        {ITEMS.map((item, i) => (
          <span key={i} className="flex items-center shrink-0">
            <span className="label px-6 whitespace-nowrap">{item}</span>
            <span className="text-cyan/70" aria-hidden="true">
              ·
            </span>
          </span>
        ))}
      </Marquee>
    </div>
  );
}
