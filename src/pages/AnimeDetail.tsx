import { Link, useParams } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { getAnimeBySlug, getRelatedAnime, ANIME } from "../data/anime";
import { getAnimeCover, getAnimePoster, getAnimeGallery } from "../lib/content";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { usePageMeta } from "../hooks/usePageMeta";
import NotesSystem from "../components/NotesSystem";
import EncyclopediaSection from "../components/EncyclopediaSection";
import ReadingProgress from "../components/ReadingProgress";
import { getEncyclopedia } from "../data/animeEncyclopedia";

// Slight, alternating rotation/offset per fragment — an asymmetric
// scattering instead of a grid. Deterministic (index-based), not random,
// so layout doesn't jump between renders.
const FRAGMENT_TRANSFORM = [
  { rotate: -2, translate: "0" },
  { rotate: 1.5, translate: "6%" },
  { rotate: -1, translate: "-4%" },
  { rotate: 2, translate: "3%" },
  { rotate: -1.5, translate: "-2%" },
];

export default function AnimeDetail() {
  const { slug } = useParams();
  const entry = slug ? getAnimeBySlug(slug) : undefined;
  const reduced = useReducedMotion();
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const coverScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const coverOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.3]);

  usePageMeta(
    entry ? `${entry.title} — ZKR VERANO` : "Not Found — ZKR VERANO",
    entry ? `${entry.title} (${entry.genre}) — an entry in Zakaria's personal anime archive.` : undefined
  );

  if (!entry) {
    return (
      <section className="relative px-6 md:px-12 pt-44 pb-32 min-h-[70svh] bg-[var(--ink)]">
        <p className="font-display italic text-2xl text-[var(--foam)] mb-6">
          This archive entry doesn't exist.
        </p>
        <Link to="/anime" className="underline-draw font-mono text-[11px] tracking-[0.2em] text-[var(--foam-dim)]">
          ← BACK TO ARCHIVE
        </Link>
      </section>
    );
  }

  const index = ANIME.findIndex((a) => a.slug === entry.slug);
  const prev = ANIME[(index - 1 + ANIME.length) % ANIME.length];
  const next = ANIME[(index + 1) % ANIME.length];
  const cover = getAnimeCover(entry.slug);
  const poster = getAnimePoster(entry.slug);
  const gallery = getAnimeGallery(entry.slug);
  const related = getRelatedAnime(entry.slug);
  const encyclopedia = getEncyclopedia(entry.slug);

  return (
    <section className="relative bg-[var(--ink)]">
      <ReadingProgress color="var(--violet)" />
      {/* immersive cover — the environment, not a card, with a real
          parallax-scale as you scroll past it */}
      <div ref={heroRef} className="relative h-[85svh] w-full overflow-hidden">
        {cover ? (
          <motion.img
            src={cover}
            alt=""
            aria-hidden="true"
            style={reduced ? undefined : { scale: coverScale, opacity: coverOpacity }}
            className="absolute inset-0 w-full h-full object-cover"
          />
        ) : (
          <div className="absolute inset-0 bg-[var(--ink-deep)]" />
        )}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(11,7,16,0.35) 0%, rgba(11,7,16,0.15) 45%, rgba(11,7,16,0.55) 75%, rgba(11,7,16,0.98) 100%)",
          }}
        />

        <div className="relative h-full flex flex-col justify-end px-6 md:px-12 pb-16">
          <Link to="/anime" className="underline-draw font-mono text-[11px] tracking-[0.2em] text-[var(--foam-dim)] w-fit mb-10">
            ← BACK TO ARCHIVE
          </Link>
          <span className="font-mono text-[10px] tracking-[0.3em] text-[var(--violet)]">
            ENTRY {String(index + 1).padStart(2, "0")} / {String(ANIME.length).padStart(2, "0")}
          </span>
          <motion.h1
            initial={reduced ? undefined : { clipPath: "inset(0 0 100% 0)" }}
            animate={reduced ? undefined : { clipPath: "inset(0 0 0% 0)" }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="font-display italic text-[13vw] md:text-[6.5vw] leading-[0.92] text-[var(--foam)] mt-4 max-w-4xl"
          >
            {entry.title}
          </motion.h1>
        </div>
      </div>

      <div className="px-6 md:px-12 pb-32">
        {/* poster — an editorial object, offset from the grid, floating
            over the space between the cover and the metadata */}
        <div className="flex flex-col md:flex-row gap-10 md:gap-16 -mt-24 md:-mt-32 relative z-10">
          {poster && (
            <div className="w-40 md:w-56 shrink-0 -rotate-2 shadow-2xl">
              <img src={poster} alt="" className="img-reveal w-full aspect-[2/3] object-cover" />
            </div>
          )}

          <div className={`flex-1 flex flex-col justify-end ${poster ? "" : "pt-4"}`}>
            <div className="flex flex-wrap gap-x-10 gap-y-3 font-mono text-[11px] tracking-[0.15em] text-[var(--foam-dim)]">
              <div>
                <span className="block text-[var(--foam-faint)]">GENRE</span>
                <span>{entry.genre}</span>
              </div>
              {entry.year && (
                <div>
                  <span className="block text-[var(--foam-faint)]">YEAR</span>
                  <span>{entry.year}</span>
                </div>
              )}
              <div>
                <span className="block text-[var(--foam-faint)]">STATUS</span>
                <span className={entry.status === "WATCHED" ? "text-[var(--gold)]" : "text-[var(--coral)]"}>
                  {entry.status}
                </span>
              </div>
              {entry.rating && (
                <div>
                  <span className="block text-[var(--foam-faint)]">PERSONAL RATING</span>
                  <span className="text-[var(--gold)]">
                    {entry.rating.value} / {entry.rating.outOf}
                  </span>
                </div>
              )}
            </div>
            <p className="font-mono text-[10px] tracking-[0.15em] text-[var(--foam-faint)] mt-10 max-w-md">
              No personal watch date{entry.rating ? "" : " or rating"} is
              recorded for this title yet — shown honestly rather than
              invented. See the Archive Record below for verified facts.
            </p>
          </div>
        </div>

        {/* on-this-page nav — only lists sections that actually exist */}
        <nav
          aria-label="Sections on this page"
          className="flex flex-wrap gap-x-6 gap-y-2 mt-14 pt-6 border-t border-[var(--foam)]/10 font-mono text-[9px] tracking-[0.15em]"
        >
          {encyclopedia && (
            <a href="#archive-record" className="underline-draw text-[var(--foam-dim)] hover:text-[var(--ocean)]">
              ARCHIVE RECORD
            </a>
          )}
          <a href="#notes" className="underline-draw text-[var(--foam-dim)] hover:text-[var(--violet)]">
            NOTES
          </a>
          {entry.charactersOfNote && entry.charactersOfNote.length > 0 && (
            <a href="#characters" className="underline-draw text-[var(--foam-dim)] hover:text-[var(--foam)]">
              CHARACTERS
            </a>
          )}
          {gallery.length > 0 && (
            <a href="#gallery" className="underline-draw text-[var(--foam-dim)] hover:text-[var(--foam)]">
              GALLERY
            </a>
          )}
          {related.length > 0 && (
            <a href="#related" className="underline-draw text-[var(--foam-dim)] hover:text-[var(--violet)]">
              RELATED
            </a>
          )}
        </nav>

        {/* factual reference content — studio, director, source material,
            setting, documented reception. Researched, not personal. */}
        {encyclopedia && (
          <div id="archive-record" className="mt-24 md:mt-32 max-w-3xl scroll-mt-28">
            <EncyclopediaSection entry={encyclopedia} />
          </div>
        )}

        {/* the knowledge base — every category always shows as part of
            the structure; filled ones are expandable, empty ones are
            labeled honestly. See NotesSystem.tsx. */}
        <div id="notes" className="mt-24 md:mt-32 max-w-3xl scroll-mt-28">
          <NotesSystem notes={entry.notes} />
        </div>

        {entry.charactersOfNote && entry.charactersOfNote.length > 0 && (
          <div id="characters" className="mt-20 scroll-mt-28">
            <span className="font-mono text-[10px] tracking-[0.3em] text-[var(--foam-faint)] block mb-8 pb-4 border-b border-[var(--foam)]/10">
              CHARACTERS THAT LEFT AN IMPRESSION
            </span>
            <ul role="list" className="space-y-6">
              {entry.charactersOfNote.map((c) => (
                <li key={c.name}>
                  <span className="font-display italic text-lg text-[var(--foam)]">{c.name}</span>
                  <p className="text-sm text-[var(--foam-dim)] mt-1 max-w-2xl">{c.note}</p>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* gallery — scattered fragments, not a grid */}
        {gallery.length > 0 && (
          <div id="gallery" className="mt-28 md:mt-36 scroll-mt-28">
            <span className="font-mono text-[10px] tracking-[0.3em] text-[var(--foam-faint)] block mb-14 pb-4 border-b border-[var(--foam)]/10">
              FRAGMENTS
            </span>
            <div className="flex flex-wrap gap-8 md:gap-14 justify-center">
              {gallery.map((src, i) => {
                const t = FRAGMENT_TRANSFORM[i % FRAGMENT_TRANSFORM.length];
                return (
                  <motion.img
                    key={src}
                    src={src}
                    alt=""
                    initial={reduced ? undefined : { opacity: 0, y: 24 }}
                    whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.7, delay: (i % 4) * 0.08, ease: [0.16, 1, 0.3, 1] }}
                    style={
                      reduced
                        ? { width: "min(340px, 42vw)" }
                        : {
                            width: "min(340px, 42vw)",
                            transform: `rotate(${t.rotate}deg) translateX(${t.translate})`,
                          }
                    }
                    className="object-cover"
                  />
                );
              })}
            </div>
          </div>
        )}

        {related.length > 0 && (
          <div id="related" className="mt-28 scroll-mt-28">
            <span className="font-mono text-[10px] tracking-[0.3em] text-[var(--foam-faint)] block mb-8 pb-4 border-b border-[var(--foam)]/10">
              RELATED IN THE ARCHIVE
            </span>
            <ul role="list" className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link to={`/anime/${r.slug}`} className="underline-draw group block">
                    <span className="font-display italic text-lg text-[var(--foam)] group-hover:text-[var(--violet)] transition-colors">
                      {r.title}
                    </span>
                    <span className="block font-mono text-[10px] tracking-[0.15em] text-[var(--foam-dim)] mt-1">
                      {r.genre}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="flex items-center justify-between mt-28 pt-8 border-t border-[var(--foam)]/10">
          <Link to={`/anime/${prev.slug}`} className="underline-draw font-mono text-[10px] tracking-[0.15em] text-[var(--foam-dim)]">
            ← {prev.title}
          </Link>
          <Link to={`/anime/${next.slug}`} className="underline-draw font-mono text-[10px] tracking-[0.15em] text-[var(--foam-dim)]">
            {next.title} →
          </Link>
        </div>
      </div>
    </section>
  );
}
