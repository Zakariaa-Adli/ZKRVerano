import type { EncyclopediaEntry } from "../data/animeEncyclopedia";

/**
 * Factual + critical-analytical reference content — studio, director,
 * source material, setting, documented reception, and general critical
 * commentary on themes/symbolism/philosophy/etc. Deliberately styled and
 * labeled distinctly from NotesSystem (personal voice) so the two are
 * never confused: everything here is "a general reading of the work,"
 * never "what Zakaria thinks or remembers."
 */
export default function EncyclopediaSection({ entry }: { entry: EncyclopediaEntry }) {
  return (
    <div>
      <div className="flex items-baseline justify-between mb-8 pb-4 border-b border-[var(--foam)]/10">
        <span className="font-mono text-[10px] tracking-[0.3em] text-[var(--ocean)]">ARCHIVE RECORD</span>
        <span className="font-mono text-[9px] tracking-[0.15em] text-[var(--foam-faint)]">
          FACTUAL &amp; CRITICAL REFERENCE
        </span>
      </div>

      <p className="font-display italic text-[5.5vw] md:text-[1.7vw] leading-[1.45] text-[var(--foam)] max-w-2xl mb-14">
        {entry.synopsis}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-10">
        <Field label="STUDIO">{entry.production.studio}</Field>
        <Field label="DIRECTOR">{entry.production.director}</Field>
        <Field label="SOURCE MATERIAL">{entry.production.source}</Field>
        <Field label="RUN">{entry.production.run}</Field>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-10 mt-10 pt-10 border-t border-[var(--foam)]/10">
        <Field label="WORLD & SETTING">{entry.worldBuilding}</Field>
        <Field label="LEGACY & INFLUENCE">{entry.legacy}</Field>
      </div>

      {entry.watchOrder && (
        <div className="mt-10 pt-10 border-t border-[var(--foam)]/10">
          <Field label="WATCH ORDER">{entry.watchOrder}</Field>
        </div>
      )}

      {/* critical/analytical commentary — general reading of the work,
          not personal opinion. Clearly its own subsection so it's never
          mistaken for the Notes system below it. */}
      <div className="mt-16 pt-10 border-t border-[var(--foam)]/10">
        <span className="font-mono text-[9px] tracking-[0.2em] text-[var(--foam-faint)] block mb-8">
          CRITICAL CONTEXT — GENERAL READING, NOT PERSONAL OPINION
        </span>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-10">
          <Field label="THEMES">{entry.themes}</Field>
          <Field label="SYMBOLISM">{entry.symbolism}</Field>
          <Field label="PHILOSOPHY">{entry.philosophy}</Field>
          <Field label="CHARACTER PSYCHOLOGY">{entry.characterPsychology}</Field>
          <Field label="MORAL CONFLICTS">{entry.moralConflicts}</Field>
          <Field label="HIDDEN MEANINGS">{entry.hiddenMeanings}</Field>
        </div>
        <div className="mt-10">
          <Field label="MEMORABLE SCENES (SPOILER-LIGHT)">{entry.memorableScenes}</Field>
        </div>
      </div>

      <div className="mt-16 pt-10 border-t border-[var(--foam)]/10 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-10">
        <div>
          <span className="block font-mono text-[10px] tracking-[0.2em] text-[var(--foam-faint)] mb-3">
            FUN FACTS
          </span>
          <ul role="list" className="space-y-2">
            {entry.funFacts.map((fact, i) => (
              <li key={i} className="text-sm leading-relaxed text-[var(--foam-dim)] flex gap-2">
                <span className="text-[var(--gold)] shrink-0">·</span>
                {fact}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <span className="block font-mono text-[10px] tracking-[0.2em] text-[var(--foam-faint)] mb-3">
            REFERENCES &amp; INFLUENCES
          </span>
          <ul role="list" className="space-y-2">
            {entry.references.map((ref, i) => (
              <li key={i} className="text-sm leading-relaxed text-[var(--foam-dim)] flex gap-2">
                <span className="text-[var(--violet)] shrink-0">·</span>
                {ref}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: string }) {
  return (
    <div>
      <span className="block font-mono text-[10px] tracking-[0.2em] text-[var(--foam-faint)] mb-3">{label}</span>
      <p className="text-sm leading-relaxed text-[var(--foam-dim)]">{children}</p>
    </div>
  );
}
