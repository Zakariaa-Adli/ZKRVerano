import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { NOTE_CATEGORIES, type NoteSection } from "../data/anime";
import NoteIcon from "./NoteIcon";
import { useReducedMotion } from "../hooks/useReducedMotion";

/**
 * The personal knowledge base.
 *
 * Two visibly different states, on purpose:
 * - Zero categories written: a single compact line + a row of small
 *   category tags. Twelve full-width "NOT YET WRITTEN" rows read as a
 *   wall of emptiness and drag down the whole page's feel — a real
 *   problem, not a stylistic nitpick, once it's actually sitting under a
 *   filled-in Archive Record.
 * - At least one category written: the full expandable list, since it's
 *   now genuinely useful to see what's there against what's pending.
 */
export default function NotesSystem({ notes = [] }: { notes?: NoteSection[] }) {
  const [open, setOpen] = useState<string | null>(notes[0]?.category ?? null);
  const reduced = useReducedMotion();
  const bySlug = new Map(notes.map((n) => [n.category, n]));
  const filledCount = notes.length;

  return (
    <div>
      <div className="flex items-baseline justify-between mb-8 pb-4 border-b border-[var(--foam)]/10">
        <span className="font-mono text-[10px] tracking-[0.3em] text-[var(--violet)]">NOTES</span>
        <span className="font-mono text-[10px] tracking-[0.15em] text-[var(--foam-faint)]">
          {filledCount} / {NOTE_CATEGORIES.length} WRITTEN
        </span>
      </div>

      {filledCount === 0 ? (
        <div>
          <p className="font-display italic text-lg text-[var(--foam-dim)] mb-5">
            Personal notes haven't been written for this one yet.
          </p>
          <div className="flex flex-wrap gap-2">
            {NOTE_CATEGORIES.map((category) => (
              <span
                key={category}
                className="flex items-center gap-1.5 font-mono text-[9px] tracking-[0.1em] text-[var(--foam-faint)] border border-[var(--foam)]/10 rounded-full px-3 py-1.5"
              >
                <NoteIcon category={category} className="w-[11px] h-[11px]" />
                {category}
              </span>
            ))}
          </div>
        </div>
      ) : (
        <ul role="list">
          {NOTE_CATEGORIES.map((category) => {
            const section = bySlug.get(category);
            const isOpen = open === category;
            const filled = Boolean(section);

            return (
              <li key={category} className="border-b border-[var(--foam)]/10">
                <button
                  onClick={() => filled && setOpen(isOpen ? null : category)}
                  disabled={!filled}
                  aria-expanded={filled ? isOpen : undefined}
                  className={`w-full flex items-center gap-4 py-5 text-left transition-colors ${
                    filled ? "cursor-pointer" : "cursor-default"
                  }`}
                >
                  <NoteIcon
                    category={category}
                    className={`w-[18px] h-[18px] shrink-0 ${
                      filled ? "text-[var(--violet)]" : "text-[var(--foam-faint)]"
                    }`}
                  />
                  <span
                    className={`font-display italic text-lg flex-1 ${
                      filled ? "text-[var(--foam)]" : "text-[var(--foam-faint)]"
                    }`}
                  >
                    {category}
                  </span>
                  {filled ? (
                    <span
                      className={`font-mono text-[10px] text-[var(--foam-dim)] transition-transform duration-300 ${
                        isOpen ? "rotate-45" : ""
                      }`}
                      aria-hidden="true"
                    >
                      +
                    </span>
                  ) : (
                    <span className="font-mono text-[9px] tracking-[0.15em] text-[var(--foam-faint)]/60">
                      NOT YET WRITTEN
                    </span>
                  )}
                </button>

                <AnimatePresence initial={false}>
                  {filled && isOpen && (
                    <motion.div
                      initial={reduced ? undefined : { height: 0, opacity: 0 }}
                      animate={reduced ? undefined : { height: "auto", opacity: 1 }}
                      exit={reduced ? undefined : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 pl-[34px] pr-4 max-w-2xl text-[15px] leading-relaxed text-[var(--foam-dim)] whitespace-pre-line">
                        {section!.content}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
