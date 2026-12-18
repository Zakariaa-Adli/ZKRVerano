import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ANIME, getAnimeBySlug } from "../data/anime";
import { getCoverAsset, getPosterAsset } from "../lib/content";
import { useReducedMotion } from "../hooks/useReducedMotion";

const FEATURED = getAnimeBySlug("frieren") ?? ANIME[0];
const OTHERS = ["death-note", "steins-gate", "erased", "monster", "vinland-saga"]
  .map((slug) => ANIME.find((a) => a.slug === slug))
  .filter((a): a is (typeof ANIME)[number] => Boolean(a));

/**
 * Home — Night Screening spotlight.
 * A single film still (the wide cover art) with the title set over its
 * lower edge, the poster riding beside it like a ticket stub, and the rest
 * of the new arrivals as a quiet running list.
 */
export default function AnimeSpotlight() {
  const reduced = useReducedMotion();
  const poster = getPosterAsset(FEATURED.slug);
  const cover = getCoverAsset(FEATURED.slug);

  return (
    <section
      aria-label="Anime spotlight"
      className="relative bg-night text-foam py-24 md:py-32 overflow-hidden"
      style={{ background: "radial-gradient(70% 60% at 15% 0%, rgba(181,140,255,0.12) 0%, rgba(13,11,20,0) 65%), var(--color-night)" }}
    >
      <div className="shell">
        <div className="flex items-end justify-between gap-6 mb-10 md:mb-14">
          <div>
            <span className="label text-violet block mb-2">Night screening — 02</span>
            <h2 className="display text-3xl md:text-4xl">Recently entered into the archive</h2>
          </div>
          <Link to="/anime" className="label text-muted-dark hover:text-foam transition-colors shrink-0 hidden sm:block">
            All {ANIME.length} titles →
          </Link>
        </div>

        <div className="grid md:grid-cols-12 gap-8 md:gap-10 items-end">
          {/* Sticky-ticket poster */}
          <div className="hidden md:block md:col-span-3">
            {poster && (
              <motion.div
                initial={reduced ? undefined : { opacity: 0, y: 24 }}
                whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="plate"
              >
                <img
                  src={poster.src}
                  srcSet={poster.srcSet}
                  sizes="(min-width: 768px) 22vw, 100vw"
                  width={poster.width}
                  height={poster.height}
                  alt={`Poster for ${FEATURED.title}`}
                  loading="lazy"
                  decoding="async"
                  className="w-full aspect-[2/3] object-cover"
                />
              </motion.div>
            )}
          </div>

          {/* Film still + title */}
          <div className="md:col-span-9">
            <Link to={`/anime/${FEATURED.slug}`} className="group block">
              {cover && (
                <div className="relative overflow-hidden border border-white/10 bg-ink">
                  <img
                    src={cover.src}
                    srcSet={cover.srcSet}
                    sizes="(min-width: 768px) 70vw, 100vw"
                    width={cover.width}
                    height={cover.height}
                    alt={`${FEATURED.title} key art`}
                    loading="lazy"
                    decoding="async"
                    className="w-full aspect-[16/6] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0"
                    style={{ background: "linear-gradient(180deg, rgba(13,11,20,0.05) 30%, rgba(13,11,20,0.92) 100%)" }}
                  />
                  <span className="absolute left-5 md:left-8 bottom-4 md:bottom-6 label text-violet">
                    {FEATURED.year} · {FEATURED.studio} · {FEATURED.episodes} episodes
                  </span>
                </div>
              )}

              <h3 className="display text-[10vw] md:text-[4.6vw] leading-[0.95] mt-6 md:-mt-2 md:relative md:z-10 max-w-3xl transition-colors duration-300 group-hover:text-violet">
                {FEATURED.title}
              </h3>
            </Link>

            <p className="text-body-dark text-[15px] md:text-base leading-relaxed max-w-2xl mt-5">
              {FEATURED.synopsis}
            </p>

            <div className="mt-8 pt-5 border-t border-white/10 flex flex-wrap gap-x-7 gap-y-2">
              {OTHERS.map((a) => (
                <Link
                  key={a.slug}
                  to={`/anime/${a.slug}`}
                  className="label inline-flex items-center min-h-11 text-muted-dark hover:text-foam transition-colors"
                >
                  {a.title}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
