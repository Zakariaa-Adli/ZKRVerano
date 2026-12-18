import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ANIME, getAnimeBySlug } from "../data/anime";
import { getAnimeCover, getCoverAsset, getPosterAsset } from "../lib/content";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { usePageMeta } from "../hooks/usePageMeta";

const FEATURED = getAnimeBySlug("frieren") ?? ANIME[0];

/**
 * Anime — Night Screening.
 * Midnight base, projector violet. A featured film still, a working genre
 * filter derived only from real tags, and a poster wall of soft-shadowed
 * plates that lift on hover.
 */
export default function AnimeCollection() {
  usePageMeta({
    title: "Anime — ZKR VERANO",
    description:
      "The anime Zakaria has watched, kept as a night-screening archive: posters, studios, episodes and synopses.",
  });
  const reduced = useReducedMotion();
  const [filter, setFilter] = useState<string>("All");

  const genres = useMemo(() => {
    const set = new Set<string>();
    for (const a of ANIME) set.add(a.genre.split("/")[0].trim());
    return ["All", ...Array.from(set)];
  }, []);

  const items = filter === "All" ? ANIME : ANIME.filter((a) => a.genre.split("/")[0].trim() === filter);
  const featuredCover = getCoverAsset(FEATURED.slug);
  const featuredPoster = getPosterAsset(FEATURED.slug);
  const showFeatured = filter === "All";

  return (
    <section
      className="relative min-h-[80svh] bg-night text-foam pt-32 md:pt-40 pb-24 md:pb-32"
      style={{ background: "radial-gradient(60% 40% at 10% 0%, rgba(181,140,255,0.13) 0%, rgba(13,11,20,0) 70%), var(--color-night)" }}
    >
      <div className="shell">
        {/* Header */}
        <div className="grid md:grid-cols-12 gap-6 items-end pb-10 md:pb-14 border-b border-white/12">
          <div className="md:col-span-8">
            <span className="label text-violet block mb-4">02 — Night screening</span>
            <h1 className="display text-[13vw] md:text-[6.4vw] leading-[0.9]">
              The stories
              <br />I entered
            </h1>
          </div>
          <div className="md:col-span-4 md:text-right">
            <p className="display italic text-6xl md:text-7xl leading-none text-violet">{ANIME.length}</p>
            <p className="label text-muted-dark mt-2">titles, all watched</p>
            <p className="text-body-dark text-[15px] leading-relaxed mt-4 max-w-xs md:ml-auto">
              The cinema room of the archive. Every poster is a title I finished, marked honestly.
            </p>
          </div>
        </div>

        {/* Genre filter */}
        <div role="group" aria-label="Filter anime by genre" className="flex flex-wrap gap-2 md:gap-2.5 pt-7 pb-12">
          {genres.map((g) => {
            const active = filter === g;
            return (
              <button
                key={g}
                onClick={() => setFilter(g)}
                aria-pressed={active}
                className={`label inline-flex items-center min-h-11 rounded-full px-4 py-2 border transition-colors duration-200 ${
                  active
                    ? "bg-violet text-night border-violet"
                    : "border-white/15 text-muted-dark hover:text-foam hover:border-white/40"
                }`}
              >
                {g}
              </button>
            );
          })}
        </div>

        {/* Featured film still */}
        {showFeatured && (
          <div className="mb-16 md:mb-24">
            <Link to={`/anime/${FEATURED.slug}`} className="group grid md:grid-cols-12 gap-6 md:gap-8 items-start">
              {featuredCover ? (
                <div className="md:col-span-8 relative overflow-hidden border border-white/10 bg-ink">
                  <img
                    src={featuredCover.src}
                    srcSet={featuredCover.srcSet}
                    sizes="(min-width: 768px) 75vw, 100vw"
                    width={featuredCover.width}
                    height={featuredCover.height}
                    alt={`${FEATURED.title} key art`}
                    decoding="async"
                    className="w-full aspect-[16/7] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0"
                    style={{ background: "linear-gradient(180deg, rgba(13,11,20,0) 28%, rgba(13,11,20,0.55) 62%, rgba(13,11,20,0.96) 100%)" }}
                  />
                  <div className="absolute left-5 md:left-8 bottom-4 md:bottom-6">
                    <span className="label text-violet block mb-1">Now screening</span>
                    <span className="display text-3xl md:text-5xl leading-none">
                      {FEATURED.title}
                    </span>
                  </div>
                </div>
              ) : (
                <div className="md:col-span-8 aspect-[16/7] bg-ink-2" />
              )}
              <div className="md:col-span-4">
                <div className="flex items-start gap-5">
                  {featuredPoster && (
                    <img
                      src={featuredPoster.src}
                      srcSet={featuredPoster.srcSet}
                      width={featuredPoster.width}
                      height={featuredPoster.height}
                      alt={`Poster for ${FEATURED.title}`}
                      loading="lazy"
                      decoding="async"
                      className="hidden md:block w-24 lg:w-28 shrink-0 aspect-[2/3] object-cover plate -rotate-1"
                    />
                  )}
                  <div>
                    <p className="label text-muted-dark">
                      {FEATURED.year} · {FEATURED.studio}
                      <br />
                      {FEATURED.episodes} episodes · {FEATURED.genre}
                    </p>
                    <p className="display italic text-xl lg:text-2xl leading-tight mt-3">{FEATURED.title}</p>
                  </div>
                </div>
                <p className="text-body-dark text-[15px] leading-relaxed mt-4">{FEATURED.synopsis}</p>
                <span className="inline-block mt-4 label text-violet">
                  <span className="hairline-draw">Open the entry</span> →
                </span>
              </div>
            </Link>
          </div>
        )}

        {/* Poster wall */}
        <ul role="list" className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-x-5 md:gap-x-7 gap-y-10 md:gap-y-14">
          {items.map((entry, i) => {
            const poster = getPosterAsset(entry.slug);
            const cover = getAnimeCover(entry.slug);
            return (
              <motion.li
                key={entry.slug}
                initial={reduced ? undefined : { opacity: 0, y: 18 }}
                animate={reduced ? undefined : { opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: (i % 8) * 0.035, ease: [0.23, 1, 0.32, 1] }}
              >
                <Link to={`/anime/${entry.slug}`} className="group block">
                  <div className="relative aspect-[2/3] overflow-hidden bg-ink-2 plate transition-transform duration-300 ease-[var(--ease-out)] group-hover:-translate-y-1">
                    {poster ? (
                      <img
                        src={poster.src}
                        srcSet={poster.srcSet}
                        sizes="(min-width: 1280px) 22vw, (min-width: 768px) 30vw, 46vw"
                        width={poster.width}
                        height={poster.height}
                        alt={`Poster for ${entry.title}`}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                    ) : cover ? (
                      <img
                        src={cover}
                        alt={`Key art for ${entry.title}`}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-end p-4">
                        <span className="w-[3px] h-10 bg-violet" aria-hidden="true" />
                      </div>
                    )}
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      style={{ boxShadow: "inset 0 0 0 1px var(--color-violet)" }}
                    />
                  </div>

                  <div className="mt-3.5 flex items-baseline gap-2.5">
                    <span className="label text-violet tabular">{String(i + 1).padStart(2, "0")}</span>
                    <span className="h-px flex-1 bg-white/10 self-center" aria-hidden="true" />
                    <span className="label text-muted-dark">{entry.year ?? "—"}</span>
                  </div>

                  <h2 className="display text-[1.5rem] md:text-[1.65rem] leading-[1.05] mt-1.5 transition-colors duration-300 group-hover:text-violet">
                    <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat transition-[background-size] duration-300 group-hover:bg-[length:100%_1px]">
                      {entry.title}
                    </span>
                  </h2>

                  <p className="label text-muted-dark mt-2 normal-case tracking-[0.06em]">
                    {[entry.genre, entry.studio, entry.episodes ? `${entry.episodes} eps` : null]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                </Link>
              </motion.li>
            );
          })}
        </ul>

        {items.length === 0 && (
          <p className="display italic text-2xl text-body-dark py-16">Nothing in this genre yet.</p>
        )}
      </div>
    </section>
  );
}
