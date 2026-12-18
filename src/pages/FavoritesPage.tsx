import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ANIME } from "../data/anime";
import { TRACKS } from "../data/music";
import { getCoverAsset, getPosterAsset } from "../lib/content";
import { usePageMeta } from "../hooks/usePageMeta";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { useIsDesktop } from "../hooks/useIsDesktop";
import { usePlayer } from "../contexts/usePlayer";
import TiltCard from "../components/TiltCard";

// Only real, provided data is shown. Openings, endings and character
// favorites are not in the brief, so they stay out rather than being
// filled with invented picks. Songs are limited to the tracks the brief
// explicitly tags (they carry a genre), the same honest rule as before.
export default function FavoritesPage() {
  usePageMeta({
    title: "Favorites — ZKR VERANO",
    description: "The anime and music Zakaria keeps coming back to.",
  });
  const reduced = useReducedMotion();
  const isDesktop = useIsDesktop();
  const player = usePlayer();
  const watchedAnime = ANIME.filter((a) => a.status === "WATCHED");
  const taggedTracks = TRACKS.filter((t) => t.genre);

  return (
    <section className="room-paper relative bg-cream text-inktext min-h-[80svh] overflow-hidden pt-32 md:pt-40 pb-24 md:pb-32">
      <div className="shell">
        {/* Header */}
        <div className="relative grid md:grid-cols-12 gap-6 items-end pb-8 md:pb-10 border-b border-inktext/15">
          <div className="md:col-span-8">
            <span className="label text-printred block mb-4">05 — Keepsake</span>
            <h1 className="display italic text-[17vw] md:text-[7.4vw] leading-[0.88]">My picks</h1>
          </div>
          <div className="md:col-span-4 md:text-right lg:pr-36">
            <p className="display text-2xl md:text-[1.7rem] leading-snug text-muted-light">
              Not a ranking — just what I keep coming back to.
            </p>
          </div>

          {/* Stamp seal */}
          <div
            aria-hidden="true"
            className="hidden lg:flex absolute right-0 -top-6 w-28 h-28 rounded-full border-2 border-printred/70 text-printred items-center justify-center text-center rotate-[9deg] select-none"
          >
            <div>
              <p className="label leading-tight text-[0.6875rem]">ZKR</p>
              <p className="display italic text-lg leading-none">keepsake</p>
              <p className="label leading-tight text-[0.625rem] mt-0.5">2026</p>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 pt-12 md:pt-16">
          {/* Anime */}
          <div className="lg:col-span-6">
            <h2 className="label text-printred pb-4 mb-1 border-b-2 border-inktext/80">
              Anime I return to
            </h2>
            <ul role="list">
              {watchedAnime.map((a, i) => {
                const cover = getCoverAsset(a.slug) ?? getPosterAsset(a.slug);
                return (
                  <motion.li
                    key={a.slug}
                    initial={reduced ? undefined : { opacity: 0, x: -12 }}
                    whileInView={reduced ? undefined : { opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.45, delay: (i % 8) * 0.03, ease: [0.23, 1, 0.32, 1] }}
                    className="border-b border-inktext/12"
                  >
                    <Link to={`/anime/${a.slug}`} className="group flex items-center gap-4 py-3.5">
                      <span className="label text-printred w-6 shrink-0 tabular transition-transform duration-300 group-hover:-translate-y-0.5">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="display italic text-[1.65rem] md:text-[2rem] leading-tight flex-1 min-w-0 truncate transition-colors duration-300 group-hover:text-printred">
                        {a.title}
                      </span>
                      {cover && isDesktop && (
                        <span
                          aria-hidden="true"
                          className="shrink-0 w-0 opacity-0 overflow-hidden transition-all duration-300 ease-out group-hover:w-14 group-hover:opacity-100"
                        >
                          <TiltCard className="w-14 aspect-[2/3] overflow-hidden plate" max={8}>
                            <img
                              src={cover.src}
                              srcSet={cover.srcSet}
                              sizes="56px"
                              alt=""
                              loading="lazy"
                              className="w-full h-full object-cover"
                            />
                          </TiltCard>
                        </span>
                      )}
                    </Link>
                  </motion.li>
                );
              })}
            </ul>
          </div>

          {/* Songs */}
          <div className="lg:col-span-5 lg:col-start-8">
            <div className="bg-paper border border-inktext/12 p-6 md:p-8">
              <h2 className="label text-printred pb-4 mb-1 border-b-2 border-inktext/80">
                Songs I keep playing
              </h2>
              <ul role="list">
                {taggedTracks.map((t, i) => {
                  const active = player.track?.slug === t.slug;
                  const playing = active && player.isPlaying;
                  return (
                    <motion.li
                      key={t.slug}
                      initial={reduced ? undefined : { opacity: 0, y: 10 }}
                      whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.5 }}
                      transition={{ duration: 0.45, delay: 0.1 + i * 0.06, ease: [0.23, 1, 0.32, 1] }}
                      className="border-b border-inktext/12 last:border-b-0"
                    >
                      <button
                        onClick={() => player.play(t.slug)}
                        className="group w-full flex items-center gap-4 py-4 text-left"
                        aria-label={playing ? `Pause ${t.title}` : `Play ${t.title}`}
                      >
                        <span
                          className={`shrink-0 w-11 h-11 rounded-full border flex items-center justify-center transition-colors ${
                            active
                              ? "border-coral bg-coral text-paper"
                              : "border-inktext/25 text-inktext group-hover:border-coral group-hover:text-coral"
                          }`}
                        >
                          {playing ? (
                            <svg width="12" height="12" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
                              <rect x="2" y="1" width="3.5" height="12" rx="0.8" />
                              <rect x="8.5" y="1" width="3.5" height="12" rx="0.8" />
                            </svg>
                          ) : (
                            <svg width="12" height="12" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
                              <path d="M3 1.5L12 7L3 12.5V1.5Z" />
                            </svg>
                          )}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span
                            className={`block font-sans font-semibold text-lg leading-tight truncate transition-colors ${
                              active ? "text-coral" : "group-hover:text-coral"
                            }`}
                          >
                            {t.title}
                          </span>
                          <span className="label text-muted-light mt-1 block truncate">
                            {t.artist !== "—" ? t.artist : "Unknown artist"}
                            {t.genre ? ` — ${t.genre}` : ""}
                          </span>
                        </span>
                      </button>
                    </motion.li>
                  );
                })}
              </ul>

              {taggedTracks.length > 0 && (
                <p className="text-[13px] leading-relaxed text-muted-light mt-5">
                  These are the tracks in the archive whose artist and genre are confirmed. The rest of
                  the{" "}
                  <Link to="/music" className="underline underline-offset-2 hover:text-printred">
                    full tracklist
                  </Link>{" "}
                  is on the music page.
                </p>
              )}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-1">
              <Link to="/music" className="hairline-draw label inline-flex items-center min-h-11 text-inktext hover:text-printred transition-colors">
                All {TRACKS.length} tracks →
              </Link>
              <Link to="/anime" className="hairline-draw label inline-flex items-center min-h-11 text-inktext hover:text-printred transition-colors">
                All {ANIME.length} anime →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
