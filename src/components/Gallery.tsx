import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CATEGORIES, GALLERY_ITEMS, type GalleryCategory } from "../data/gallery";

// Varying spans give the grid an editorial, non-uniform rhythm once real
// images exist — cycles through a few shapes rather than a strict masonry lib.
const SPANS = [
  "row-span-2",
  "row-span-1",
  "row-span-1",
  "row-span-2",
  "row-span-1",
];

export default function Gallery() {
  const [filter, setFilter] = useState<GalleryCategory | "All">("All");
  const [viewer, setViewer] = useState<string | null>(null);

  const items =
    filter === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((i) => i.category === filter);

  return (
    <section
      id="gallery"
      aria-label="Gallery"
      className="relative px-6 md:px-10 py-28 md:py-36 bg-[var(--ink)]"
    >
      <div className="mb-10">
        <span className="font-mono text-[11px] tracking-[0.25em] text-[var(--ocean)]">
          ARCHIVE — 04
        </span>
        <h2 className="font-display italic text-[13vw] md:text-[5.5vw] leading-[0.9] text-[var(--foam)] mt-3">
          VISUAL ARCHIVE
        </h2>
      </div>

      <div
        role="group"
        aria-label="Filter gallery by category"
        className="flex flex-wrap gap-3 mb-14"
      >
        {(["All", ...CATEGORIES] as const).map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            aria-pressed={filter === cat}
            className={`font-mono text-[10px] md:text-xs tracking-[0.15em] px-4 py-2 rounded-full border transition-colors duration-300 ${
              filter === cat
                ? "border-[var(--gold)] text-[var(--gold)] bg-[var(--gold)]/5"
                : "border-[var(--foam)]/15 text-[var(--foam-dim)] hover:border-[var(--foam)]/40"
            }`}
          >
            {cat.toUpperCase()}
          </button>
        ))}
      </div>

      {items.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[160px] md:auto-rows-[220px] gap-4 md:gap-6">
          {items.map((item, i) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
              className={SPANS[i % SPANS.length]}
            >
              <button
                onClick={() => setViewer(item.src)}
                className="w-full h-full block overflow-hidden rounded-lg"
                aria-label={`View ${item.alt} full screen`}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </button>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="border border-dashed border-[var(--foam)]/12 rounded-xl py-20 flex flex-col items-center justify-center gap-3 text-center">
          <span className="font-mono text-[10px] tracking-[0.2em] text-[var(--foam-dim)]/60">
            {filter === "All" ? "ALL CATEGORIES" : filter.toUpperCase()}
          </span>
          <p className="font-display italic text-lg md:text-xl text-[var(--foam-dim)]">
            No images archived here yet.
          </p>
        </div>
      )}

      <AnimatePresence>
        {viewer && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-[var(--ink)]/95 flex items-center justify-center p-6"
            onClick={() => setViewer(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Full-screen image viewer"
          >
            <img src={viewer} alt="" className="max-w-full max-h-full object-contain" />
            <button
              onClick={() => setViewer(null)}
              className="absolute top-6 right-6 font-mono text-xs tracking-[0.2em] text-[var(--foam)]"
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
