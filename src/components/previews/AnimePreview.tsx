import { Link } from "react-router-dom";
import { ANIME } from "../../data/anime";
import { getAnimePoster } from "../../lib/content";
import Magnetic from "../Magnetic";

const FEATURED = ANIME.slice(0, 5);
const MARKS = ["#3e78a8", "#9b8afb", "#fede70", "#ff7a59", "#173b64"];

export default function AnimePreview() {
  return (
    <section className="relative px-6 md:px-12 py-24 md:py-32 bg-[var(--ink)]">
      <div className="flex items-end justify-between mb-12 flex-wrap gap-6 border-b border-[var(--foam)]/10 pb-8">
        <div>
          <span className="font-mono text-[10px] tracking-[0.3em] text-[var(--violet)]">02 — ARCHIVE</span>
          <h2 className="font-display italic text-[10vw] md:text-[3.6vw] leading-[0.9] text-[var(--foam)] mt-3">
            The stories I entered
          </h2>
        </div>
        <Magnetic>
          <Link
            to="/anime"
            className="underline-draw font-mono text-[10px] tracking-[0.2em] text-[var(--foam-dim)] hover:text-[var(--violet)] pb-1"
          >
            VIEW FULL ARCHIVE →
          </Link>
        </Magnetic>
      </div>

      <div className="flex gap-4 md:gap-5 overflow-x-auto pb-2 snap-x snap-mandatory [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        {FEATURED.map((a, i) => {
          const poster = getAnimePoster(a.slug);
          return (
            <Link
              key={a.slug}
              to={`/anime/${a.slug}`}
              className="group shrink-0 w-32 md:w-40 snap-start"
            >
              <div className="relative w-full aspect-[2/3] overflow-hidden">
                {poster ? (
                  <img
                    src={poster}
                    alt=""
                    loading="lazy"
                    className="img-reveal w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                  />
                ) : (
                  <div
                    className="w-full h-full flex items-end p-3"
                    style={{ background: MARKS[i % MARKS.length] + "14" }}
                  >
                    <span className="w-[3px] h-8" style={{ background: MARKS[i % MARKS.length] }} aria-hidden="true" />
                  </div>
                )}
              </div>
              <span className="underline-draw block font-display italic text-sm text-[var(--foam)] group-hover:text-[var(--violet)] transition-colors mt-3 truncate">
                {a.title}
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
