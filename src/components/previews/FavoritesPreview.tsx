import { Link } from "react-router-dom";
import { ANIME } from "../../data/anime";
import { TRACKS } from "../../data/music";
import NumberTicker from "../NumberTicker";

export default function FavoritesPreview() {
  return (
    <section className="relative px-6 md:px-12 py-24 md:py-32 bg-[var(--ink)]">
      <div className="flex items-end justify-between flex-wrap gap-6 border-b border-[var(--foam)]/10 pb-8">
        <div>
          <span className="font-mono text-[10px] tracking-[0.3em] text-[var(--coral)]">05 — ARCHIVE</span>
          <h2 className="font-display italic text-[10vw] md:text-[3.6vw] leading-[0.9] text-[var(--foam)] mt-3">
            My picks
          </h2>
          <p className="font-mono text-[10px] tracking-[0.15em] text-[var(--foam-dim)] mt-5">
            <NumberTicker value={ANIME.length} className="text-[var(--foam)]" /> anime ·{" "}
            <NumberTicker value={TRACKS.length} className="text-[var(--foam)]" /> songs
          </p>
        </div>
        <Link
          to="/favorites"
          className="underline-draw font-mono text-[10px] tracking-[0.2em] text-[var(--foam-dim)] hover:text-[var(--coral)] pb-1"
        >
          SEE PICKS →
        </Link>
      </div>
    </section>
  );
}
