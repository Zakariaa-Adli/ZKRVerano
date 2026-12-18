import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { GALLERY_CATEGORIES, GALLERY_ITEMS, type GalleryCategory } from "../lib/content";
import { usePageMeta } from "../hooks/usePageMeta";
import { useReducedMotion } from "../hooks/useReducedMotion";

/**
 * Gallery — Contact Sheet.
 * The daylight room: warm paper, ink type, print-red accent. A masonry
 * contact sheet with visible captions, and a paper-white full-screen
 * viewer with a real focus trap, Escape / arrow keys and focus restore.
 */
export default function GalleryPage() {
  usePageMeta({
    title: "Gallery — ZKR VERANO",
    description: "A visual archive of anime stills, wallpapers and summer photos.",
  });
  const reduced = useReducedMotion();
  const [filter, setFilter] = useState<GalleryCategory | "All">("All");
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);

  const items = useMemo(
    () => (filter === "All" ? GALLERY_ITEMS : GALLERY_ITEMS.filter((i) => i.category === filter)),
    [filter]
  );

  const viewerItem = viewerIndex !== null ? items[viewerIndex] ?? null : null;
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const itemsLengthRef = useRef(items.length);
  itemsLengthRef.current = items.length;

  const step = (delta: 1 | -1) => {
    setViewerIndex((i) => (i === null ? null : (i + delta + itemsLengthRef.current) % itemsLengthRef.current));
  };

  // Close the viewer if the filter changes underneath it.
  useEffect(() => {
    setViewerIndex(null);
  }, [filter]);

  // Modal behaviour: scroll lock, initial focus, focus trap, keys, restore.
  const isOpen = viewerIndex !== null;
  useEffect(() => {
    if (!isOpen) return;
    if (!triggerRef.current) {
      triggerRef.current = document.activeElement as HTMLElement | null;
    }
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = requestAnimationFrame(() => closeRef.current?.focus());

    function onKey(e: KeyboardEvent) {
      const dialog = dialogRef.current;
      if (!dialog) return;
      if (e.key === "Escape") {
        e.preventDefault();
        setViewerIndex(null);
        return;
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        step(-1);
        return;
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        step(1);
        return;
      }
      if (e.key === "Tab") {
        const focusables = Array.from(
          dialog.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement;
        if (e.shiftKey) {
          if (active === first || !dialog.contains(active)) {
            e.preventDefault();
            last.focus();
          }
        } else if (active === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }

    window.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(focusTimer);
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      triggerRef.current?.focus?.();
      triggerRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  return (
    <section className="room-paper relative bg-paper text-inktext min-h-[80svh] pt-32 md:pt-40 pb-24 md:pb-32">
      <div className="shell">
        {/* Header */}
        <div className="grid md:grid-cols-12 gap-6 items-end pb-8 md:pb-10 border-b border-inktext/15">
          <div className="md:col-span-8">
            <span className="label text-printred block mb-4">04 — Contact sheet</span>
            <h1 className="display italic text-[15vw] md:text-[7vw] leading-[0.9]">Visual archive</h1>
          </div>
          <div className="md:col-span-4 md:text-right">
            <p className="display text-6xl md:text-7xl leading-none text-printred">{GALLERY_ITEMS.length}</p>
            <p className="label text-muted-light mt-2">frames on the sheet</p>
          </div>
        </div>

        {/* Category tabs */}
        {GALLERY_CATEGORIES.length > 0 && (
          <div role="group" aria-label="Filter gallery by category" className="flex flex-wrap gap-x-7 gap-y-2 pt-6 pb-10 md:pb-14">
            {(["All", ...GALLERY_CATEGORIES] as const).map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  aria-pressed={active}
                  className={`label relative inline-flex items-center justify-center min-h-11 min-w-11 px-1.5 pb-1.5 transition-colors duration-200 ${
                    active ? "text-inktext" : "text-muted-light hover:text-inktext"
                  }`}
                >
                  {cat}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 bottom-0 h-0.5 bg-printred origin-left transition-transform duration-200 ${
                      active ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        )}

        {/* Contact sheet (masonry columns) */}
        {items.length > 0 ? (
          <div className="columns-2 md:columns-3 gap-4 md:gap-7">
            {items.map((item, i) => {
              const asset = item.asset;
              return (
                <motion.button
                  key={item.id}
                  onClick={(e) => {
                    triggerRef.current = e.currentTarget;
                    setViewerIndex(i);
                  }}
                  initial={reduced ? undefined : { opacity: 0, y: 14 }}
                  whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
                  className="group block w-full text-left break-inside-avoid mb-5 md:mb-8"
                  aria-label={`View ${item.alt} full screen`}
                >
                  <div className="overflow-hidden bg-paper2">
                    <img
                      src={asset?.src ?? item.src}
                      srcSet={asset?.srcSet}
                      sizes="(min-width: 768px) 30vw, 46vw"
                      width={asset?.width}
                      height={asset?.height}
                      alt={item.alt}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-auto object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex items-baseline justify-between gap-3 mt-2">
                    <span className="label text-printred">{item.category}</span>
                    <span className="label text-muted-light tabular">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <span className="block display italic text-[17px] leading-snug mt-0.5 capitalize text-inktext">
                    {item.sourceTitle ?? item.alt}
                  </span>
                </motion.button>
              );
            })}
          </div>
        ) : (
          <div className="border-t border-inktext/15 py-20">
            <p className="display italic text-2xl md:text-3xl text-muted-light">No frames archived here yet.</p>
          </div>
        )}
      </div>

      {/* Full-screen viewer */}
      <AnimatePresence>
        {viewerItem && (
          <motion.div
            ref={dialogRef}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[120] bg-paper text-inktext flex flex-col"
            role="dialog"
            aria-modal="true"
            aria-label={`Full-screen viewer: ${viewerItem.sourceTitle ?? viewerItem.alt}`}
            onClick={(e) => {
              if (e.target === e.currentTarget) setViewerIndex(null);
            }}
          >
            {/* Top bar */}
            <div className="flex items-center justify-between px-5 md:px-8 py-3 border-b border-inktext/12 shrink-0">
              <span className="label text-muted-light tabular">
                {String((viewerIndex ?? 0) + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
              </span>
              <span className="label text-printred hidden sm:block">{viewerItem.category}</span>
              <button
                ref={closeRef}
                onClick={() => setViewerIndex(null)}
                className="label inline-flex items-center min-h-11 gap-2 px-3 -mr-2 hover:text-printred transition-colors"
              >
                Close
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <line x1="2" y1="2" x2="12" y2="12" />
                  <line x1="12" y1="2" x2="2" y2="12" />
                </svg>
              </button>
            </div>

            {/* Image */}
            <div className="flex-1 min-h-0 flex items-center justify-center p-4 md:p-8 relative">
              <button
                onClick={() => step(-1)}
                aria-label="Previous image"
                className="hidden md:flex absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full border border-inktext/20 bg-paper/80 items-center justify-center hover:bg-inktext hover:text-paper transition-colors"
              >
                ←
              </button>
              <img
                src={viewerItem.asset?.src ?? viewerItem.src}
                srcSet={viewerItem.asset?.srcSet}
                sizes="92vw"
                alt={viewerItem.alt}
                className="max-w-full max-h-full object-contain shadow-[0_30px_80px_-30px_rgba(26,28,32,0.55)]"
              />
              <button
                onClick={() => step(1)}
                aria-label="Next image"
                className="hidden md:flex absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full border border-inktext/20 bg-paper/80 items-center justify-center hover:bg-inktext hover:text-paper transition-colors"
              >
                →
              </button>
            </div>

            {/* Caption bar */}
            <div className="flex items-center gap-4 md:gap-8 px-5 md:px-8 py-4 border-t border-inktext/12 shrink-0">
              <div className="flex md:hidden gap-2 shrink-0">
                <button
                  onClick={() => step(-1)}
                  aria-label="Previous image"
                  className="w-11 h-11 rounded-full border border-inktext/20 flex items-center justify-center"
                >
                  ←
                </button>
                <button
                  onClick={() => step(1)}
                  aria-label="Next image"
                  className="w-11 h-11 rounded-full border border-inktext/20 flex items-center justify-center"
                >
                  →
                </button>
              </div>
              <div className="min-w-0 flex-1">
                <p className="display italic text-lg md:text-xl leading-tight truncate capitalize">
                  {viewerItem.sourceTitle ?? viewerItem.alt}
                </p>
                <p className="label text-muted-light mt-1">{viewerItem.category}</p>
              </div>
              {viewerItem.sourceSlug && (
                <Link
                  to={`/anime/${viewerItem.sourceSlug}`}
                  className="hairline-draw label inline-flex items-center min-h-11 text-printred shrink-0"
                >
                  View entry →
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
