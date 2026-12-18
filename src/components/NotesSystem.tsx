import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { NOTE_CATEGORIES, type NoteSection } from "../data/anime";
import NoteIcon from "./NoteIcon";
import { useReducedMotion } from "../hooks/useReducedMotion";

/**
 * The personal knowledge base.
 * - Zero categories written: one honest line and a row of category tags.
 * - At least one written: the full expandable list showing what is there
 *   against what is still pending.
 */
export default function NotesSystem({ notes = [] }: { notes?: NoteSection[] }) {
  const [open, setOpen] = useState<string | null>(notes[0]?.category ?? null);
  const reduced = useReducedMotion();
  const byCategory = new Map(notes.map((n) => [n.category, n]));
  const filledCount = notes.length;

  return (
    <div>
      <div className="flex items-baseline justify-between gap-4 mb-8 pb-4 border-b border-white/12">
        <span className="label text-violet">Notes</span>
        <span className="label text-muted-dark tabular">
          {filledCount} / {NOTE_CATEGORIES.length} written
        </span>
      </div>

      {filledCount === 0 ? (
        <div>
          <p className="display italic text-xl text-body-dark mb-5">
            Personal notes haven&rsquo;t been written for this one yet.
          </p>
          <div className="flex flex-wrap gap-2">
            {NOTE_CATEGORIES.map((category) => (
              <span
                key={category}
                className="flex items-center gap-1.5 text-[13px] text-muted-dark border border-white/12 rounded-full px-3.5 py-1.5"
              >
                <NoteIcon category={category} className="w-3.5 h-3.5 shrink-0" />
                {category}
              </span>
            ))}
          </div>
        </div>
      ) : (
        <ul role="list">
          {NOTE_CATEGORIES.map((category) => {
            const section = byCategory.get(category);
            const isOpen = open === category;
            const filled = Boolean(section);

            return (
              <li key={category} className="border-b border-white/12">
                <button
                  onClick={() => filled && setOpen(isOpen ? null : category)}
                  disabled={!filled}
                  aria-expanded={filled ? isOpen : undefined}
                  className={`w-full flex items-center gap-4 py-4.5 text-left transition-colors ${
                    filled ? "cursor-pointer" : "cursor-default"
                  }`}
                >
                  <NoteIcon
                    category={category}
                    className={`w-[18px] h-[18px] shrink-0 ${filled ? "text-violet" : "text-muted-dark"}`}
                  />
                  <span className={`display text-xl flex-1 ${filled ? "text-foam" : "text-muted-dark"}`}>
                    {category}
                  </span>
                  {filled ? (
                    <span
                      className={`label text-body-dark transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}
                      aria-hidden="true"
                    >
                      +
                    </span>
                  ) : (
                    <span className="label text-muted-dark">Not yet written</span>
                  )}
                </button>

                <AnimatePresence initial={false}>
                  {filled && isOpen && (
                    <motion.div
                      initial={reduced ? undefined : { height: 0, opacity: 0 }}
                      animate={reduced ? undefined : { height: "auto", opacity: 1 }}
                      exit={reduced ? undefined : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 pl-[34px] pr-4 max-w-2xl text-[15px] leading-relaxed text-body-dark whitespace-pre-line">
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
