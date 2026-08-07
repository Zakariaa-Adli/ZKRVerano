import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ANIME } from "../data/anime";
import { getAnimePoster } from "../lib/content";
import { useReducedMotion } from "../hooks/useReducedMotion";

const FEATURED = ANIME[1] ?? ANIME[0]; // Berserk by default — a different pick than the index's first entry
const REST = ANIME.filter((a) => a.slug !== FEATURED.slug).slice(0, 4);

/**
 * An editorial magazine spread, not a card: one huge poster bleeding off
 * the top of the section, overlapped by oversized type rather than sitting
 * beside it in a box. Deliberately asymmetric — poster left, text starts
 * mid-image and continues right, so nothing reads as a bordered panel.
 */
export default function AnimeSpotlight() {
  const reduced = useReducedMotion();
  const poster = getAnimePoster(FEATURED.slug);

  return (
    <section className="relative px-6 md:px-12 py-24 md:py-36 overflow-hidden">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-4 items-start">
        {/* poster — spans past the text column, bleeds toward the edge */}
        <div className="md:col-span-5 md:col-start-1 relative">
          <motion.div
            initial={reduced ? undefined : { clipPath: "inset(100% 0 0 0)" }}
            whileInView={reduced ? undefined : { clipPath: "inset(0% 0 0 0)" }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="aspect-[3/4] w-full max-w-md overflow-hidden"
          >
            {poster ? (
              <img src={poster} alt="" className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center" style={{ background: "var(--surface)" }}>
                <span className="w-[3px] h-16 bg-[var(--violet)]" aria-hidden="true" />
              </div>
            )}
          </motion.div>
        </div>

        {/* text — overlaps the poster's column on desktop, starts partway
            down instead of aligning with its top */}
        <div className="md:col-span-8 md:col-start-4 md:-mt-16 relative z-10">
          <span className="font-mono text-[10px] tracking-[0.3em] text-[var(--violet)] block mb-4">
            SPOTLIGHT
          </span>
          <Link to={`/anime/${FEATURED.slug}`} className="group block">
            <h2 className="font-display italic text-[13vw] md:text-[6vw] leading-[0.92] text-[var(--foam)] group-hover:text-[var(--violet)] transition-colors duration-500">
              {FEATURED.title}
            </h2>
          </Link>
          <p className="font-mono text-[11px] tracking-[0.15em] text-[var(--foam-dim)] mt-6 max-w-md">
            {FEATURED.genre}
            {FEATURED.year ? ` · ${FEATURED.year}` : ""} ·{" "}
            <span style={{ color: FEATURED.status === "WATCHED" ? "var(--gold)" : "var(--coral)" }}>
              {FEATURED.status}
            </span>
          </p>

          {/* the rest — a thin running list, not a second grid of boxes */}
          <div className="mt-14 flex flex-wrap gap-x-8 gap-y-3 pt-6 border-t border-[var(--foam)]/10">
            {REST.map((a) => (
              <Link
                key={a.slug}
                to={`/anime/${a.slug}`}
                className="underline-draw font-mono text-[10px] tracking-[0.15em] text-[var(--foam-dim)] hover:text-[var(--foam)]"
              >
                {a.title.toUpperCase()}
              </Link>
            ))}
            <Link
              to="/anime"
              className="underline-draw font-mono text-[10px] tracking-[0.15em] text-[var(--violet)]"
            >
              FULL ARCHIVE →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
