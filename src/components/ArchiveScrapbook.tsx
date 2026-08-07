import { motion } from "framer-motion";
import { useReducedMotion } from "../hooks/useReducedMotion";

type Note = { tag: string; rotate: number };

const NOTES: Note[] = [
  { tag: "OCEAN", rotate: -2 },
  { tag: "HEAT", rotate: 1.5 },
  { tag: "SUNSET / 19:40", rotate: -1 },
  { tag: "ANIME — IN ROTATION", rotate: 2 },
  { tag: "SOUND — ON REPEAT", rotate: -1.5 },
  { tag: "NOSTALGIA", rotate: 1 },
  { tag: "SUMMER 2026", rotate: -2.5 },
  { tag: "PERSONAL ARCHIVE", rotate: 2 },
];

export default function ArchiveScrapbook() {
  const reduced = useReducedMotion();

  return (
    <section
      id="archive"
      aria-label="The summer archive"
      className="relative px-6 md:px-10 py-28 bg-[var(--ink)]"
    >
      <div className="mb-14 md:mb-20">
        <span className="font-mono text-xs tracking-[0.2em] text-[var(--foam-dim)]">
          ARCHIVE
        </span>
        <h2 className="font-display italic text-[13vw] md:text-[6vw] leading-[0.9] text-[var(--foam)] mt-2">
          THE SUMMER
          <br />
          ARCHIVE
        </h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        {NOTES.map((note, i) => (
          <motion.div
            key={note.tag}
            initial={reduced ? undefined : { opacity: 0, y: 24 }}
            whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, delay: (i % 4) * 0.06, ease: [0.16, 1, 0.3, 1] }}
            style={{ transform: reduced ? undefined : `rotate(${note.rotate}deg)` }}
            className="border border-[var(--foam)]/15 px-4 py-8 md:py-10 flex items-center justify-center text-center bg-[var(--foam)]/[0.02]"
          >
            <span className="font-mono text-[10px] md:text-xs tracking-[0.2em] text-[var(--foam-dim)]">
              {note.tag}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
