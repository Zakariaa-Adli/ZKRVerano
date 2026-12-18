import { Link } from "react-router-dom";
import { GALLERY_ITEMS } from "../../lib/content";

export default function GalleryPreview() {
  return (
    <section className="relative px-6 md:px-12 py-24 md:py-32 bg-[var(--ink)]">
      <div className="flex items-end justify-between mb-10 flex-wrap gap-6 border-b border-[var(--foam)]/10 pb-8">
        <div>
          <span className="font-mono text-[10px] tracking-[0.3em] text-[var(--ocean)]">04 — ARCHIVE</span>
          <h2 className="font-display italic text-[10vw] md:text-[3.6vw] leading-[0.9] text-[var(--foam)] mt-3">
            Visual archive
          </h2>
        </div>
        <Link
          to="/gallery"
          className="underline-draw font-mono text-[10px] tracking-[0.2em] text-[var(--foam-dim)] hover:text-[var(--ocean)] pb-1"
        >
          OPEN GALLERY →
        </Link>
      </div>

      {GALLERY_ITEMS.length === 0 ? (
        <p className="font-mono text-[11px] tracking-[0.15em] text-[var(--foam-faint)]">
          No images archived yet — the gallery is ready to receive them.
        </p>
      ) : (
        <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
          {GALLERY_ITEMS.slice(0, 6).map((item) => (
            <img key={item.id} src={item.src} alt={item.alt} loading="lazy" className="w-full aspect-square object-cover" />
          ))}
        </div>
      )}
    </section>
  );
}
