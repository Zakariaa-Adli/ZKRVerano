import { Link, useParams } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { getAnimeBySlug, getRelatedAnime, ANIME } from "../data/anime";
import { getCoverAsset, getPosterAsset, getGalleryAssets } from "../lib/content";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { usePageMeta } from "../hooks/usePageMeta";
import NotesSystem from "../components/NotesSystem";
import EncyclopediaSection from "../components/EncyclopediaSection";
import ReadingProgress from "../components/ReadingProgress";
import { getEncyclopedia } from "../data/animeEncyclopedia";

/**
 * Anime detail — Screening notes.
 * A graded, wide cover still; the title sits on its lower edge. Below it,
 * a sticky poster rail with the verified facts and an on-this-page index,
 * next to a readable column: synopsis, Archive Record, Notes, fragments,
 * related titles and prev/next.
 */
export default function AnimeDetail() {
  const { slug } = useParams();
  const entry = slug ? getAnimeBySlug(slug) : undefined;
  const reduced = useReducedMotion();
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const coverScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const coverOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.45]);

  const coverMeta = entry ? getCoverAsset(entry.slug) : undefined;

  usePageMeta({
    title: entry ? `${entry.title} — ZKR VERANO` : "Not Found — ZKR VERANO",
    description: entry
      ? `${entry.title} (${entry.genre}${entry.year ? `, ${entry.year}` : ""}) — an entry in Zakaria's personal anime archive.`
      : "This anime entry is not part of the ZKR VERANO archive.",
    image: coverMeta?.src,
    imageAlt: entry ? `${entry.title} key art` : undefined,
    imageWidth: coverMeta?.width,
    imageHeight: coverMeta?.height,
    type: entry ? "article" : "website",
    noindex: !entry,
  });

  if (!entry) {
    return (
      <section className="relative min-h-[70svh] bg-night text-foam px-6 pt-44 pb-32">
        <div className="shell">
          <p className="display italic text-3xl mb-6">This archive entry doesn&rsquo;t exist.</p>
          <Link to="/anime" className="label text-muted-dark hover:text-foam">
            ← Back to Night screening
          </Link>
        </div>
      </section>
    );
  }

  const index = ANIME.findIndex((a) => a.slug === entry.slug);
  const prev = ANIME[(index - 1 + ANIME.length) % ANIME.length];
  const next = ANIME[(index + 1) % ANIME.length];
  const cover = getCoverAsset(entry.slug);
  const poster = getPosterAsset(entry.slug);
  const gallery = getGalleryAssets(entry.slug);
  const related = getRelatedAnime(entry.slug);
  const encyclopedia = getEncyclopedia(entry.slug);
  const synopsis = entry.synopsis ?? encyclopedia?.synopsis;
  const prevPoster = getPosterAsset(prev.slug);
  const nextPoster = getPosterAsset(next.slug);

  const facts: { label: string; value: string }[] = [
    entry.year ? { label: "Year", value: String(entry.year) } : null,
    entry.studio ? { label: "Studio", value: entry.studio } : null,
    entry.episodes ? { label: "Episodes", value: String(entry.episodes) } : null,
    { label: "Genre", value: entry.genre },
    entry.status === "WATCHED" ? { label: "Status", value: "Watched — completed" } : { label: "Status", value: "Exploring" },
    entry.originalTitle ? { label: "Original title", value: entry.originalTitle } : null,
    entry.source ? { label: "Source", value: entry.source } : null,
    entry.rating ? { label: "Personal rating", value: `${entry.rating.value} / ${entry.rating.outOf}` } : null,
  ].filter((f): f is { label: string; value: string } => f !== null);

  const sections = [
    synopsis ? { id: "story", label: "Premise" } : null,
    encyclopedia ? { id: "archive-record", label: "Archive record" } : null,
    { id: "notes", label: "Notes" },
    entry.charactersOfNote?.length ? { id: "characters", label: "Characters" } : null,
    gallery.length > 0 ? { id: "gallery", label: "Fragments" } : null,
    related.length > 0 ? { id: "related", label: "Related" } : null,
  ].filter((s): s is { id: string; label: string } => s !== null);

  return (
    <section className="relative bg-night text-foam">
      <ReadingProgress color="var(--color-violet)" />

      {/* Wide cover still with the title on its lower edge */}
      <div ref={heroRef} className="relative h-[56svh] md:h-[68svh] min-h-[380px] w-full overflow-hidden bg-ink">
        {cover ? (
          <motion.img
            src={cover.src}
            srcSet={cover.srcSet}
            sizes="(min-width: 640px) 85vw, 95vw"
            alt={`${entry.title} key art`}
            fetchPriority="high"
            decoding="async"
            style={reduced ? undefined : { scale: coverScale, opacity: coverOpacity }}
            className="absolute inset-0 w-full h-full object-cover object-center max-w-full"
          />
        ) : (
          <div className="absolute inset-0 bg-ink-2" />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(13,11,20,0.72) 0%, rgba(13,11,20,0.14) 32%, rgba(13,11,20,0.55) 62%, rgba(13,11,20,0.97) 88%, rgba(13,11,20,1) 100%)",
          }}
        />

        <div className="absolute inset-x-0 bottom-0">
          <div className="shell pb-9 md:pb-12">
            <Link to="/anime" className="label inline-flex items-center min-h-11 text-foam/80 hover:text-violet transition-colors">
              ← Night screening
            </Link>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 label text-violet mt-6">
              <span className="tabular">
                Entry {String(index + 1).padStart(2, "0")} / {String(ANIME.length).padStart(2, "0")}
              </span>
              <span className="text-foam/35" aria-hidden="true">
                /
              </span>
              <span>{entry.genre}</span>
            </div>
            <motion.h1
              initial={reduced ? undefined : { clipPath: "inset(0 0 100% 0)" }}
              animate={reduced ? undefined : { clipPath: "inset(0 0 0% 0)" }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="display text-[12.5vw] md:text-[6.4vw] leading-[0.9] mt-3 max-w-5xl"
            >
              {entry.title}
            </motion.h1>
          </div>
        </div>
      </div>

      <div className="shell pb-24 md:pb-32">
        <div className="grid lg:grid-cols-[250px_minmax(0,1fr)] gap-10 lg:gap-20 pt-10 md:pt-14">
          {/* Sticky rail */}
          <aside className="lg:sticky lg:top-24 lg:self-start space-y-8">
            {poster && (
              <img
                src={poster.src}
                srcSet={poster.srcSet}
                sizes="250px"
                width={poster.width}
                height={poster.height}
                alt={`Poster for ${entry.title}`}
                className="w-36 md:w-full max-w-[250px] aspect-[2/3] object-cover plate -rotate-1"
              />
            )}

            <dl className="border-t border-white/12 pt-5 space-y-3.5">
              {facts.map((f) => (
                <div key={f.label}>
                  <dt className="label text-muted-dark">{f.label}</dt>
                  <dd className="text-[15px] leading-snug mt-0.5 text-foam">{f.value}</dd>
                </div>
              ))}
            </dl>

            <nav aria-label="Sections on this page" className="hidden lg:block border-t border-white/12 pt-5">
              <span className="label text-muted-dark block mb-3">On this page</span>
              <ul className="space-y-2">
                {sections.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className="label inline-block py-1 text-body-dark hover:text-violet transition-colors">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          <div className="min-w-0">
            {/* Mobile section chips */}
            <nav aria-label="Sections on this page" className="lg:hidden flex flex-wrap gap-x-5 gap-y-2 mb-10">
              {sections.map((s) => (
                <a key={s.id} href={`#${s.id}`} className="label inline-flex items-center min-h-11 text-body-dark hover:text-violet transition-colors">
                  {s.label}
                </a>
              ))}
            </nav>

            {/* Premise */}
            {synopsis && (
              <div id="story" className="scroll-mt-28">
                <p className="display text-[6.4vw] md:text-[2rem] leading-[1.3] max-w-3xl text-foam">{synopsis}</p>
                {entry.altTitles && entry.altTitles.length > 0 && (
                  <p className="label text-muted-dark mt-7 normal-case tracking-[0.05em]">
                    Also known as: {entry.altTitles.join(" · ")}
                  </p>
                )}
                <p className="text-sm leading-relaxed text-muted-dark mt-6 max-w-2xl border-l border-violet/60 pl-4">
                  Marked as watched. No personal watch date{entry.rating ? "" : ", rating"}, characters or notes are
                  recorded for this title yet — shown honestly rather than invented.
                </p>
              </div>
            )}

            {/* Archive Record — researched facts and a general reading */}
            {encyclopedia && (
              <div id="archive-record" className="mt-20 md:mt-28 scroll-mt-28">
                <EncyclopediaSection entry={encyclopedia} />
              </div>
            )}

            {/* Personal notes */}
            <div id="notes" className="mt-20 md:mt-28 scroll-mt-28">
              <NotesSystem notes={entry.notes} />
            </div>

            {entry.charactersOfNote && entry.charactersOfNote.length > 0 && (
              <div id="characters" className="mt-20 md:mt-28 scroll-mt-28">
                <div className="flex items-baseline justify-between mb-8 pb-4 border-b border-white/12">
                  <span className="label text-violet">Characters</span>
                  <span className="label text-muted-dark">That left an impression</span>
                </div>
                <ul role="list" className="space-y-6">
                  {entry.charactersOfNote.map((c) => (
                    <li key={c.name}>
                      <span className="display text-xl">{c.name}</span>
                      <p className="text-[15px] text-body-dark mt-1 max-w-2xl leading-relaxed">{c.note}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Gallery — a clean two-column magazine grid */}
            {gallery.length > 0 && (
              <div id="gallery" className="mt-20 md:mt-28 scroll-mt-28">
                <div className="flex items-baseline justify-between mb-8 pb-4 border-b border-white/12">
                  <span className="label text-violet">Fragments</span>
                  <span className="label text-muted-dark">
                    {gallery.length} image{gallery.length === 1 ? "" : "s"}
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-7">
                  {gallery.map((asset, i) => (
                    <figure key={asset.src} className="group">
                      <div className="overflow-hidden bg-ink-2 border border-white/8">
                        <img
                          src={asset.src}
                          srcSet={asset.srcSet}
                          sizes="(min-width: 640px) 34vw, 92vw"
                          width={asset.width}
                          height={asset.height}
                          alt={`${entry.title} — fragment ${i + 1}`}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-auto object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                        />
                      </div>
                      <figcaption className="label text-muted-dark mt-2.5">
                        Fragment {String(i + 1).padStart(2, "0")}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            )}

            {related.length > 0 && (
              <div id="related" className="mt-20 md:mt-28 scroll-mt-28">
                <div className="flex items-baseline justify-between mb-8 pb-4 border-b border-white/12">
                  <span className="label text-violet">Related in the archive</span>
                  <span className="label text-muted-dark">Shares a genre</span>
                </div>
                <ul role="list" className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  {related.map((r) => {
                    const rp = getPosterAsset(r.slug);
                    return (
                      <li key={r.slug}>
                        <Link to={`/anime/${r.slug}`} className="group flex items-center gap-4">
                          {rp && (
                            <img
                              src={rp.src}
                              srcSet={rp.srcSet}
                              width={rp.width}
                              height={rp.height}
                              alt=""
                              loading="lazy"
                              decoding="async"
                              className="w-14 aspect-[2/3] object-cover shrink-0 plate transition-transform duration-300 group-hover:-translate-y-0.5"
                            />
                          )}
                          <span className="min-w-0">
                            <span className="block display text-lg leading-tight transition-colors group-hover:text-violet">
                              {r.title}
                            </span>
                            <span className="block label text-muted-dark mt-1 normal-case tracking-[0.05em]">
                              {r.genre}
                            </span>
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}

            {/* Prev / Next */}
            <nav aria-label="Previous and next anime" className="grid sm:grid-cols-2 gap-4 mt-24 pt-8 border-t border-white/12">
              <Link
                to={`/anime/${prev.slug}`}
                className="group flex items-center gap-4 p-4 border border-white/10 hover:border-violet/60 transition-colors"
              >
                {prevPoster && (
                  <img
                    src={prevPoster.src}
                    srcSet={prevPoster.srcSet}
                    width={prevPoster.width}
                    height={prevPoster.height}
                    alt=""
                    loading="lazy"
                    className="w-12 aspect-[2/3] object-cover shrink-0"
                  />
                )}
                <span className="min-w-0">
                  <span className="label text-muted-dark block">← Previous</span>
                  <span className="block display text-xl leading-tight mt-1 truncate group-hover:text-violet transition-colors">
                    {prev.title}
                  </span>
                </span>
              </Link>
              <Link
                to={`/anime/${next.slug}`}
                className="group flex items-center gap-4 p-4 border border-white/10 hover:border-violet/60 transition-colors sm:flex-row-reverse sm:text-right"
              >
                {nextPoster && (
                  <img
                    src={nextPoster.src}
                    srcSet={nextPoster.srcSet}
                    width={nextPoster.width}
                    height={nextPoster.height}
                    alt=""
                    loading="lazy"
                    className="w-12 aspect-[2/3] object-cover shrink-0"
                  />
                )}
                <span className="min-w-0">
                  <span className="label text-muted-dark block">Next →</span>
                  <span className="block display text-xl leading-tight mt-1 truncate group-hover:text-violet transition-colors">
                    {next.title}
                  </span>
                </span>
              </Link>
            </nav>
          </div>
        </div>
      </div>
    </section>
  );
}
