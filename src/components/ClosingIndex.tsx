import { useState } from "react";
import { Link } from "react-router-dom";
import { ANIME } from "../data/anime";
import { TRACKS } from "../data/music";
import { GALLERY_ITEMS } from "../lib/content";
import NumberTicker from "./NumberTicker";

const LOGO_SRC = "/logo/zkr.jpg";

/**
 * A third, distinct composition for the section that closes Home — three
 * asymmetric columns of pure typography, no cards, no glass, no image
 * grid. Gallery/Favorites/About get one shared, quiet moment instead of
 * three more repeated boxes.
 */
export default function ClosingIndex() {
  const [logoOk, setLogoOk] = useState(true);

  return (
    <section className="relative px-6 md:px-12 py-24 md:py-36 border-t border-[var(--foam)]/10">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-14 md:gap-10">
        <div>
          <span className="font-mono text-[10px] tracking-[0.3em] text-[var(--ocean)] block mb-4">
            GALLERY
          </span>
          <p className="font-display italic text-2xl md:text-3xl text-[var(--foam)] mb-6 leading-tight">
            {GALLERY_ITEMS.length > 0 ? "A growing visual archive." : "Ready when there's something to show."}
          </p>
          <Link to="/gallery" className="underline-draw font-mono text-[10px] tracking-[0.2em] text-[var(--foam-dim)] hover:text-[var(--ocean)]">
            OPEN GALLERY →
          </Link>
        </div>

        <div className="md:pt-10">
          <span className="font-mono text-[10px] tracking-[0.3em] text-[var(--coral)] block mb-4">
            FAVORITES
          </span>
          <p className="font-mono text-sm text-[var(--foam-dim)] mb-6">
            <NumberTicker value={ANIME.length} className="text-[var(--foam)] font-display italic text-2xl" /> anime ·{" "}
            <NumberTicker value={TRACKS.length} className="text-[var(--foam)] font-display italic text-2xl" /> songs
          </p>
          <Link to="/favorites" className="underline-draw font-mono text-[10px] tracking-[0.2em] text-[var(--foam-dim)] hover:text-[var(--coral)]">
            SEE PICKS →
          </Link>
        </div>

        <div className="md:pt-20 flex items-start gap-4">
          {logoOk && (
            <img
              src={LOGO_SRC}
              alt="ZKR"
              onError={() => setLogoOk(false)}
              className="w-10 h-10 rounded-full object-cover ring-1 ring-[var(--foam)]/15 shrink-0"
            />
          )}
          <div>
            <span className="font-mono text-[10px] tracking-[0.3em] text-[var(--gold)] block mb-3">ABOUT</span>
            <p className="text-sm text-[var(--foam-dim)] leading-relaxed mb-4">
              A personal archive of the things I watched, listened to, and wanted to remember.
            </p>
            <Link to="/about" className="underline-draw font-mono text-[10px] tracking-[0.2em] text-[var(--foam-dim)] hover:text-[var(--foam)]">
              MORE ABOUT →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
