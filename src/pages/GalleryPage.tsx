import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { GALLERY_CATEGORIES, GALLERY_ITEMS, type GalleryCategory } from "../lib/content";
import { usePageMeta } from "../hooks/usePageMeta";
import { useReducedMotion } from "../hooks/useReducedMotion";

export default function GalleryPage() {
  usePageMeta("Gallery — ZKR VERANO", "A visual archive of anime, wallpapers, and summer photos.");
  const reduced = useReducedMotion();
  const [filter, setFilter] = useState<GalleryCategory | "All">("All");
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);

  const items = filter === "All" ? GALLERY_ITEMS : GALLERY_ITEMS.filter((i) => i.category === filter);
  const viewerItem = viewerIndex !== null ? items[viewerIndex] : null;

  function go(delta: 1 | -1) {
    if (viewerIndex === null) return;
    setViewerIndex((viewerIndex + delta + items.length) % items.length);
  }

  useEffect(() => {
    if (viewerIndex === null) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setViewerIndex(null);
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "ArrowRight") go(1);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [viewerIndex, items.length]);

  return (
    <section className="relative pt-40 pb-32 bg-[var(--ink)] min-h-[80svh] overflow-hidden">
      <div className="px-6 md:px-12 mb-14 border-b border-[var(--foam)]/10 pb-8">
        <span className="font-mono text-[10px] tracking-[0.3em] text-[var(--ocean)]">04 — ARCHIVE</span>
        <h1 className="font-display italic text-[13vw] md:text-[5vw] leading-[0.9] text-[var(--foam)] mt-3">
          Visual archive
        </h1>
      </div>

      {GALLERY_CATEGORIES.length > 0 && (
        <div role="group" aria-label="Filter gallery by category" className="px-6 md:px-12 flex flex-wrap gap-x-8 gap-y-3 mb-16">
          {(["All", ...GALLERY_CATEGORIES] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              aria-pressed={filter === cat}
              data-active={filter === cat || undefined}
              className={`underline-draw font-mono text-[10px] tracking-[0.2em] pb-1 transition-colors duration-300 ${
                filter === cat ? "text-[var(--ocean)]" : "text-[var(--foam-dim)] hover:text-[var(--foam)]"
              }`}
            >
              {cat.toUpperCase()}
            </button>
          ))}
        </div>
      )}

      {items.length > 0 ? (
        // filmstrip — horizontal, cinematic, one continuous sequence
        // instead of a grid; the site's other horizontal-movement gesture
        // (see the Music "SHELF") reused here at a larger scale.
        <div className="flex gap-6 md:gap-10 overflow-x-auto pl-6 md:pl-12 pr-6 md:pr-12 pb-6 snap-x snap-mandatory [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          {items.map((item, i) => (
            <motion.button
              key={item.id}
              onClick={() => setViewerIndex(i)}
              className="group relative shrink-0 h-[52svh] md:h-[64svh] snap-start overflow-hidden"
              aria-label={`View ${item.alt} full screen`}
              initial={reduced ? undefined : { opacity: 0, y: 16 }}
              whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: (i % 6) * 0.06, ease: [0.16, 1, 0.3, 1] }}
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className="img-reveal h-full w-auto object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              <div
                className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 group-focus-visible:translate-y-0 transition-transform duration-500 ease-out"
                style={{ background: "linear-gradient(0deg, rgba(11,7,16,0.9) 30%, rgba(11,7,16,0) 100%)" }}
              >
                <span className="block font-mono text-[9px] tracking-[0.15em] text-[var(--foam-dim)]">
                  {item.category.toUpperCase()}
                </span>
                <span className="block font-display italic text-sm text-[var(--foam)] mt-1 capitalize">
                  {item.sourceTitle ?? item.alt}
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      ) : (
        <div className="px-6 md:px-12 border-t border-[var(--foam)]/10 py-20 flex flex-col items-start gap-3">
          <span className="font-mono text-[10px] tracking-[0.2em] text-[var(--foam-faint)]">
            {filter === "All" ? "ALL CATEGORIES" : filter.toUpperCase()}
          </span>
          <p className="font-display italic text-2xl md:text-3xl text-[var(--foam-dim)]">
            No images archived here yet.
          </p>
        </div>
      )}

      <AnimatePresence>
        {viewerItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-[var(--ink)]/97 flex items-center justify-center p-6"
            onClick={() => setViewerIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Full-screen image viewer"
          >
            <img
              src={viewerItem.src}
              alt={viewerItem.alt}
              className="max-w-full max-h-full object-contain"
              onClick={(e) => e.stopPropagation()}
            />
            <div
              className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
              onClick={(e) => e.stopPropagation()}
            >
              <span className="font-mono text-[10px] tracking-[0.15em] text-[var(--foam-dim)] capitalize">
                {viewerItem.sourceTitle ?? viewerItem.alt}
              </span>
              {viewerItem.sourceSlug && (
                <Link
                  to={`/anime/${viewerItem.sourceSlug}`}
                  className="underline-draw font-mono text-[9px] tracking-[0.2em] text-[var(--violet)]"
                >
                  VIEW {viewerItem.sourceTitle?.toUpperCase()} →
                </Link>
              )}
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                go(-1);
              }}
              className="underline-draw absolute left-6 top-1/2 -translate-y-1/2 font-mono text-xs tracking-[0.2em] text-[var(--foam)]"
              aria-label="Previous image"
            >
              ← PREV
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                go(1);
              }}
              className="underline-draw absolute right-6 top-1/2 -translate-y-1/2 font-mono text-xs tracking-[0.2em] text-[var(--foam)]"
              aria-label="Next image"
            >
              NEXT →
            </button>
            <button
              onClick={() => setViewerIndex(null)}
              className="underline-draw absolute top-6 right-6 font-mono text-xs tracking-[0.2em] text-[var(--foam)]"
              aria-label="Close viewer"
            >
              CLOSE
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
