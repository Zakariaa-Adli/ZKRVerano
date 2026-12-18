import Marquee from "./Marquee";
import { ANIME } from "../data/anime";

// Real content only — the anime titles are the actual archive, the labels
// (ANIME / MUSIC / GALLERY / 2026) are the same section names used
// throughout the site. Nothing here is a fabricated statistic.
const ITEMS = [
  "SUMMER MEMORIES",
  ...ANIME.map((a) => a.title.toUpperCase()),
  "MUSIC",
  "GALLERY",
  "2026",
];

export default function TickerBand() {
  return (
    <div className="border-y border-[var(--foam)]/10 bg-[var(--ink-deep)] py-4">
      <Marquee duration={38}>
        {ITEMS.map((item, i) => (
          <span key={i} className="flex items-center shrink-0">
            <span className="font-mono text-[11px] tracking-[0.25em] text-[var(--foam-dim)] px-6">
              {item}
            </span>
            <span className="text-[var(--foam)]/20" aria-hidden="true">
              ·
            </span>
          </span>
        ))}
      </Marquee>
    </div>
  );
}
