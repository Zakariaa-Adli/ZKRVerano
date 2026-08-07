import { Link } from "react-router-dom";
import { TRACKS } from "../../data/music";
import Magnetic from "../Magnetic";

const FEATURED = TRACKS.slice(0, 4);

export default function MusicPreview() {
  return (
    <section className="relative px-6 md:px-12 py-24 md:py-32 bg-[var(--ink)]">
      <div className="flex items-end justify-between mb-14 flex-wrap gap-6 border-b border-[var(--foam)]/10 pb-8">
        <div>
          <span className="font-mono text-[10px] tracking-[0.3em] text-[var(--gold)]">03 — ARCHIVE</span>
          <h2 className="font-display italic text-[10vw] md:text-[3.6vw] leading-[0.9] text-[var(--foam)] mt-3">
            On repeat
          </h2>
        </div>
        <Magnetic>
          <Link
            to="/music"
            className="underline-draw font-mono text-[10px] tracking-[0.2em] text-[var(--foam-dim)] hover:text-[var(--gold)] pb-1"
          >
            VIEW FULL ARCHIVE →
          </Link>
        </Magnetic>
      </div>

      <ul role="list">
        {FEATURED.map((t) => (
          <li key={t.slug} className="border-b border-[var(--foam)]/10 group">
            <Link to={`/music/${t.slug}`} className="flex items-baseline justify-between gap-4 py-5">
              <span className="underline-draw font-display italic text-[5.5vw] md:text-[1.6vw] leading-tight text-[var(--foam)] group-hover:text-[var(--gold)] transition-colors truncate">
                {t.title}
              </span>
              {t.artist !== "—" && (
                <span className="font-mono text-[10px] tracking-[0.15em] text-[var(--foam-dim)] shrink-0">
                  {t.artist.toUpperCase()}
                </span>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
